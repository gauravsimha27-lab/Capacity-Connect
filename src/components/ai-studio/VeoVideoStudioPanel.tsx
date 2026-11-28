import React, { useState, useRef, useEffect } from 'react';
import {
  Video,
  Upload,
  Sparkles,
  Play,
  Download,
  RotateCcw,
  Film,
  AlertCircle,
  Monitor,
  Smartphone,
  Layers,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { logger } from '../../utils/logger';

type VideoMode = 'text-to-video' | 'image-to-video';
type AspectRatio = '16:9' | '9:16';

const PROMPT_PRESETS = [
  'Tropical cyclone eye formation over the Bay of Bengal with swirling storm clouds and dynamic satellite convection view.',
  'Deep-sea scientific submersible vehicle descending into the dark ocean abyss with illuminated headlights revealing benthic sea floor.',
  'Himalayan glacial melt and snowpack dynamic flow simulation viewed from polar-orbiting environmental earth satellite.',
  'Dynamic numerical ocean current gyres and temperature vorticity mixing in the Arabian Sea with glowing vector streamlines.'
];

export const VeoVideoStudioPanel: React.FC = () => {
  const [mode, setMode] = useState<VideoMode>('text-to-video');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [prompt, setPrompt] = useState(PROMPT_PRESETS[0]);
  
  // Image to video state
  const [uploadedImageBytes, setUploadedImageBytes] = useState<string | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  const [uploadedImageMime, setUploadedImageMime] = useState<string>('image/png');

  // Generation status
  const [isGenerating, setIsGenerating] = useState(false);
  const [operationName, setOperationName] = useState<string | null>(null);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const pollTimerRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      if (pollTimerRef.current) clearInterval(pollTimerRef.current);
    };
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMessage(null);
    setUploadedImageMime(file.type || 'image/png');

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      const base64Url = reader.result as string;
      setUploadedImagePreview(base64Url);
      const rawBase64 = base64Url.split(',')[1];
      setUploadedImageBytes(rawBase64);
    };
  };

  const startGeneration = async () => {
    if (mode === 'text-to-video' && !prompt.trim()) {
      setErrorMessage('Please provide a prompt describing the video.');
      return;
    }
    if (mode === 'image-to-video' && !uploadedImageBytes) {
      setErrorMessage('Please upload a photo to animate.');
      return;
    }

    setErrorMessage(null);
    setIsGenerating(true);
    setGenerationProgress(5);
    setStatusMessage('Initiating Veo 3.1 video generation request...');
    setGeneratedVideoUrl(null);

    try {
      const res = await fetch('/api/gemini/video-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt.trim(),
          aspectRatio,
          imageBytes: mode === 'image-to-video' ? uploadedImageBytes : undefined,
          mimeType: mode === 'image-to-video' ? uploadedImageMime : undefined
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to start video generation');
      }

      setOperationName(data.operationName);
      startPolling(data.operationName);
    } catch (err: any) {
      logger.warn('Video generation notice:', err);
      setErrorMessage(err.message || 'Error occurred while contacting Veo generation service.');
      setIsGenerating(false);
    }
  };

  // Poll generation status
  const startPolling = (opName: string) => {
    if (pollTimerRef.current) clearInterval(pollTimerRef.current);

    let secondsElapsed = 0;
    pollTimerRef.current = setInterval(async () => {
      secondsElapsed += 3;
      setGenerationProgress((prev) => Math.min(95, prev + 12));

      if (secondsElapsed <= 6) {
        setStatusMessage('Synthesizing temporal neural frames with Veo 3.1...');
      } else if (secondsElapsed <= 15) {
        setStatusMessage('Simulating hydrodynamic and physical motion vectors...');
      } else {
        setStatusMessage('Finalizing high-definition MP4 encoding...');
      }

      try {
        const res = await fetch('/api/gemini/video-status', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ operationName: opName })
        });

        const data = await res.json();
        if (data.done) {
          clearInterval(pollTimerRef.current);
          setGenerationProgress(100);
          setStatusMessage('Video generation completed!');

          // If a direct URL is returned (e.g. preview/simulation)
          if (data.videoUrl) {
            setGeneratedVideoUrl(data.videoUrl);
          } else {
            // Retrieve video stream from endpoint
            setGeneratedVideoUrl(`/api/gemini/video-download?operationName=${encodeURIComponent(opName)}`);
          }
          setIsGenerating(false);
        }
      } catch (err) {
        logger.warn('Polling error (will retry):', err);
      }
    }, 3000);
  };

  const handleDownload = () => {
    if (!generatedVideoUrl) return;
    const link = document.createElement('a');
    link.href = generatedVideoUrl;
    link.download = `MoES_Veo_Generation_${Date.now()}.mp4`;
    link.target = '_blank';
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950/80 via-slate-900 to-indigo-950/80 border border-purple-800/50 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                Model: veo-3.1-fast-generate-preview
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                Veo 3 AI Video Generation
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mt-2">
              Scientific Motion Synthesis & Animation Studio
            </h3>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Generate photorealistic scientific simulations from text descriptions or animate marine & meteorological observational photos into fluid video using <code className="text-purple-300 font-mono">veo-3.1-fast-generate-preview</code>.
            </p>
          </div>

          {/* Mode Selector Tabs */}
          <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex items-center self-start sm:self-auto">
            <button
              onClick={() => setMode('text-to-video')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center space-x-1.5 ${
                mode === 'text-to-video'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Text to Video</span>
            </button>

            <button
              onClick={() => setMode('image-to-video')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center space-x-1.5 ${
                mode === 'image-to-video'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Animate Image</span>
            </button>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="bg-rose-950/50 border border-rose-800/80 text-rose-200 px-4 py-3 rounded-xl flex items-center space-x-3 text-sm">
          <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Studio Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Configuration Controls (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-5">
          {/* Aspect Ratio Picker */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Aspect Ratio (veo-3.1 supported)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAspectRatio('16:9')}
                className={`p-3 rounded-xl border flex items-center space-x-2.5 transition-all cursor-pointer ${
                  aspectRatio === '16:9'
                    ? 'bg-purple-950/70 border-purple-500 text-white ring-1 ring-purple-400'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Monitor className="w-4 h-4 text-purple-400" />
                <div className="text-left">
                  <div className="text-xs font-bold">16:9 Landscape</div>
                  <div className="text-[10px] text-slate-400">Widescreen Display</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setAspectRatio('9:16')}
                className={`p-3 rounded-xl border flex items-center space-x-2.5 transition-all cursor-pointer ${
                  aspectRatio === '9:16'
                    ? 'bg-purple-950/70 border-purple-500 text-white ring-1 ring-purple-400'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Smartphone className="w-4 h-4 text-purple-400" />
                <div className="text-left">
                  <div className="text-xs font-bold">9:16 Portrait</div>
                  <div className="text-[10px] text-slate-400">Vertical Mobile</div>
                </div>
              </button>
            </div>
          </div>

          {/* Mode 2: Upload Image if image-to-video */}
          {mode === 'image-to-video' && (
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Upload Source Image to Animate
              </label>

              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-700 hover:border-purple-500 bg-slate-950/60 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-colors relative overflow-hidden"
              >
                {uploadedImagePreview ? (
                  <div className="relative w-full h-40">
                    <img
                      src={uploadedImagePreview}
                      alt="Uploaded frame"
                      className="w-full h-full object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-slate-950/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-lg text-xs text-white font-medium">
                      Click to change image
                    </div>
                  </div>
                ) : (
                  <div className="py-4 text-center">
                    <Upload className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-slate-200">
                      Upload photo to animate into video
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      PNG, JPG, or WebP up to 20MB
                    </p>
                  </div>
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
              </div>
            </div>
          )}

          {/* Video Prompt Input */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              {mode === 'text-to-video' ? 'Video Prompt Description:' : 'Animation Motion Prompt (Optional):'}
            </label>
            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:ring-2 focus:ring-purple-500 focus:outline-none leading-relaxed"
              placeholder="Describe the scientific animation, camera movement, motion physics..."
            />
          </div>

          {/* Scientific Prompt Presets */}
          <div>
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              MoES Scientific Presets:
            </span>
            <div className="space-y-1.5">
              {PROMPT_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => setPrompt(preset)}
                  className="w-full text-left text-[11px] p-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors line-clamp-1 cursor-pointer"
                >
                  • {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={startGeneration}
            disabled={isGenerating}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 text-white font-semibold rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {isGenerating
                ? 'Veo 3.1 Generating...'
                : mode === 'text-to-video'
                ? 'Generate Video with Veo 3'
                : 'Animate Image into Video'}
            </span>
          </button>
        </div>

        {/* Right Column: Player & Generation Feedback (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Video className="w-4 h-4 text-purple-400" />
                <h4 className="text-sm font-bold text-white">Generated Video Output</h4>
              </div>

              {generatedVideoUrl && (
                <button
                  onClick={handleDownload}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Download MP4</span>
                </button>
              )}
            </div>

            {/* Video Viewport */}
            <div
              className={`bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center relative ${
                aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[9/16] max-h-[460px] mx-auto'
              }`}
            >
              {generatedVideoUrl ? (
                <video
                  src={generatedVideoUrl}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />
              ) : isGenerating ? (
                <div className="p-8 text-center space-y-4 max-w-sm">
                  <div className="w-14 h-14 rounded-2xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center mx-auto text-purple-400 animate-spin">
                    <Sparkles className="w-7 h-7" />
                  </div>

                  <div>
                    <h5 className="text-sm font-bold text-white">Veo 3.1 Neural Rendering</h5>
                    <p className="text-xs text-slate-400 mt-1">{statusMessage}</p>
                  </div>

                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-cyan-500 h-full transition-all duration-500 rounded-full"
                      style={{ width: `${generationProgress}%` }}
                    />
                  </div>

                  <span className="text-[11px] font-mono text-purple-300">
                    Progress: {generationProgress}%
                  </span>
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500 space-y-2">
                  <Film className="w-10 h-10 mx-auto text-slate-700" />
                  <p className="text-xs font-medium">
                    No video generated yet
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Configure your prompt and click Generate to start Veo 3 rendering
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Model Specification Footer */}
          <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>Model: veo-3.1-fast-generate-preview</span>
            <span>Target: {aspectRatio} • 720p HD</span>
          </div>
        </div>
      </div>
    </div>
  );
};
