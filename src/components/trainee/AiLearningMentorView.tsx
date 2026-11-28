import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bot,
  Send,
  Sparkles,
  BookOpen,
  HelpCircle,
  Code2,
  Compass,
  FileCheck2,
  Copy,
  Check,
  RotateCcw,
  Zap
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  codeSnippet?: string;
  citation?: string;
}

const PRESET_PROMPTS = [
  'Explain spatial indexing for Argo ocean buoys in SQL',
  'How do I calculate marine heatwaves using sea surface temperature?',
  'What courses will help me close my Satellite Remote Sensing gap?',
  'Generate 3 practice questions on NetCDF data formats',
  'What is the MoES SOP for early cyclone warning dissemination?'
];

export const AiLearningMentorView: React.FC = () => {
  const { currentUser, skillGaps, setActiveTab } = useApp();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_01',
      sender: 'ai',
      text: `Hello ${currentUser.name}! I am your **Capacity AI Mentor**, calibrated specifically for the Ministry of Earth Sciences (MoES) competency framework.

I can help you:
- 🔍 Break down complex oceanographic and satellite data workflows
- 🗺️ Recommend targeted modules to close your **SQL (-37%)** and **InSAR (-33%)** competency gaps
- 💻 Review your spatial SQL or Python code
- 📚 Answer questions strictly grounded in authorized MoES Standard Operating Procedures (SOPs).

How can I assist your learning today?`,
      timestamp: '10:00 AM',
      citation: 'MoES Capacity Building Directives 2026-v2.4'
    }
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleSend = (textToSend?: string) => {
    const prompt = textToSend || inputVal;
    if (!prompt.trim()) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Contextual responses based on prompt
    setTimeout(() => {
      let aiReply: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: '',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const lower = prompt.toLowerCase();

      if (lower.includes('spatial') || lower.includes('argo') || lower.includes('sql')) {
        aiReply.text = `For Argo floats in PostgreSQL/PostGIS, the standard spatial indexing approach uses **R-Tree GiST (Generalized Search Tree)** indices on the geometry column.

This allows bounding box filtering \`ST_MakeEnvelope\` and proximity queries \`ST_DWithin\` to execute in milliseconds across millions of telemetry points rather than triggering full sequential table scans.`;
        aiReply.codeSnippet = `-- 1. Create Spatial GiST index on float coordinates
CREATE INDEX idx_argo_geom ON argo_buoy_telemetry USING GIST (geom);

-- 2. Query floats within 200km radius of Andaman Sea coordinate
SELECT float_id, sea_surface_temp, salinity_psu, recorded_at
FROM argo_buoy_telemetry
WHERE ST_DWithin(
  geom,
  ST_SetSRID(ST_MakePoint(92.74, 11.62), 4326)::geography,
  200000 -- 200 km
)
ORDER BY recorded_at DESC;`;
        aiReply.citation = 'MoES INCOIS Technical Manual (Doc #MOES-INCOIS-2025-SOP-014)';
      } else if (lower.includes('marine heatwave') || lower.includes('temperature')) {
        aiReply.text = `A **Marine Heatwave (MHW)** according to Hobday et al. (adopted by MoES/INCOIS) is defined when Sea Surface Temperature (SST) exceeds the **90th percentile** climatological threshold for at least **5 consecutive days**.

To compute this in SQL/Python:
1. Establish a 30-year baseline mean for each Julian day and 0.25° grid cell.
2. Calculate the 90th percentile threshold.
3. Isolate clusters where SST > threshold for >= 5 timesteps.`;
        aiReply.citation = 'MoES Ocean Climate Observation Framework 2026';
      } else if (lower.includes('gap') || lower.includes('remote sensing') || lower.includes('insar')) {
        aiReply.text = `Based on your diagnostic profile:
- **Satellite Remote Sensing:** Current: 52% | Target: 85% (**-33% Gap**)

**Recommended Next Step:**
Enroll in **Satellite Remote Sensing & GIS for Earth Observation (MoES-SAT-201)**. Completing this will elevate your level from Developing to Proficient and unlock the **Sentinel-1 InSAR Deformation Project**.`;
        aiReply.citation = 'AI Competency Engine Gap Matrix';
      } else if (lower.includes('netcdf') || lower.includes('quiz')) {
        aiReply.text = `Here is a quick practice diagnostic question on **NetCDF4 / HDF5 Architecture**:

**Question:** Which Python library provides the fastest out-of-core labeled multidimensional slicing on multi-gigabyte NetCDF ocean model outputs?
- **A)** Pandas DataFrames
- **B)** Xarray with Dask integration
- **C)** Standard JSON parser
- **D)** Matplotlib pyplot

*(Hint: Xarray preserves metadata coordinates like \`latitude\`, \`longitude\`, \`depth\`, and \`time\` natively!)*`;
        aiReply.citation = 'MoES Earth System Modeling Competency Curriculum';
      } else {
        aiReply.text = `According to the **Ministry of Earth Sciences (MoES) Standard Operating Procedures**, operational protocols mandate that all telemetry anomalies detected via automated pipelines undergo secondary validation by a certified scientist within 60 minutes before triggering regional cyclone or coastal advisory bulletins.`;
        aiReply.citation = 'MoES National Disaster Management Directive #419';
      }

      setMessages(prev => [...prev, aiReply]);
      setIsTyping(false);
    }, 800);
  };

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
      {/* Mentor Header */}
      <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-extrabold text-white">Capacity AI Learning Mentor</h3>
              <span className="bg-emerald-950 text-emerald-300 border border-emerald-700/60 text-[9.5px] font-bold px-2 py-0.5 rounded-full uppercase">
                Grounded RAG Active
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Zero-Hallucination Assistant trained on MoES Standard Operating Procedures & Scientific Curriculum
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setMessages(messages.slice(0, 1));
          }}
          className="text-xs text-slate-400 hover:text-white p-2 rounded-lg bg-slate-900 border border-slate-800 transition-colors flex items-center space-x-1"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset Chat</span>
        </button>
      </div>

      {/* Preset Prompts Pills */}
      <div className="px-4 py-2 bg-slate-950/60 border-b border-slate-800/80 flex items-center space-x-2 overflow-x-auto scrollbar-none">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider shrink-0">
          Suggested Prompts:
        </span>
        {PRESET_PROMPTS.map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleSend(prompt)}
            className="text-[11px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 px-3 py-1 rounded-full border border-slate-800 transition-all shrink-0 whitespace-nowrap cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex items-start space-x-3 ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'ai' && (
              <div className="w-8 h-8 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-800/60 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-2xl rounded-2xl p-4 text-xs space-y-2.5 shadow-md ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : 'bg-slate-950 text-slate-200 border border-slate-800 rounded-tl-none'
              }`}
            >
              <div className="whitespace-pre-line leading-relaxed">{msg.text}</div>

              {/* Code Snippet Box if Present */}
              {msg.codeSnippet && (
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900/90 font-mono text-[11px] my-2">
                  <div className="bg-slate-900 px-3 py-1.5 border-b border-slate-800 flex items-center justify-between text-slate-400 text-[10px]">
                    <span>PostgreSQL / PostGIS Snippet</span>
                    <button
                      onClick={() => handleCopyCode(msg.codeSnippet!, msg.id)}
                      className="text-cyan-400 hover:text-cyan-300 flex items-center space-x-1 cursor-pointer"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-3 text-cyan-300 overflow-x-auto whitespace-pre leading-normal">
                    {msg.codeSnippet}
                  </pre>
                </div>
              )}

              {/* Grounded Citation Pill */}
              {msg.citation && (
                <div className="pt-1.5 border-t border-slate-900 flex items-center space-x-1.5 text-[10px] text-cyan-400 font-mono">
                  <BookOpen className="w-3 h-3" />
                  <span>Source: {msg.citation}</span>
                </div>
              )}

              <div
                className={`text-[9.5px] ${
                  msg.sender === 'user' ? 'text-blue-200' : 'text-slate-500'
                } text-right`}
              >
                {msg.timestamp}
              </div>
            </div>

            {msg.sender === 'user' && (
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-8 h-8 rounded-lg object-cover ring-1 ring-cyan-500 shrink-0 mt-0.5"
              />
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center space-x-3 text-slate-400 text-xs pl-2">
            <Bot className="w-4 h-4 text-cyan-400 animate-spin" />
            <span className="animate-pulse">Capacity AI is synthesizing MoES scientific repositories...</span>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-slate-950 border-t border-slate-800 flex items-center space-x-2"
      >
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Ask anything about oceanography, AI models, skill gaps, or MoES SOPs..."
          className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />
        <button
          type="submit"
          disabled={!inputVal.trim() || isTyping}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 p-2.5 rounded-xl font-bold shadow-md transition-all disabled:opacity-50 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
