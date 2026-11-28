import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bot,
  Sparkles,
  Send,
  X,
  Maximize2,
  Minimize2,
  ChevronRight,
  RotateCcw,
  Copy,
  Check,
  Volume2,
  VolumeX,
  Code,
  Compass,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Flame,
  Waves,
  Radar,
  Award,
  Ship,
  HelpCircle,
} from 'lucide-react';

interface CopilotMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  badges?: string[];
  modelUsed?: string;
  suggestedAction?: {
    label: string;
    tab: string;
  };
}

// Markdown Formatter Helper for Structured AI Technical Explanations
const FormattedMessage: React.FC<{ text: string }> = ({ text }) => {
  const [copiedCodeIdx, setCopiedCodeIdx] = useState<number | null>(null);

  const copyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeIdx(idx);
    setTimeout(() => setCopiedCodeIdx(null), 2000);
  };

  // Split by code blocks ```
  const codeBlockRegex = /```([a-zA-Z]*)\n([\s\S]*?)```/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let blockIndex = 0;

  while ((match = codeBlockRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      const regularText = text.substring(lastIndex, match.index);
      parts.push(<RegularMarkdown key={`reg_${lastIndex}`} content={regularText} />);
    }

    const language = match[1] || 'code';
    const codeContent = match[2].trim();
    const currIdx = blockIndex++;

    parts.push(
      <div key={`code_${currIdx}`} className="my-2.5 rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950 font-mono text-[11px]">
        <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900/90 border-b border-slate-800 text-slate-400">
          <span className="flex items-center gap-1.5 font-semibold text-cyan-400">
            <Code className="w-3.5 h-3.5" />
            {language}
          </span>
          <button
            onClick={() => copyCode(codeContent, currIdx)}
            className="flex items-center gap-1 text-[10px] text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
          >
            {copiedCodeIdx === currIdx ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>
        <pre className="p-3 overflow-x-auto text-cyan-100 whitespace-pre leading-relaxed">
          <code>{codeContent}</code>
        </pre>
      </div>
    );

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(<RegularMarkdown key={`reg_${lastIndex}`} content={text.substring(lastIndex)} />);
  }

  return <div className="space-y-1.5 leading-relaxed">{parts}</div>;
};

// Sub-component to format regular markdown lines (headers, bold, bullet points)
const RegularMarkdown: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.split('\n');

  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1.5" />;

        // Header 3
        if (trimmed.startsWith('### ')) {
          return (
            <h4 key={idx} className="text-xs font-black text-cyan-300 tracking-wide mt-2 pt-1 border-t border-slate-800/60 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-cyan-400 shrink-0" />
              {renderBoldInline(trimmed.replace('### ', ''))}
            </h4>
          );
        }

        // Bullet point
        if (trimmed.startsWith('• ') || trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          const itemText = trimmed.replace(/^[•\-\*]\s*/, '');
          return (
            <div key={idx} className="flex items-start space-x-2 pl-1.5">
              <span className="text-cyan-400 font-bold text-xs leading-tight mt-0.5">•</span>
              <span className="text-slate-200 text-xs flex-1">{renderBoldInline(itemText)}</span>
            </div>
          );
        }

        // Numbered list
        const numMatch = trimmed.match(/^(\d+)\.\s*(.*)$/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start space-x-2 pl-1.5">
              <span className="text-cyan-400 font-bold font-mono text-[11px] shrink-0 mt-0.5">
                {numMatch[1]}.
              </span>
              <span className="text-slate-200 text-xs flex-1">{renderBoldInline(numMatch[2])}</span>
            </div>
          );
        }

        return (
          <p key={idx} className="text-xs text-slate-200">
            {renderBoldInline(trimmed)}
          </p>
        );
      })}
    </div>
  );
};

