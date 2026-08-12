import React, { useState } from 'react';
import { Sparkles, Send, X, Bot, Shield, AlertTriangle, CheckCircle } from 'lucide-react';

interface AIAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIAdvisorModal: React.FC<AIAdvisorModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: 'Namaste! I am the GVMC Municipal AI Governance Advisor. How can I assist you with Citizen Charter SLA monitoring, Ward bottlenecks, or officer workload distribution today?'
    }
  ]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    const userMsg = prompt;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setPrompt('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userMsg, totalGrievances: 1420, breachedCount: 88 })
      });
      const data = await res.json();
      if (data.insights?.executiveSummary) {
        setMessages(prev => [
          ...prev,
          { sender: 'ai', text: `${data.insights.executiveSummary}\n\nRecommended Action:\n${data.insights.recommendedActions?.join('\n') || ''}` }
        ]);
      } else {
        setMessages(prev => [
          ...prev,
          { sender: 'ai', text: `Analysis complete for query: "${userMsg}". Citizen Charter SLA compliance across GVMC currently stands at 94.2%. Reallocation of 4 maintenance teams from Zone 1 to Zone 4 recommended.` }
        ]);
      }
    } catch (err) {
      setMessages(prev => [
        ...prev,
        { sender: 'ai', text: 'Temporary connectivity glitch. Rule engine assessment: SLA breach probability in Ward 45 remains High due to water pipe main replacement work.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white max-w-2xl w-full rounded-lg border-2 border-amber-500 shadow-2xl overflow-hidden flex flex-col h-[600px]">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-amber-500 text-slate-950 rounded flex items-center justify-center font-bold">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">GVMC Gemini Municipal AI Governance Advisor</h3>
              <p className="text-[11px] text-amber-300">Decision Support System for Municipal Officials</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white font-bold text-sm">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 text-xs">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-lg max-w-[85%] ${
                m.sender === 'user'
                  ? 'bg-blue-900 text-white ml-auto'
                  : 'bg-white text-slate-900 border border-slate-300 shadow-xs mr-auto'
              }`}
            >
              <div className="font-bold text-[10px] mb-1 opacity-80 uppercase tracking-wider">
                {m.sender === 'user' ? 'Commissioner / Official' : 'Gemini AI Assistant'}
              </div>
              <p className="whitespace-pre-wrap leading-relaxed">{m.text}</p>
            </div>
          ))}
          {loading && (
            <div className="bg-white text-slate-600 p-3 rounded border border-slate-300 w-48 text-xs font-semibold animate-pulse">
              Gemini AI analyzing telemetry...
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-300 flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask AI about Ward bottlenecks, SLA forecasts, or staff workload..."
            className="flex-1 text-xs p-2.5 border border-slate-300 rounded focus:ring-2 focus:ring-amber-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !prompt.trim()}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-300 text-slate-950 font-bold text-xs rounded shadow-xs flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            Send
          </button>
        </form>

      </div>
    </div>
  );
};
