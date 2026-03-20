'use client';

import { useState, useRef, useEffect } from 'react';

function renderMarkdown(text) {
  return text
    .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
    .replace(/\n\n/g, '<br/><br/>')
    .replace(/\n/g, '<br/>');
}

const QUICK_PROMPTS = [
  { label: 'mETH', prompts: ['What is the best mETH yield strategy?', 'How do Powder Points work?', 'Explain Pendle PT vs YT'] },
  { label: 'Launch', prompts: ['How to create a successful token?', 'What tokenomics should I use?', 'How does bonding curve work?'] },
  { label: 'Agents', prompts: ['How do AI agents work on Mantle?', 'What agent skills are most profitable?', 'How to invest in an agent?'] },
];

export default function ChatPanel() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const messagesEnd = useRef(null);

  useEffect(() => { messagesEnd.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = async (text) => {
    const userMsg = text || input.trim();
    if (!userMsg) return;
    const newMessages = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      if (data.success) setMessages([...newMessages, { role: 'assistant', content: data.result }]);
      else setMessages([...newMessages, { role: 'assistant', content: 'Sorry, an error occurred.' }]);
    } catch {
      setMessages([...newMessages, { role: 'assistant', content: 'Connection error. Please try again.' }]);
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-7rem)]">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pb-4">
        {messages.length === 0 && (
          <div className="text-center py-12">
            <div className="w-14 h-14 rounded-2xl bg-nexus/10 border border-nexus/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-nexus text-xl font-bold">N</span>
            </div>
            <h3 className="text-white font-semibold mb-2">Nexus AI Assistant</h3>
            <p className="text-gray-500 text-sm mb-6">Ask about mETH yields, token launching, or AI agents on Mantle.</p>

            {/* Tabs */}
            <div className="flex justify-center gap-2 mb-4">
              {QUICK_PROMPTS.map((g, i) => (
                <button key={g.label} onClick={() => setActiveTab(i)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${activeTab === i ? 'bg-nexus/20 text-nexus' : 'bg-surface text-gray-500 hover:text-white'}`}>
                  {g.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {QUICK_PROMPTS[activeTab].prompts.map((q) => (
                <button key={q} onClick={() => sendMessage(q)}
                  className="text-xs px-4 py-2 bg-surface border border-surface-border rounded-full text-gray-400 hover:text-nexus hover:border-nexus/30 transition-all">
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] ${msg.role === 'user'
              ? 'bg-nexus/10 border border-nexus/20 rounded-2xl rounded-tr-sm px-4 py-3'
              : 'bg-surface-card border border-surface-border rounded-2xl rounded-tl-sm px-4 py-3'
            }`}>
              {msg.role === 'assistant' ? (
                <div className="markdown-content text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }} />
              ) : (
                <p className="text-sm text-white">{msg.content}</p>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-surface-card border border-surface-border rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-nexus/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-nexus/40 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-nexus/40 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEnd} />
      </div>

      {/* Input */}
      <div className="border-t border-surface-border pt-4">
        <div className="flex gap-3">
          <textarea
            className="textarea-field flex-1 min-h-[48px] max-h-[120px]"
            rows={1}
            placeholder="Ask about mETH, tokens, agents, or Mantle..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
          />
          <button onClick={() => sendMessage()} disabled={loading || !input.trim()} className="btn-nexus px-6 self-end disabled:opacity-40 disabled:cursor-not-allowed">
            Send
          </button>
        </div>
        <p className="text-[10px] text-gray-600 mt-2">Powered by OpenAI on Mantle Network</p>
      </div>
    </div>
  );
}
