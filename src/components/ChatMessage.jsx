import { Bot, User } from 'lucide-react';

export default function ChatMessage({ role, content }) {
  const isUser = role === 'user';

  return (
    <div className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}>
      <span
        className={`inline-flex items-center justify-center w-7 h-7 rounded-full shrink-0
          ${isUser ? 'bg-navy text-white' : 'bg-blue-dim text-blue'}`}
      >
        {isUser ? <User size={14} /> : <Bot size={14} />}
      </span>
      <div
        className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap
          ${isUser ? 'bg-blue text-white rounded-tr-sm' : 'bg-paper border border-line text-ink rounded-tl-sm'}`}
      >
        {content}
      </div>
    </div>
  );
}
