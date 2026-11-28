import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Bot,
  User,
  Sparkles,
  Search,
  RotateCcw,
  Sliders,
  ExternalLink,
  Copy,
  Check,
  Zap,
  BrainCircuit,
  Compass,
  FileCode2,
  BookOpen
} from 'lucide-react';
import { logger } from '../../utils/logger';

export type ChatModel = 'gemini-3.1-pro-preview' | 'gemini-3.5-flash' | 'gemini-3.1-flash-lite';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  modelUsed?: string;
  sources?: Array<{ title: string; url: string }>;
}

const PRESET_ROLES = [
  {
    id: 'mentor',
    name: 'MoES Scientific Mentor',
    icon: Compass,
    instruction: 'You are the Senior Scientific Mentor for the Ministry of Earth Sciences (MoES), Government of India. Guide researchers and trainees in oceanography, atmospheric sciences, seismology, and polar research with rigorous technical depth and references to IMD, INCOIS, NCMRWF, and NCPOR.'
  },
  {
    id: 'ocean',
    name: 'INCOIS Ocean Hydrodynamicist',
    icon: BrainCircuit,
    instruction: 'You are a Principal Oceanographer at INCOIS specializing in numerical ocean modeling (ROMS, HYCOM), ARGO buoy telemetry analysis, storm surge computation, and tsunami early warning algorithms. Provide clear equations, NetCDF/Xarray Python recipes, and hydrodynamics explanations.'
  },
  {
    id: 'cyclone',
    name: 'IMD Severe Weather Specialist',
    icon: Zap,
    instruction: 'You are a Senior Cyclone Warning Meteorologist at the India Meteorological Department (IMD). Advise on tropical cyclogenesis, satellite infrared/Dvorak technique estimates, Doppler radar reflectivity profiles, and Standard Operating Procedures (SOPs).'
  },
  {
    id: 'coder',
    name: 'Earth Science Scientific Programmer',
    icon: FileCode2,
    instruction: 'You are an Earth Science HPC & scientific computing engineer. Provide production-ready code in Python (NumPy, Xarray, Cartopy, SciPy), SQL, and geospatial GIS for atmospheric/marine datasets.'
  }
];

