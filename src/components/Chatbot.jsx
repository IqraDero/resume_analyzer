import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, Send, Bot, AlertCircle } from 'lucide-react';
import ChatMessage from './ChatMessage.jsx';

export default function Chatbot({ messages, onSend, loading, error, suggestions = [], disabled, disabledReason }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  function handleSend(text) {
    const trimmed = (text ?? input).trim();
    if (!trimmed || loading) return;
    onSend(trimmed);
    setInput('');
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close AI Assistant' : 'Open AI Assistant'}
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-navy text-white pl-4 pr-5 py-3.5 shadow-lg hover:bg-ink transition-colors focus-ring"
      >
        {open ? <X size={18} /> : <MessageCircle size={18} />}
        <span className="text-sm font-semibold hidden sm:inline">AI Assistant</span>
      </button>

      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-[92vw] max-w-sm h-[65vh] max-h-[560px] rounded-xl border border-line-strong bg-surface shadow-xl flex flex-col overflow-hidden">
          <div className="px-4 py-3.5 border-b border-line bg-navy text-white flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/15">
              <Bot size={15} />
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight">AI Resume Assistant</p>
              <p className="text-[11px] text-white/70 leading-tight font-mono">
                {loading ? 'thinking…' : 'online'}
              </p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {messages.length === 0 && (
              <ChatMessage role="assistant" content="Hi! I've reviewed your resume. How can I help?" />
            )}
            {messages.map((m, i) => (
              <ChatMessage key={i} role={m.role} content={m.content} />
            ))}
            {loading && <ChatMessage role="assistant" content="AI is thinking…" />}
          </div>

          {error && (
            <div className="mx-4 mb-2 flex items-start gap-2 text-xs text-bad bg-bad-dim rounded-md px-3 py-2">
              <AlertCircle size={14} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {disabled ? (
            <div className="px-4 py-3 border-t border-line text-xs text-ink-soft text-center">
              {disabledReason}
            </div>
          ) : (
            <>
              {messages.length === 0 && suggestions.length > 0 && (
                <div className="px-4 pb-2 flex flex-wrap gap-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleSend(s)}
                      className="text-xs font-medium rounded-full border border-line-strong px-3 py-1.5 text-ink-soft hover:border-blue hover:text-blue transition-colors focus-ring"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <form
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="px-3 py-3 border-t border-line flex items-center gap-2"
              >
                <label htmlFor="chat-input" className="sr-only">Type your question</label>
                <input
                  id="chat-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your question..."
                  disabled={loading}
                  className="flex-1 rounded-md border border-line-strong bg-paper px-3 py-2 text-sm focus-ring focus:border-blue disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-blue text-white hover:bg-navy transition-colors disabled:opacity-40 focus-ring"
                >
                  <Send size={16} />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
}
