import React, { useState, useRef, useEffect } from 'react';
import {
  Mic,
  MicOff,
  Radio,
  PhoneCall,
  PhoneOff,
  Volume2,
  Sparkles,
  AlertCircle,
  Activity,
  Bot,
  User,
  ShieldCheck
} from 'lucide-react';
import { logger } from '../../utils/logger';

interface LiveVoiceMessage {
  id: string;
  sender: 'user' | 'gemini';
  text: string;
  time: string;
}

export const LiveVoiceConversationPanel: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
  const [audioLevel, setAudioLevel] = useState(0);
  const [transcriptLogs, setTranscriptLogs] = useState<LiveVoiceMessage[]>([
    {
      id: 'init_1',
      sender: 'gemini',
      text: 'MoES Live Voice Assistant initialized. Connect to start a real-time spoken scientific dialogue.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const audioQueueRef = useRef<Float32Array[]>([]);
  const isPlayingRef = useRef(false);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      disconnect();
    };
  }, []);

  // Connect to Live API WebSocket
  const connect = async () => {
    setErrorMessage(null);
    setConnectionStatus('connecting');

    try {
      // 1. Setup Audio Input
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          sampleRate: 16000,
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true
        }
      });
      mediaStreamRef.current = stream;

      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({
        sampleRate: 24000 // Gemini returns 24kHz audio
      });
      audioContextRef.current = audioCtx;

      // 2. Establish WebSocket to /live on current host
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/live`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        logger.info('Connected to Gemini Live API WebSocket');
        setIsConnected(true);
        setConnectionStatus('connected');

        setTranscriptLogs(prev => [
          ...prev,
          {
            id: `sys_${Date.now()}`,
            sender: 'gemini',
            text: 'Audio link established. Say "Hello", ask about ocean salinity, cyclones, or telemetry models!',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);

        // Start capturing and streaming PCM audio
        startAudioCapture(stream, audioCtx, ws);
      };

      ws.onmessage = async (event) => {
        try {
          const data = JSON.parse(event.data);

          if (data.type === 'status') {
            logger.info('Live API status:', data.message);
          }

          if (data.text) {
            setTranscriptLogs(prev => [
              ...prev,
              {
                id: `txt_${Date.now()}`,
                sender: 'gemini',
                text: data.text,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              }
            ]);
          }

          if (data.audio) {
            // Base64 PCM audio from Gemini
            playPcmAudio(data.audio);
          }

          if (data.interrupted) {
            // User interrupted model speech
            audioQueueRef.current = [];
          }

          if (data.error) {
            setErrorMessage(data.error);
          }
        } catch (e) {
          logger.warn('Error handling live message:', e);
        }
      };

      ws.onerror = (err) => {
        logger.warn('WebSocket status notice:', err);
        setErrorMessage('WebSocket connection error to Live API.');
        disconnect();
      };

      ws.onclose = () => {
        setIsConnected(false);
        setConnectionStatus('disconnected');
      };
    } catch (err: any) {
      logger.warn('Live voice notice:', err);
      setErrorMessage(err.message || 'Could not access microphone or connect to Live API.');
      setConnectionStatus('disconnected');
      disconnect();
    }
  };

  // Convert and stream user audio
  const startAudioCapture = (stream: MediaStream, audioCtx: AudioContext, ws: WebSocket) => {
    const source = audioCtx.createMediaStreamSource(stream);
    // Buffer size 4096 gives ~256ms audio frames
    const processor = audioCtx.createScriptProcessor(4096, 1, 1);
    scriptProcessorRef.current = processor;

    processor.onaudioprocess = (e) => {
      if (isMuted || ws.readyState !== WebSocket.OPEN) return;

      const inputData = e.inputBuffer.getChannelData(0);

      // Measure volume level for animation
      let sum = 0;
      for (let i = 0; i < inputData.length; i++) {
        sum += inputData[i] * inputData[i];
      }
      const rms = Math.sqrt(sum / inputData.length);
      setAudioLevel(Math.min(100, Math.floor(rms * 400)));

      // Convert Float32 to 16-bit PCM Linear
      const pcm16 = new Int16Array(inputData.length);
      for (let i = 0; i < inputData.length; i++) {
        const s = Math.max(-1, Math.min(1, inputData[i]));
        pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
      }

      // Base64 encode
      const bytes = new Uint8Array(pcm16.buffer);
      let binary = '';
      for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      const base64Audio = btoa(binary);

      // Send to server
      ws.send(JSON.stringify({ audio: base64Audio }));
    };

    source.connect(processor);
    processor.connect(audioCtx.destination);
  };

  // Playback base64 PCM 24kHz audio from Gemini
  const playPcmAudio = (base64Data: string) => {
    if (!audioContextRef.current) return;
    const binary = atob(base64Data);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    const pcm16 = new Int16Array(bytes.buffer);
    const float32 = new Float32Array(pcm16.length);
    for (let i = 0; i < pcm16.length; i++) {
      float32[i] = pcm16[i] / 32768.0;
    }

    audioQueueRef.current.push(float32);
    if (!isPlayingRef.current) {
      playNextAudioChunk();
    }
  };

  const playNextAudioChunk = () => {
    if (audioQueueRef.current.length === 0 || !audioContextRef.current) {
      isPlayingRef.current = false;
      return;
    }

    isPlayingRef.current = true;
    const chunk = audioQueueRef.current.shift()!;
    const audioCtx = audioContextRef.current;

    const audioBuffer = audioCtx.createBuffer(1, chunk.length, 24000);
    audioBuffer.getChannelData(0).set(chunk);

    const source = audioCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioCtx.destination);

    source.onended = () => {
      playNextAudioChunk();
    };

    source.start();
  };

  const disconnect = () => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    if (scriptProcessorRef.current) {
      scriptProcessorRef.current.disconnect();
      scriptProcessorRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(t => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
    setIsConnected(false);
    setConnectionStatus('disconnected');
    setAudioLevel(0);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950/80 via-slate-900 to-teal-950/80 border border-emerald-800/50 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                Model: gemini-3.1-flash-live-preview
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                Live API Real-Time Voice
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mt-2">
              Conversational Voice Intelligence with Gemini Live
            </h3>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Conduct real-time, bidirectional voice conversations with zero transcription lag using <code className="text-emerald-300 font-mono">gemini-3.1-flash-live-preview</code> over low-latency audio WebSockets.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span
              className={`w-3 h-3 rounded-full ${
                isConnected ? 'bg-emerald-400 animate-ping' : 'bg-slate-600'
              }`}
            />
            <span className="text-xs font-mono font-semibold text-slate-300 capitalize">
              {connectionStatus}
            </span>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="bg-rose-950/50 border border-rose-800/80 text-rose-200 px-4 py-3 rounded-xl flex items-center space-x-3 text-sm">
          <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Voice Interactive Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Interactive Orb & Controls (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-between space-y-6">
          <div className="w-full flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Radio className={`w-4 h-4 ${isConnected ? 'text-emerald-400 animate-pulse' : 'text-slate-500'}`} />
              <span className="text-sm font-semibold text-white">Live Voice Bridge</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">16kHz PCM In • 24kHz Out</span>
          </div>

          {/* Glowing Animated Voice Orb */}
          <div className="relative my-6 flex items-center justify-center">
            {/* Ambient Pulsing Rings */}
            <div
              className={`absolute w-48 h-48 rounded-full transition-all duration-300 ${
                isConnected
                  ? 'bg-emerald-500/20 blur-xl scale-110 animate-pulse'
                  : 'bg-slate-800/20 blur-md'
              }`}
              style={{
                transform: `scale(${1 + audioLevel / 100})`
              }}
            />

            <div
              className={`w-36 h-36 rounded-full border-2 flex items-center justify-center relative z-10 transition-all duration-300 shadow-2xl ${
                isConnected
                  ? 'bg-gradient-to-tr from-emerald-600 to-teal-500 border-emerald-300 ring-4 ring-emerald-500/30 text-white'
                  : 'bg-slate-950 border-slate-800 text-slate-500'
              }`}
            >
              {isConnected ? (
                <div className="flex flex-col items-center space-y-1">
                  <Activity className="w-10 h-10 animate-pulse" />
                  <span className="text-[11px] font-bold uppercase tracking-wider">Listening</span>
                </div>
              ) : (
                <div className="flex flex-col items-center space-y-1">
                  <MicOff className="w-8 h-8 text-slate-600" />
                  <span className="text-[11px] font-medium text-slate-500">Disconnected</span>
                </div>
              )}
            </div>
          </div>

          {/* Audio Wave Meter */}
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span>MIC SENSITIVITY</span>
              <span>{audioLevel}%</span>
            </div>
            <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
              <div
                className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full transition-all duration-75"
                style={{ width: `${audioLevel}%` }}
              />
            </div>
          </div>

          {/* Call / Disconnect & Mute Actions */}
          <div className="w-full flex items-center space-x-3 pt-2">
            {!isConnected ? (
              <button
                onClick={connect}
                disabled={connectionStatus === 'connecting'}
                className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{connectionStatus === 'connecting' ? 'Connecting to Live...' : 'Start Voice Conversation'}</span>
              </button>
            ) : (
              <>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={`py-3 px-5 rounded-xl border flex items-center space-x-2 font-semibold text-xs transition-all cursor-pointer ${
                    isMuted
                      ? 'bg-amber-950/80 border-amber-600 text-amber-300'
                      : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  {isMuted ? <MicOff className="w-4 h-4 text-amber-400" /> : <Mic className="w-4 h-4 text-emerald-400" />}
                  <span>{isMuted ? 'Muted' : 'Mute'}</span>
                </button>

                <button
                  onClick={disconnect}
                  className="flex-1 py-3 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md"
                >
                  <PhoneOff className="w-4 h-4" />
                  <span>End Voice Session</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Right Live Transcript & Telemetry Log (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col h-[480px]">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h4 className="text-sm font-semibold text-white flex items-center space-x-2">
              <Volume2 className="w-4 h-4 text-cyan-400" />
              <span>Real-Time Voice Session Log</span>
            </h4>
            <span className="text-[11px] font-mono text-emerald-400">gemini-3.1-flash-live-preview</span>
          </div>

          <div className="flex-1 overflow-y-auto py-4 space-y-3">
            {transcriptLogs.map((log) => (
              <div
                key={log.id}
                className={`p-3.5 rounded-xl text-xs leading-relaxed ${
                  log.sender === 'gemini'
                    ? 'bg-slate-950 border border-slate-800 text-slate-200'
                    : 'bg-emerald-950/50 border border-emerald-800/60 text-emerald-200'
                }`}
              >
                <div className="flex items-center justify-between mb-1 text-[10px] text-slate-400 font-mono">
                  <span className="flex items-center space-x-1">
                    {log.sender === 'gemini' ? (
                      <>
                        <Bot className="w-3 h-3 text-cyan-400" />
                        <span className="text-cyan-400 font-bold">Gemini Live</span>
                      </>
                    ) : (
                      <>
                        <User className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">You (Spoken)</span>
                      </>
                    )}
                  </span>
                  <span>{log.time}</span>
                </div>
                <p>{log.text}</p>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span className="flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Full-duplex conversational audio with interruption detection</span>
            </span>
            <button
              onClick={() => setTranscriptLogs([])}
              className="text-slate-500 hover:text-slate-300 text-[11px] cursor-pointer"
            >
              Clear Log
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
