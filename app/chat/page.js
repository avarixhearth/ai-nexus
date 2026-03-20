'use client';

import ChatPanel from '../components/ChatPanel';

export default function ChatPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">AI Chat</h1>
        <p className="text-gray-500 text-sm mt-1">Ask Nexus AI about mETH yields, token launching, or AI agents</p>
      </div>
      <ChatPanel />
    </div>
  );
}