// Inline bolding and code tag parser
function renderBoldInline(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*.*?\*\*|`.*?`)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let counter = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push(text.substring(lastIdx, match.index));
    }

    const chunk = match[0];
    if (chunk.startsWith('**') && chunk.endsWith('**')) {
      parts.push(
        <strong key={`b_${counter++}`} className="font-bold text-white">
          {chunk.slice(2, -2)}
        </strong>
      );
    } else if (chunk.startsWith('`') && chunk.endsWith('`')) {
      parts.push(
        <code
          key={`c_${counter++}`}
          className="bg-slate-800 text-cyan-300 px-1.5 py-0.5 rounded font-mono text-[10.5px] border border-slate-700"
        >
          {chunk.slice(1, -1)}
        </code>
      );
    }

    lastIdx = match.index + chunk.length;
  }

  if (lastIdx < text.length) {
    parts.push(text.substring(lastIdx));
  }

  return parts.length === 0 ? text : <>{parts}</>;
}

export const CapacityAiCopilot: React.FC = () => {
  const { role, currentUser, setActiveTab, activeTab } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Curated doubts categorized by domain
  const quickDoubtCategories = [
    {
      label: '🌀 Cyclones & Severe Weather',
      query: 'Explain tropical cyclogenesis and rapid intensification in Bay of Bengal',
    },
    {
      label: '🛰️ Doppler Radar & Velocity',
      query: 'Explain Doppler Weather Radar de-aliasing and dual-polarization products',
    },
    {
      label: '🌊 ARGO Floats & Ocean CTD',
      query: 'How do INCOIS autonomous ARGO floats collect salinity & temperature profiles?',
    },
    {
      label: '🚨 Tsunami Warning (ITEWS)',
      query: 'How does the Indian Tsunami Early Warning System detect waves using BPRs?',
    },
    {
      label: '🎯 Close My Skill Gaps',
      query: 'What step-by-step roadmap should I follow to close my skill gaps?',
    },
    {
      label: '📜 Competency Passport',
      query: 'How does the Digital Competency Passport and QR verification work?',
    },
    {
      label: '🚢 Mission Samudrayaan',
      query: 'What are the engineering specifications and readiness of MATSYA-6000?',
    },
    {
      label: '💻 Python / Xarray Code',
      query: 'Provide Python Xarray script to analyze and plot MoES NetCDF ocean datasets',
    },
  ];

  // Role-specific suggested questions
  const roleSuggestedQueries =
    role === 'admin'
      ? [
          'Which department has the biggest skill gap?',
          'What is our Mission Readiness for Samudrayaan?',
          'Who are top experts in Doppler Radar?',
          'How does Smart Trainer Matching work?',
        ]
      : role === 'trainer'
      ? [
          'How does AI auto-grade project submissions?',
          'Which trainees need remedial attention?',
          'How to build an adaptive competency quiz?',
          'Recommend case studies for rapid cyclogenesis',
        ]
      : [
          'How do I level up from Beginner to Proficient?',
          'Why was Advanced Cyclone Genesis recommended to me?',
          'How do I earn certified credentials for my passport?',
          'How do 3-minute adaptive quizzes work?',
        ];

  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      id: 'init_1',
      sender: 'assistant',
      text: `Hello ${currentUser.name}! I am **Capacity AI**, your official Scientific & Competency Copilot for the Ministry of Earth Sciences.

Ask me any technical doubt regarding:
• **Earth System Sciences**: Cyclones, NWP models (WRF/NCUM), Doppler radar, ARGO buoys, Tsunami ITEWS, Polar research.
• **Competency & Career**: How to close skill gaps, level up in Bloom's taxonomy, take quizzes, and earn certified credentials.
• **Mission Preparedness**: Samudrayaan MATSYA-6000, Deep Ocean Mission, disaster response readiness, and trainer allocation.`,
      timestamp: 'Just now',
      badges: ['MoES Copilot', 'Gemini 3.7 Flash'],
      modelUsed: 'MoES Scientific Intelligence Engine',
    },
  ]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Clean up speech on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleSpeech = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    } else {
      window.speechSynthesis.cancel();
      // Clean markdown tags for natural speech
      const cleanText = text
        .replace(/###/g, '')
        .replace(/\*\*/g, '')
        .replace(/`{3}[\s\S]*?`{3}/g, 'Code block omitted.')
        .replace(/`/g, '')
        .replace(/•/g, '')
        .replace(/\$/g, '');

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.05;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    }
  };

  const copyResponse = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearHistory = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
    setMessages([
      {
        id: `init_${Date.now()}`,
        sender: 'assistant',
        text: `Consultation session cleared. How can I assist your scientific or competency journey today, ${currentUser.name}?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        badges: ['MoES Copilot', 'Ready'],
      },
    ]);
  };

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query) return;

    const userMsg: CopilotMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      // Call dedicated /api/gemini/copilot endpoint
      const response = await fetch('/api/gemini/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          role,
          userContext: {
            name: currentUser.name,
            designation: currentUser.designation,
            organization: currentUser.organization,
            department: currentUser.department,
            overallCompetency: currentUser.overallCompetency,
            criticalGapsCount: currentUser.criticalGapsCount,
          },
          currentTab: activeTab,
          history: messages.slice(-4).map(m => ({
            sender: m.sender,
            text: m.text,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}`);
      }

      const data = await response.json();

      const botMsg: CopilotMessage = {
        id: `bot_${Date.now()}`,
        sender: 'assistant',
        text: data.reply || 'Unable to formulate response at this moment.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedAction: data.suggestedAction,
        badges: data.badges || ['MoES Copilot'],
        modelUsed: data.modelUsed,
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err: any) {
      console.warn('[Capacity Copilot Frontend] Notice, applying local fallback:', err);
      // Resilient local synthesis fallback
      const fallbackReply = `### Ministry of Earth Sciences (MoES) Domain Intelligence

Regarding your query **"${query}"**:
• **Operational Framework**: The Ministry coordinates meteorological observations (IMD), ocean information (INCOIS), numerical forecasting (NCMRWF), ocean technology (NIOT), and polar science (NCPOR).
• **Recommended Progression**: You can explore related learning modules in your Course Library, evaluate your practical skills via adaptive quizzes, and verify your progress on your Digital Competency Passport.`;

      const botMsg: CopilotMessage = {
        id: `bot_${Date.now()}`,
        sender: 'assistant',
        text: fallbackReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedAction: { label: 'Explore Course Library', tab: 'courses' },
        badges: ['MoES Copilot', 'Domain Fallback'],
      };

      setMessages(prev => [...prev, botMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white p-3.5 rounded-2xl shadow-2xl shadow-blue-500/30 flex items-center space-x-2.5 transition-all hover:scale-105 cursor-pointer border border-cyan-400/40 group"
          aria-label="Open Capacity AI Copilot"
        >
          <div className="relative">
            <Bot className="w-6 h-6 text-white" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse ring-2 ring-slate-900"></span>
          </div>
          <div className="text-left hidden sm:block">
            <div className="flex items-center space-x-1">
              <span className="text-xs font-black tracking-wide block leading-none">CAPACITY AI</span>
              <Sparkles className="w-3 h-3 text-cyan-200" />
            </div>
            <span className="text-[10px] text-cyan-200 font-medium">MoES Scientific Copilot</span>
          </div>
        </button>
      )}

      {/* Chat Drawer / Terminal Window */}
      {isOpen && (
        <div
          className={`fixed bottom-4 sm:bottom-6 right-2 sm:right-6 z-50 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-bottom-5 ${
            isMaximized
              ? 'w-[96vw] sm:w-[760px] h-[90vh] max-h-[840px]'
              : 'w-[96vw] sm:w-[500px] h-[640px]'
          }`}
        >
          {/* Header */}
          <div className="bg-slate-950 p-3.5 border-b border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center p-0.5 shadow-md shadow-cyan-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-xs font-black text-white tracking-wide">Capacity AI</h3>
                  <span className="bg-cyan-950 text-cyan-300 text-[9.5px] font-bold px-2 py-0.5 rounded-md border border-cyan-700/60 font-mono">
                    MoES COPILOT
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[9px] text-emerald-400 font-medium bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                    Live RAG
                  </span>
                </div>
                <p className="text-[10px] text-slate-400">
                  Grounded in Ministry of Earth Sciences (IMD · INCOIS · NCMRWF · NIOT · NCPOR · IITM)
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1 text-slate-400">
              <button
                onClick={handleClearHistory}
                title="Clear conversation"
                className="p-1.5 rounded-lg hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setIsMaximized(!isMaximized)}
                title={isMaximized ? 'Restore window size' : 'Expand window'}
                className="p-1.5 rounded-lg hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              <button
                onClick={() => {
                  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                  setSpeakingId(null);
                  setIsOpen(false);
                }}
                className="p-1.5 rounded-lg hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close copilot"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Topic Chips Slider */}
          <div className="bg-slate-950/90 border-b border-slate-800/80 px-3 py-2 shrink-0">
            <div className="flex items-center space-x-1.5 mb-1.5">
              <Compass className="w-3 h-3 text-cyan-400" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Browse MoES Scientific Doubts:
              </span>
            </div>
            <div className="overflow-x-auto whitespace-nowrap flex gap-1.5 pb-1 no-scrollbar">
              {quickDoubtCategories.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(item.query)}
                  className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-blue-900/60 text-slate-300 hover:text-cyan-200 transition-colors cursor-pointer border border-slate-800 hover:border-cyan-500/50 shrink-0 flex items-center space-x-1 font-medium"
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs bg-slate-900/50">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-3.5 rounded-2xl max-w-[92%] sm:max-w-[85%] ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-sm shadow-md'
                      : 'bg-slate-950 text-slate-200 border border-slate-800 rounded-tl-sm shadow-lg'
                  }`}
                >
                  {/* Assistant Header Badges */}
                  {msg.sender === 'assistant' && (
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800/80 text-[10px] text-slate-400">
                      <div className="flex items-center space-x-1.5">
                        <Bot className="w-3.5 h-3.5 text-cyan-400" />
                        <span className="font-semibold text-slate-300">
                          {msg.modelUsed || 'MoES Scientific Copilot'}
                        </span>
                        {msg.badges && msg.badges.length > 0 && (
                          <span className="bg-blue-950 text-cyan-300 text-[9px] px-1.5 py-0.2 rounded border border-blue-800 font-mono">
                            {msg.badges[0]}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => toggleSpeech(msg.id, msg.text)}
                          title={speakingId === msg.id ? 'Stop reading' : 'Read aloud'}
                          className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                        >
                          {speakingId === msg.id ? (
                            <VolumeX className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => copyResponse(msg.id, msg.text)}
                          title="Copy response"
                          className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Message Content */}
                  <FormattedMessage text={msg.text} />

                  {/* Direct Action Link */}
                  {msg.suggestedAction && (
                    <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400 font-medium">Recommended Next Step:</span>
                      <button
                        onClick={() => {
                          setActiveTab(msg.suggestedAction!.tab);
                          if (!isMaximized) setIsOpen(false);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-[11px] transition-all flex items-center space-x-1.5 shadow-md shadow-blue-500/20 cursor-pointer"
                      >
                        <span>{msg.suggestedAction.label}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
                <span className="text-[9px] text-slate-500 font-mono mt-1 px-1">{msg.timestamp}</span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center space-x-2.5 bg-slate-950 p-3 rounded-2xl border border-slate-800 w-44">
                <div className="flex space-x-1">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce"></span>
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce delay-100"></span>
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce delay-200"></span>
                </div>
                <span className="text-[10.5px] text-cyan-300 font-medium">Synthesizing doubt...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Role-Specific Suggested Queries */}
          <div className="px-3 py-2 bg-slate-950 border-t border-slate-800 shrink-0">
            <div className="text-[10px] text-slate-400 mb-1 flex items-center justify-between">
              <span className="font-semibold text-slate-300">Suggested Questions ({role.toUpperCase()} View):</span>
            </div>
            <div className="overflow-x-auto whitespace-nowrap flex gap-1.5 no-scrollbar pb-0.5">
              {roleSuggestedQueries.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="text-[10.5px] px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer border border-slate-800 shrink-0"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-slate-950 border-t border-slate-800/80 flex items-center space-x-2 shrink-0">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder={`Ask any doubt on meteorology, oceanography, or skill pathways...`}
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-3 pr-8 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
              />
            </div>
            <button
              onClick={() => handleSend()}
              disabled={isTyping || !inputText.trim()}
              className={`p-2.5 rounded-xl transition-all cursor-pointer ${
                inputText.trim()
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
