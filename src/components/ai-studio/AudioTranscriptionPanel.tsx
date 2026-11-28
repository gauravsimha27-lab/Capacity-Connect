import React, { useState, useRef, useEffect } from 'react';
import {
  Mic,
  Square,
  Upload,
  FileAudio,
  Sparkles,
  Copy,
  Check,
  RotateCcw,
  Volume2,
  Download,
  AlertCircle
} from 'lucide-react';
import { logger } from '../../utils/logger';

export const AudioTranscriptionPanel: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcription, setTranscription] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('Transcribe scientific audio telemetry with domain terminology.');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().catch(() => {});
      }
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  // Start microphone recording
  const startRecording = async () => {
    setErrorMessage(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Audio visualization setup
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      analyserRef.current = analyser;

      drawWaveform();

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const mimeType = mediaRecorder.mimeType || 'audio/webm';
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        setAudioBlob(blob);
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);

        // Stop media tracks
        stream.getTracks().forEach(track => track.stop());
        if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      };

      mediaRecorder.start(250);
      setIsRecording(true);
      setRecordingDuration(0);

      timerRef.current = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);
    } catch (err: any) {
      logger.error('Failed to access microphone:', err);
      setErrorMessage(
        'Unable to access microphone. Please ensure microphone permissions are granted in browser settings or upload an audio file below.'
      );
    }
  };

  // Draw audio visualizer on canvas
  const drawWaveform = () => {
    if (!canvasRef.current || !analyserRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const analyser = analyserRef.current;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const renderFrame = () => {
      animationFrameRef.current = requestAnimationFrame(renderFrame);
      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const barWidth = (canvas.width / bufferLength) * 1.8;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * canvas.height;
        ctx.fillStyle = `rgb(6, 182, 212)`;
        ctx.fillRect(x, canvas.height - barHeight, barWidth - 1, barHeight);
        x += barWidth;
      }
    };

    renderFrame();
  };

  // Stop recording
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  // Handle uploaded audio file
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMessage(null);
    setAudioBlob(file);
    const url = URL.createObjectURL(file);
    setAudioUrl(url);
  };

  // Transcribe audio using gemini-3.5-transcribe
  const handleTranscribe = async () => {
    if (!audioBlob) return;
    setIsTranscribing(true);
    setErrorMessage(null);

    try {
      // Convert Blob to base64
      const reader = new FileReader();
      reader.readAsDataURL(audioBlob);
      reader.onloadend = async () => {
        const base64Data = (reader.result as string).split(',')[1];
        const mimeType = audioBlob.type || 'audio/webm';

        const res = await fetch('/api/gemini/transcribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            audioData: base64Data,
            mimeType,
            prompt: customPrompt
          })
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Transcription failed');
        }

        setTranscription(data.text);
        setIsTranscribing(false);
      };
    } catch (err: any) {
      logger.warn('Audio transcription notice:', err);
      setErrorMessage(err.message || 'Error occurred while transcribing audio.');
      setIsTranscribing(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(transcription);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadTranscript = () => {
    const blob = new Blob([transcription], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `MoES_Audio_Transcript_${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-950/80 via-slate-900 to-indigo-950/80 border border-blue-800/50 rounded-2xl p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40">
                Model: gemini-3.5-transcribe
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                Live Microphone Input
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mt-2">
              Audio Telemetry & Voice Log Transcription
            </h3>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Capture spoken field observations, marine research cruise logs, or scientific seminar recordings.
              The audio is transcribed with high scientific precision using <code className="text-cyan-300 font-mono">gemini-3.5-transcribe</code>.
            </p>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="bg-rose-950/50 border border-rose-800/80 text-rose-200 px-4 py-3 rounded-xl flex items-center space-x-3 text-sm">
          <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Input Recording & Upload Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Microphone Capture Box */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div>
            <h4 className="text-base font-semibold text-white flex items-center space-x-2">
              <Mic className="w-4 h-4 text-cyan-400" />
              <span>Microphone Input</span>
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              Click record to start speaking directly into your microphone.
            </p>
          </div>

          {/* Visualizer Canvas */}
          <div className="h-24 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center relative overflow-hidden">
            <canvas ref={canvasRef} width={300} height={90} className="w-full h-full" />
            {!isRecording && !audioBlob && (
              <span className="absolute text-xs text-slate-500 font-mono">
                Microphone idle • Press Record to capture
              </span>
            )}
            {isRecording && (
              <div className="absolute top-2 right-2 flex items-center space-x-1.5 bg-rose-950/90 border border-rose-600 px-2 py-0.5 rounded-md text-[11px] text-rose-300 font-mono">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
                <span>REC {formatTime(recordingDuration)}</span>
              </div>
            )}
          </div>

          {/* Recording Controls */}
          <div className="flex items-center space-x-3">
            {!isRecording ? (
              <button
                onClick={startRecording}
                className="flex-1 py-2.5 px-4 bg-cyan-600 hover:bg-cyan-500 text-white font-medium rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-sm"
              >
                <Mic className="w-4 h-4" />
                <span>Start Recording</span>
              </button>
            ) : (
              <button
                onClick={stopRecording}
                className="flex-1 py-2.5 px-4 bg-rose-600 hover:bg-rose-500 text-white font-medium rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-sm animate-pulse"
              >
                <Square className="w-4 h-4" />
                <span>Stop Recording ({formatTime(recordingDuration)})</span>
              </button>
            )}
          </div>
        </div>

        {/* Audio File Upload Box */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div>
            <h4 className="text-base font-semibold text-white flex items-center space-x-2">
              <Upload className="w-4 h-4 text-indigo-400" />
              <span>Upload Audio File</span>
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              Supports .wav, .mp3, .webm, .m4a, or .ogg recordings.
            </p>
          </div>

          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-700 hover:border-indigo-500/70 bg-slate-950/60 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors"
          >
            <FileAudio className="w-8 h-8 text-indigo-400 mb-2" />
            <p className="text-xs text-slate-300 font-medium text-center">
              Click to browse or drop an audio file here
            </p>
            <p className="text-[11px] text-slate-500 mt-1 font-mono">
              Max file size: 50MB
            </p>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="audio/*"
              className="hidden"
            />
          </div>

          {audioUrl && (
            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center space-x-3">
              <Volume2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <audio src={audioUrl} controls className="w-full h-8" />
            </div>
          )}
        </div>
      </div>

      {/* Transcription Action Card */}
      {audioBlob && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-semibold text-white">Audio Ready for AI Processing</h4>
              <p className="text-xs text-slate-400">
                Ready to transcribe with model <code className="text-cyan-300 font-mono">gemini-3.5-transcribe</code>.
              </p>
            </div>

            <button
              onClick={handleTranscribe}
              disabled={isTranscribing}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 disabled:opacity-50 text-white font-medium rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isTranscribing ? 'Transcribing with Gemini 3.5...' : 'Generate Transcription'}</span>
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Domain Context Prompt (Optional guidance for specialized terminology):
            </label>
            <input
              type="text"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              placeholder="e.g. Transcribe ARGO float cruise notes and bathymetric coordinates."
            />
          </div>
        </div>
      )}

      {/* Transcription Results Card */}
      {transcription && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <h4 className="text-base font-bold text-white">Generated Transcription</h4>
              <span className="text-xs font-mono text-slate-400">
                ({transcription.split(/\s+/).length} words)
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={copyToClipboard}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>

              <button
                onClick={downloadTranscript}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export (.txt)</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-sm text-slate-200 leading-relaxed font-sans whitespace-pre-wrap">
            {transcription}
          </div>
        </div>
      )}
    </div>
  );
};
