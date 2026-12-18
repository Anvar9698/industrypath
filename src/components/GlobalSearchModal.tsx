import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Search, X } from 'lucide-react';
import type {
  CommunityItem,
  FutureScenarioItem,
  IndustrySignalItem,
  ModuleKey,
  OccupationItem,
  SourceRecord,
} from '../types/intelligence.ts';

interface SearchResults {
  signals: IndustrySignalItem[];
  scenarios: FutureScenarioItem[];
  occupations: OccupationItem[];
  communities: CommunityItem[];
  sources: SourceRecord[];
}

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigateModule: (module: ModuleKey, detailSlug?: string) => void;
  onOpenTrace: (signalSlug: string) => void;
}

export function GlobalSearchModal({
  open,
  onClose,
  onNavigateModule,
  onOpenTrace,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResults | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setResults(null);
      return;
    }
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults(null);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(true);
      fetch(`/api/intelligence/search?q=${encodeURIComponent(trimmed)}`)
        .then((res) => res.json())
        .then((data: SearchResults) => setResults(data))
        .catch(() => setResults(null))
        .finally(() => setLoading(false));
    }, 180);

    return () => clearTimeout(timer);
  }, [query, open]);

  if (!open) return null;

  const hasMatches =
    results &&
    (results.signals.length > 0 ||
      results.scenarios.length > 0 ||
      results.occupations.length > 0 ||
      results.communities.length > 0 ||
      results.sources.length > 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-900/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Global Intelligence Search"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Malaysia signals, PDPA, NAIO, Data Engineer, SQL, Kaggle, MDEC..."
            className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-md"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-4 space-y-5">
          {query.trim().length < 2 && (
            <p className="text-xs text-slate-500 py-4 text-center">
              Type at least 2 characters to search across all five IndustryPath modules and verified sources.
            </p>
          )}

          {loading && (
            <p className="text-xs text-slate-500 py-4 text-center">Searching Malaysia Data & AI corpus...</p>
          )}

          {!loading && results && !hasMatches && (
            <p className="text-sm text-slate-500 py-6 text-center">
              No matching records found for “{query}”. Try searching for PDPA, cloud, SQL, Data Analyst, or MDEC.
            </p>
          )}

          {!loading && results && hasMatches && (
            <div className="space-y-5">
              {results.occupations.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-slate-500">Careers & Skills</h3>
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                    {results.occupations.map((occ) => (
                      <button
                        key={occ.slug}
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigateModule('careers', occ.slug);
                        }}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900">{occ.title}</p>
                          <p className="text-xs text-slate-500 truncate">{occ.overview}</p>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {results.signals.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-slate-500">Industry Signals & News</h3>
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                    {results.signals.map((sig) => (
                      <button
                        key={sig.slug}
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenTrace(sig.slug);
                        }}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900">{sig.headline}</p>
                          <p className="text-xs text-slate-500">
                            {sig.source.publisher} · {sig.publishedAt} · Trace full impact
                          </p>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {results.scenarios.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-slate-500">Future Scenarios</h3>
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                    {results.scenarios.map((sc) => (
                      <button
                        key={sc.slug}
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigateModule('future');
                        }}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900">{sc.title}</p>
                          <p className="text-xs text-slate-500">
                            {sc.horizon} · {sc.epistemicCategory}
                          </p>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {results.communities.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-slate-500">Professional Communities</h3>
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                    {results.communities.map((comm) => (
                      <a
                        key={comm.slug}
                        href={comm.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2.5 hover:bg-slate-50 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900">{comm.name}</p>
                          <p className="text-xs text-slate-500">
                            {comm.category} · {comm.geoScope}
                          </p>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-[#0E5A68] shrink-0" />
                      </a>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