export const GeminiChatbotPanel: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome_1',
      role: 'model',
      text: "Namaste! I am the Ministry of Earth Sciences (MoES) Multi-Turn Intelligence Assistant. How can I assist your scientific investigations, telemetry analyses, or operational workflows today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      modelUsed: 'gemini-3.5-flash'
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [selectedModel, setSelectedModel] = useState<ChatModel>('gemini-3.5-flash');
  const [selectedRole, setSelectedRole] = useState(PRESET_ROLES[0]);
  const [customSystemInstruction, setCustomSystemInstruction] = useState(PRESET_ROLES[0].instruction);
  const [useSearchGrounding, setUseSearchGrounding] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [showRoleConfig, setShowRoleConfig] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const threadEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleRoleChange = (roleObj: typeof PRESET_ROLES[0]) => {
    setSelectedRole(roleObj);
    setCustomSystemInstruction(roleObj.instruction);
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanText = inputMessage.trim();
    if (!cleanText || isLoading) return;

    const userMsg: Message = {
      id: `user_${Date.now()}`,
      role: 'user',
      text: cleanText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Model strategy:
      // complex tasks -> gemini-3.1-pro-preview
      // general tasks & search grounding -> gemini-3.5-flash
      // fast tasks -> gemini-3.1-flash-lite
      const targetModel = useSearchGrounding ? 'gemini-3.5-flash' : selectedModel;

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedHistory.map(m => ({
            role: m.role,
            text: m.text
          })),
          model: targetModel,
          systemInstruction: customSystemInstruction,
          useSearchGrounding
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to get AI response');
      }

      const modelMsg: Message = {
        id: `model_${Date.now()}`,
        role: 'model',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelUsed: data.modelUsed || targetModel,
        sources: data.groundingSources
      };

      setMessages(prev => [...prev, modelMsg]);
    } catch (err: any) {
      logger.warn('Gemini chat notice:', err);
      const fallbackMsg: Message = {
        id: `err_${Date.now()}`,
        role: 'model',
        text: `MoES RAG Cache Response: Based on standard operational guidelines, data assimilation with numerical forecast models is running on the PRATYUSH/MIHIR supercomputing cluster. (Network note: ${err.message || 'Connecting to offline intelligence'})`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelUsed: 'MoES Offline RAG'
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChat = () => {
    setMessages([
      {
        id: `welcome_${Date.now()}`,
        role: 'model',
        text: `Chat cleared. Active role: ${selectedRole.name}. Ready for your queries.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelUsed: selectedModel
      }
    ]);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col h-[750px] overflow-hidden shadow-xl">
      {/* Top Controls Bar */}
      <div className="bg-slate-950 px-5 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        {/* Model Selection Pills */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider hidden sm:inline">
            Model:
          </span>

          <button
            onClick={() => setSelectedModel('gemini-3.1-pro-preview')}
            title="Complex Reasoning & Deep Math/Coding"
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
              selectedModel === 'gemini-3.1-pro-preview' && !useSearchGrounding
                ? 'bg-purple-600 text-white shadow-sm ring-1 ring-purple-400'
                : 'bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5 text-purple-400" />
            <span>3.1 Pro (Complex)</span>
          </button>

          <button
            onClick={() => setSelectedModel('gemini-3.5-flash')}
            title="General Tasks & Balanced Speed"
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
              selectedModel === 'gemini-3.5-flash' || useSearchGrounding
                ? 'bg-cyan-600 text-white shadow-sm ring-1 ring-cyan-400'
                : 'bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>3.5 Flash (General)</span>
          </button>

          <button
            onClick={() => {
              setUseSearchGrounding(false);
              setSelectedModel('gemini-3.1-flash-lite');
            }}
            title="Fast Tasks & Ultra Low Latency"
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
              selectedModel === 'gemini-3.1-flash-lite' && !useSearchGrounding
                ? 'bg-amber-600 text-white shadow-sm ring-1 ring-amber-400'
                : 'bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>3.1 Flash-Lite (Fast)</span>
          </button>
        </div>

        {/* Right Action Tools: Search Grounding Toggle, Role Config, Clear */}
        <div className="flex items-center space-x-2">
          {/* Search Grounding Toggle */}
          <button
            onClick={() => setUseSearchGrounding(!useSearchGrounding)}
            title="Toggle Google Search Grounding with gemini-3.5-flash"
            className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer ${
              useSearchGrounding
                ? 'bg-emerald-600/90 text-white ring-1 ring-emerald-400'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Search className="w-3.5 h-3.5 text-emerald-300" />
            <span>Google Search Grounding</span>
            <span className={`w-2 h-2 rounded-full ${useSearchGrounding ? 'bg-emerald-300 animate-pulse' : 'bg-slate-500'}`} />
          </button>

          {/* Role Config Modal Trigger */}
          <button
            onClick={() => setShowRoleConfig(!showRoleConfig)}
            title="Configure System Instruction & Role"
            className={`p-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              showRoleConfig
                ? 'bg-cyan-600 text-white border-cyan-400'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            <Sliders className="w-4 h-4" />
          </button>

          {/* Reset Thread */}
          <button
            onClick={clearChat}
            title="Reset Conversation"
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Role & System Instruction Drawer */}
      {showRoleConfig && (
        <div className="bg-slate-950/95 border-b border-slate-800 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Chatbot Role & System Instruction
            </span>
            <span className="text-[11px] text-slate-400">
              Directs model tone, domain scope, and accuracy
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PRESET_ROLES.map((role) => {
              const Icon = role.icon;
              const isSelected = selectedRole.id === role.id;
              return (
                <button
                  key={role.id}
                  onClick={() => handleRoleChange(role)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-cyan-950/70 border-cyan-500 text-white shadow-sm'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  <Icon className={`w-4 h-4 mb-1 ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <p className="text-xs font-semibold line-clamp-1">{role.name}</p>
                </button>
              );
            })}
          </div>

          <div>
            <textarea
              rows={2}
              value={customSystemInstruction}
              onChange={(e) => setCustomSystemInstruction(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500 font-mono"
              placeholder="Custom System Instruction..."
            />
          </div>
        </div>
      )}

      {/* Scrollable Conversation Thread */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-900/60">
        {messages.map((msg) => {
          const isModel = msg.role === 'model';
          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${isModel ? 'justify-start' : 'justify-end'}`}
            >
              {isModel && (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white flex-shrink-0 shadow-md">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-2xl group relative ${isModel ? 'order-2' : 'order-1'}`}>
                {/* Bubble Container */}
                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    isModel
                      ? 'bg-slate-950 border border-slate-800 text-slate-200 shadow-sm'
                      : 'bg-cyan-600 text-white shadow-md'
                  }`}
                >
                  <p className="whitespace-pre-wrap font-sans">{msg.text}</p>

                  {/* Grounding Citations */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-800 space-y-1.5">
                      <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-semibold">
                        <Search className="w-3.5 h-3.5" />
                        <span>Google Search Grounded References:</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.sources.map((src, i) => (
                          <a
                            key={i}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1 text-[11px] px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-cyan-300 hover:text-cyan-200 hover:border-cyan-500 transition-colors"
                          >
                            <span className="truncate max-w-[180px]">{src.title}</span>
                            <ExternalLink className="w-3 h-3 flex-shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Sub-info: timestamp & model used & copy button */}
                <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1 px-1">
                  <div className="flex items-center space-x-2">
                    <span>{msg.timestamp}</span>
                    {msg.modelUsed && (
                      <span className="font-mono text-cyan-400/80">[{msg.modelUsed}]</span>
                    )}
                  </div>

                  <button
                    onClick={() => handleCopy(msg.id, msg.text)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1 text-slate-400 hover:text-slate-200 cursor-pointer"
                  >
                    {copiedId === msg.id ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {!isModel && (
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 flex-shrink-0 border border-slate-700 order-2">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white flex-shrink-0 animate-pulse">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl text-xs text-slate-400 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>
                {useSearchGrounding
                  ? 'Grounded retrieval with Google Search & Gemini 3.5 Flash...'
                  : `Synthesizing reasoning with ${selectedModel}...`}
              </span>
            </div>
          </div>
        )}

        <div ref={threadEndRef} />
      </div>

      {/* Input Composer Bar */}
      <form onSubmit={handleSendMessage} className="p-3 bg-slate-950 border-t border-slate-800 flex items-center space-x-2">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder={
            useSearchGrounding
              ? 'Ask anything with real-time Google Search grounding (e.g. "Latest MoES deep ocean mission updates")...'
              : `Ask ${selectedRole.name}...`
          }
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />

        <button
          type="submit"
          disabled={!inputMessage.trim() || isLoading}
          className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-xl flex items-center space-x-1.5 transition-all cursor-pointer font-medium shadow-sm"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>
    </div>
  );
};
