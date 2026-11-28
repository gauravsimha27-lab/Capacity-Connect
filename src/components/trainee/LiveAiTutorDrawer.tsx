import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  X,
  Copy,
  Check,
  RotateCcw,
  BookOpen,
  Volume2,
  VolumeX,
  Code2,
  HelpCircle,
  BrainCircuit,
  MessageSquareQuote
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { logger } from '../../utils/logger';

interface LiveAiTutorDrawerProps {
  courseTitle?: string;
  moduleTitle?: string;
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  codeSnippet?: string;
  citation?: string;
  timestamp: string;
}

export const LiveAiTutorDrawer: React.FC<LiveAiTutorDrawerProps> = ({
  courseTitle = 'Advanced Physical Oceanography',
  moduleTitle = 'Core Telemetry Processing',
  isOpen,
  onClose,
}) => {
  const { currentUser } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init_1',
      sender: 'ai',
      text: `Hello ${currentUser.name}! I am your **Gemini AI Scientific Course Tutor** for **${courseTitle}**.\n\nAsk me anything about **${moduleTitle}**, scientific equations, SQL queries, or MoES operational guidelines.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      citation: 'MoES Real-Time Gemini RAG Knowledge Base',
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isGenerating]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputVal;
    if (!text.trim() || isGenerating) return;

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputVal('');
    setIsGenerating(true);

    try {
      const res = await fetch('/api/gemini/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          courseTitle,
          moduleTitle,
          context: `User: ${currentUser.name} (${currentUser.role}), Department: ${currentUser.department}`,
        }),
      });

      const data = await res.json();

      const aiMessage: Message = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: data.reply || 'Here is the scientific breakdown based on standard MoES protocols.',
        codeSnippet: data.codeSnippet,
        citation: data.citation || 'MoES Gemini 3.7 Flash Scientific Model',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      logger.error('Error contacting Gemini tutor API, activating local guidance cache:', err);
      const fallbackAi: Message = {
        id: `ai_err_${Date.now()}`,
        sender: 'ai',
        text: `In "${courseTitle}", numerical equations adhere to hydrostatic equilibrium and conservation of potential vorticity. Ensure spatial queries in PostGIS index geometry via GiST for peak performance.`,
        citation: 'MoES Local Scientific Guidance Archive',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, fallbackAi]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }
      const cleanText = text.replace(/[*_#`]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[420px] bg-slate-950 border-l border-slate-800 shadow-2xl flex flex-col transition-all">
      {/* Drawer Header */}
      <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center">
            <BrainCircuit className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-white flex items-center space-x-1.5">
              <span>Gemini AI Scientific Tutor</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            </h3>
            <p className="text-[10px] text-slate-400 truncate max-w-[240px]">
              {courseTitle}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-1">
          <button
            onClick={() => setMessages(messages.slice(0, 1))}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Clear Chat"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Suggested Quick Prompts */}
      <div className="p-2.5 bg-slate-900/60 border-b border-slate-800/80 flex items-center space-x-2 overflow-x-auto scrollbar-none text-[10px]">
        <button
          onClick={() => handleSendMessage(`Explain the core concept in ${moduleTitle} with a formula`)}
          className="bg-slate-800 hover:bg-slate-700 text-cyan-300 px-2.5 py-1 rounded-full border border-slate-700 shrink-0 whitespace-nowrap"
        >
          💡 Explain Core Concept
        </button>
        <button
          onClick={() => handleSendMessage(`How do I write a spatial SQL query for this topic?`)}
          className="bg-slate-800 hover:bg-slate-700 text-emerald-300 px-2.5 py-1 rounded-full border border-slate-700 shrink-0 whitespace-nowrap"
        >
          💻 Show SQL Code
        </button>
        <button
          onClick={() => handleSendMessage(`Generate a practice quiz question on ${moduleTitle}`)}
          className="bg-slate-800 hover:bg-slate-700 text-amber-300 px-2.5 py-1 rounded-full border border-slate-700 shrink-0 whitespace-nowrap"
        >
          📝 Practice Question
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-3.5">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex items-start space-x-2.5 ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'ai' && (
              <div className="w-7 h-7 rounded-lg bg-cyan-950 border border-cyan-800/60 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5 text-cyan-400" />
              </div>
            )}

            <div
              className={`max-w-[85%] rounded-2xl p-3.5 text-xs space-y-2 shadow-md ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-tl-none'
              }`}
            >
              <div className="whitespace-pre-line leading-relaxed">{msg.text}</div>

              {msg.codeSnippet && (
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 font-mono text-[10.5px] my-1.5">
                  <div className="bg-slate-900 px-2.5 py-1 border-b border-slate-800 flex items-center justify-between text-slate-400 text-[9.5px]">
                    <span>Code / Query</span>
                    <button
                      onClick={() => handleCopy(msg.codeSnippet!, msg.id)}
                      className="text-cyan-400 hover:text-cyan-300 flex items-center space-x-1 cursor-pointer"
                    >
                      {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <pre className="p-2.5 text-cyan-300 overflow-x-auto whitespace-pre">
                    {msg.codeSnippet}
                  </pre>
                </div>
              )}

              {msg.citation && (
                <div className="pt-1 border-t border-slate-800/80 flex items-center justify-between text-[9.5px] text-cyan-400/90 font-mono">
                  <span className="flex items-center space-x-1 truncate max-w-[200px]">
                    <BookOpen className="w-2.5 h-2.5 shrink-0" />
                    <span className="truncate">{msg.citation}</span>
                  </span>
                  {msg.sender === 'ai' && (
                    <button
                      onClick={() => handleSpeak(msg.text)}
                      className="text-slate-400 hover:text-cyan-400 p-0.5"
                      title="Read Aloud"
                    >
                      {isSpeaking ? <VolumeX className="w-3 h-3 text-rose-400" /> : <Volume2 className="w-3 h-3" />}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {isGenerating && (
          <div className="flex items-center space-x-2 text-slate-400 text-xs pl-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            <span className="animate-pulse">Gemini 3.7 is synthesizing scientific context...</span>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={e => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-3 bg-slate-900 border-t border-slate-800 flex items-center space-x-2"
      >
        <input
          type="text"
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          placeholder={`Ask about ${moduleTitle}...`}
          className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />
        <button
          type="submit"
          disabled={!inputVal.trim() || isGenerating}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 p-2.5 rounded-xl font-bold transition-all disabled:opacity-50 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
