import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, MessageSquare, Send, X } from 'lucide-react';
import { authFetch, optionalAuthFetch } from '../lib/firebase.ts';
import type { AssistantMessageItem, ModuleKey } from '../types/intelligence.ts';

interface AiAssistantDrawerProps {
  open: boolean;
  onClose: () => void;
  activeModule: ModuleKey;
  targetOccupationSlug: string;
  isSignedIn: boolean;
  initialPrompt?: string | null;
  onClearInitialPrompt?: () => void;
  onNavigateModule: (module: ModuleKey) => void;
}

const STARTER_QUESTIONS = [
  "What is happening in Malaysia's Data & AI industry right now?",
  'How might generative AI change Data Analyst responsibilities?',
  'What is the difference between a Data Analyst and a Data Scientist in Malaysia?',
  'Which Malaysian professional communities fit my target career?',
  'What should I learn next to prepare for Malaysia’s cloud and PDPA shifts?',
];

const MODULE_LABELS: Record<ModuleKey, string> = {
  overview: 'Overview',
  industry: 'Industry Intelligence',
  future: 'Future Intelligence',
  careers: 'Careers & Skills',
  communities: 'Communities',
  roadmap: 'My Roadmap',
  profile: 'Profile & Sources',
};

export function AiAssistantDrawer({
  open,
  onClose,
  activeModule,
  targetOccupationSlug,
  isSignedIn,
  initialPrompt,
  onClearInitialPrompt,
  onNavigateModule,
}: AiAssistantDrawerProps) {
  const [messages, setMessages] = useState<AssistantMessageItem[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || !isSignedIn || historyLoaded) return;
    authFetch('/api/assistant/history')
      .then(async (res) => {
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data.messages) && data.messages.length > 0) {
          setMessages(data.messages);
        }
        setHistoryLoaded(true);
      })
      .catch(() => {
        // Non-blocking history load
      });
  }, [open, isSignedIn, historyLoaded]);

  useEffect(() => {
    if (open && initialPrompt && initialPrompt.trim().length >= 3) {
      setInput(initialPrompt);
      onClearInitialPrompt?.();
    }
  }, [open, initialPrompt, onClearInitialPrompt]);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  async function handleAsk(questionText?: string) {
    const query = (questionText ?? input).trim();
    if (query.length < 3 || loading) return;

    setError(null);
    setInput('');
    const userMessage: AssistantMessageItem = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
      citations: [],
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await optionalAuthFetch('/api/assistant/query', {
        method: 'POST',
        body: JSON.stringify({
          question: query,
          activeModule,
          targetOccupationSlug,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to process your question right now.');
      }
      setMessages((prev) => [...prev, data.message as AssistantMessageItem]);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Assistant request failed.');
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="IndustryPath Intelligence Assistant"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-xl bg-white h-full border-l border-slate-200 shadow-2xl flex flex-col">
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#0D6E7A] font-medium">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Grounded Career Advisor</span>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <span className="text-slate-500 font-normal">{MODULE_LABELS[activeModule]}</span>
            </div>
            <h2 className="text-base font-bold text-slate-900 mt-0.5">
              Ask IndustryPath AI
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors shrink-0"
            aria-label="Close AI Assistant"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5 bg-[#F8FAFC]">
          {messages.length === 0 && (
            <div className="space-y-5">
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                <p className="text-sm font-semibold text-slate-900">
                  Evidence-backed guidance for Malaysia’s Data & AI sector
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Ask anything about industry changes, role comparisons, required skills, or your
                  next study milestone. Every answer cites verified platform sources and separates
                  facts from analytical outlook.
                </p>
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-slate-500">Tap a question to get started</p>
                <div className="space-y-2">
                  {STARTER_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleAsk(q)}
                      className="w-full text-left px-4 py-3 text-sm text-slate-700 bg-white hover:border-[#0D6E7A] hover:text-slate-900 border border-slate-200 rounded-xl transition-colors flex items-center justify-between gap-3 group"
                    >
                      <span>{q}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0D6E7A] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={
                msg.role === 'user'
                  ? 'ml-10 bg-[#0F1D2E] text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm leading-relaxed'
                  : 'mr-3 bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-5 py-4 space-y-3 shadow-xs'
              }
            >
              <div className="text-sm leading-relaxed whitespace-pre-line">
                {msg.content}
              </div>

              {msg.role === 'assistant' && msg.epistemicNote && (
                <p className="text-xs text-slate-500 pt-2.5 border-t border-slate-100">
                  Evidence note: {msg.epistemicNote}
                </p>
              )}

              {msg.role === 'assistant' && msg.citations && msg.citations.length > 0 && (
                <div className="pt-2.5 border-t border-slate-100 space-y-1.5">
                  <p className="text-xs font-semibold text-slate-600">Verified Sources Cited</p>
                  <ul className="space-y-1.5">
                    {msg.citations.map((cit, idx) => (
                      <li key={idx} className="text-xs text-slate-600 flex items-start justify-between gap-2">
                        <span>
                          {cit.publisher} — {cit.title}{' '}
                          <span className="text-slate-400">({cit.evidenceType})</span>
                        </span>
                        <a
                          href={cit.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[#0D6E7A] hover:underline shrink-0"
                        >
                          Source <ExternalLink className="w-3 h-3" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {msg.role === 'assistant' && msg.connectedModules && msg.connectedModules.length > 0 && (
                <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center gap-3 text-xs">
                  <span className="text-slate-500">Continue in:</span>
                  {msg.connectedModules.map((mod) => (
                    <button
                      key={mod}
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigateModule(mod);
                      }}
                      className="inline-flex items-center gap-1 font-medium text-[#0D6E7A] hover:underline whitespace-nowrap"
                    >
                      {MODULE_LABELS[mod]}
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="mr-4 bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-xs text-slate-500">
              Retrieving verified Malaysia Data & AI records and preparing citations...
            </div>
          )}

          {error && (
            <div className="p-3.5 border border-red-200 bg-red-50 text-xs text-red-800 rounded-xl">
              {error}
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk();
          }}
          className="p-4 border-t border-slate-200 bg-white space-y-2"
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Malaysia Data & AI trends, roles, or next steps..."
              className="flex-1 px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D6E7A]"
            />
            <button
              type="submit"
              disabled={loading || input.trim().length < 3}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-[#0D6E7A] hover:bg-[#0A5660] disabled:opacity-50 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4" />
              Send
            </button>
          </div>
          <p className="text-[11px] text-slate-500 px-1">
            {isSignedIn
              ? 'Aware of your saved profile & roadmap. Conversation history is private.'
              : 'Sign in via Profile to personalize answers with your saved roadmap.'}
          </p>
        </form>
      </aside>
    </div>
  );
}
