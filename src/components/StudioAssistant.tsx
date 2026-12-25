import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Send, X } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';

type Message = { role: 'user' | 'assistant'; content: string };
type Language = 'auto' | 'english' | 'hinglish';
const suggestions = ['Bridal packages', 'Party makeup price', 'Booking kaise karein?', 'Studio location'];

export default function StudioAssistant() {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('auto');
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'ai' | 'guide' | null>(null);
  const [error, setError] = useState('');
  const history = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && history.current) history.current.scrollTop = history.current.scrollHeight;
  }, [messages, loading, open, error]);
  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  const send = async (value: string) => {
    const content = value.trim().slice(0, 2000);
    if (!content || loading) return;
    const next: Message[] = [...messages, { role: 'user', content }].slice(-11) as Message[];
    setMessages(next);
    setDraft('');
    setLoading(true);
    setError('');
    try {
      const base = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');
      const response = await fetch(base + '/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next, language }),
        signal: AbortSignal.timeout(25000),
      });
      if (!response.ok) throw new Error('Unable to load reply');
      const result = await response.json() as { reply: string; mode: 'ai' | 'guide' };
      if (!result.reply) throw new Error('Empty reply');
      setMessages([...next, { role: 'assistant', content: result.reply }]);
      setMode(result.mode);
    } catch {
      setError('Assistant is unavailable right now. Please try again or contact us on WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      {open && (
        <section
          aria-label="Studio assistant chat"
          className="absolute bottom-full right-0 mb-3 w-[min(90vw,380px)] overflow-hidden rounded-2xl bg-ivory shadow-soft border border-ink/15 text-ink"
          onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false); }}
        >
          <div className="bg-wine-500 text-white p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Bot size={22} />
              <div><p className="font-semibold">Studio Assistant</p><p className="text-xs text-white/80">English · Hinglish</p></div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="p-1"><X size={20} /></button>
          </div>
          <div className="px-4 py-2 border-b border-ink/10 flex items-center justify-between gap-2">
            <label htmlFor="assistant-language" className="text-xs">Language</label>
            <select id="assistant-language" value={language} onChange={(e) => setLanguage(e.target.value as Language)}
              className="text-xs bg-transparent border border-ink/20 rounded-md px-2 py-1">
              <option value="auto">Auto</option>
              <option value="english">English</option>
              <option value="hinglish">Hinglish</option>
            </select>
          </div>
          <div ref={history} className="h-[min(38dvh,300px)] overflow-y-auto p-4 flex flex-col gap-3" aria-live="polite">
            <p className="self-start rounded-xl bg-ivory-deep px-3 py-2 text-sm">
              Hi! Main aapki makeup services, packages aur booking mein help kar sakta hoon. How can I help?
            </p>
            {!messages.length && (
              <div className="flex flex-wrap gap-2">
                {suggestions.map((item) => (
                  <button key={item} type="button" onClick={() => void send(item)}
                    className="rounded-full border border-wine-500/30 px-3 py-1.5 text-xs text-wine-500">{item}</button>
                ))}
              </div>
            )}
            {messages.map((message, index) => (
              <p key={index} className={`max-w-[90%] whitespace-pre-wrap rounded-xl px-3 py-2 text-sm ${message.role === 'user' ? 'self-end bg-wine-500 text-white' : 'self-start bg-ivory-deep'}`}>
                {message.content}
              </p>
            ))}
            {loading && <p className="text-xs text-ink/60">Thinking…</p>}
            {error && <p className="text-xs text-wine-600">{error}</p>}
          </div>
          <div className="px-4 pb-3 flex flex-wrap gap-3 text-xs text-wine-500">
            <Link to="/booking" onClick={() => setOpen(false)}>Book Now</Link>
            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
            <WhatsAppButton className="!bg-transparent !text-wine-500 !p-0 !text-xs">WhatsApp</WhatsAppButton>
          </div>
          <form className="border-t border-ink/10 p-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); void send(draft); }}>
            <input ref={input} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={2000}
              placeholder="Ask in English or Hinglish" aria-label="Your message"
              className="min-w-0 flex-1 rounded-full border border-ink/20 bg-white px-3 py-2 text-sm" />
            <button type="submit" disabled={loading || !draft.trim()} aria-label="Send message"
              className="rounded-full bg-wine-500 text-white p-2 disabled:opacity-50"><Send size={18} /></button>
          </form>
          <p className="px-4 pb-3 text-[10px] text-ink/50">
            {mode === 'guide' ? 'Studio guide mode. ' : ''}Messages may be sent to OpenAI for replies.
          </p>
        </section>
      )}
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? 'Close assistant' : 'Open AI assistant'}
        className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-wine-500 text-white shadow-soft hover:bg-wine-600">
        {open ? <X size={21} /> : <Bot size={22} />}
      </button>
    </div>
  );
}
