import React, { useState } from 'react';
import {
  Sparkles,
  MessageSquare,
  Mic,
  Video,
  Radio,
  Search,
  Zap,
  BrainCircuit,
  Info,
  Layers,
  Cpu
} from 'lucide-react';
import { GeminiChatbotPanel } from './GeminiChatbotPanel';
import { AudioTranscriptionPanel } from './AudioTranscriptionPanel';
import { VeoVideoStudioPanel } from './VeoVideoStudioPanel';
import { LiveVoiceConversationPanel } from './LiveVoiceConversationPanel';

type StudioTab = 'chat' | 'transcribe' | 'veo' | 'live-voice';

export const AiMultimodalStudioView: React.FC = () => {
  const [activeStudioTab, setActiveStudioTab] = useState<StudioTab>('chat');

  const tabs = [
    {
      id: 'chat',
      label: 'Gemini Chatbot & Search Grounding',
      icon: MessageSquare,
      modelBadge: '3.1 Pro / 3.5 Flash / 3.1 Flash-Lite',
      badgeColor: 'text-cyan-400 bg-cyan-950/60 border-cyan-500/40'
    },
    {
      id: 'transcribe',
      label: 'Audio Transcription',
      icon: Mic,
      modelBadge: 'gemini-3.5-transcribe',
      badgeColor: 'text-blue-400 bg-blue-950/60 border-blue-500/40'
    },
    {
      id: 'veo',
      label: 'Veo 3 Video Studio',
      icon: Video,
      modelBadge: 'veo-3.1-fast-generate-preview',
      badgeColor: 'text-purple-400 bg-purple-950/60 border-purple-500/40'
    },
    {
      id: 'live-voice',
      label: 'Live Voice Conversations',
      icon: Radio,
      modelBadge: 'gemini-3.1-flash-live-preview',
      badgeColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-500/40'
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-lg">
        <div className="absolute -right-10 -top-10 w-60 h-60 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                MoES AI Innovation Lab
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                SIH 2026 Multimodal Suite
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mt-2">
              Gemini AI Multimodal Intelligence Studio
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-3xl leading-relaxed">
              Enterprise-grade scientific AI capabilities powered by official Gemini & Veo foundation models.
              Explore high-precision audio transcription, multi-turn reasoning with search grounding, photorealistic video simulation, and real-time live voice dialogues.
            </p>
          </div>

          <div className="flex items-center space-x-2 bg-slate-950 p-2 rounded-xl border border-slate-800 self-start md:self-auto">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <div className="text-left">
              <p className="text-xs font-bold text-slate-200">Google GenAI SDK</p>
              <p className="text-[10px] text-emerald-400 font-mono">Server-Side Proxy Active</p>
            </div>
          </div>
        </div>

        {/* Studio Sub-Navigation Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-6 pt-5 border-t border-slate-800/80">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeStudioTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveStudioTab(tab.id as StudioTab)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-slate-800 border-cyan-500 shadow-md ring-1 ring-cyan-500/50'
                    : 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-800/60 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span className={`text-xs font-bold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                    {tab.label}
                  </span>
                </div>
                <span className={`text-[10px] font-mono mt-2 px-1.5 py-0.5 rounded border ${tab.badgeColor} self-start`}>
                  {tab.modelBadge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panels */}
      <div>
        {activeStudioTab === 'chat' && <GeminiChatbotPanel />}
        {activeStudioTab === 'transcribe' && <AudioTranscriptionPanel />}
        {activeStudioTab === 'veo' && <VeoVideoStudioPanel />}
        {activeStudioTab === 'live-voice' && <LiveVoiceConversationPanel />}
      </div>
    </div>
  );
};
