import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, GitBranch, X } from 'lucide-react';
import type { ConnectionTrace, ModuleKey } from '../types/intelligence.ts';

interface ConnectionTraceDrawerProps {
  signalSlug: string | null;
  onClose: () => void;
  onNavigateModule: (module: ModuleKey, detailSlug?: string) => void;
}

export function ConnectionTraceDrawer({
  signalSlug,
  onClose,
  onNavigateModule,
}: ConnectionTraceDrawerProps) {
  const [trace, setTrace] = useState<ConnectionTrace | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!signalSlug) {
      setTrace(null);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(`/api/intelligence/connections/${encodeURIComponent(signalSlug)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Unable to load connection trace.');
        return data.trace as ConnectionTrace;
      })
      .then((result) => {
        if (!cancelled) setTrace(result);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load trace.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [signalSlug]);

  if (!signalSlug) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Intelligence Connection Trace"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-2xl bg-white h-full overflow-y-auto border-l border-slate-200 shadow-2xl flex flex-col">
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#0D6E7A] font-medium">
              <GitBranch className="w-3.5 h-3.5 shrink-0" />
              <span>Intelligence Connection Engine</span>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <span className="text-slate-500 font-normal">7-Step Impact Chain</span>
            </div>
            <h2 className="text-base font-bold text-slate-900 truncate mt-1">
              {trace?.signal.headline ?? 'Tracing cross-module impact...'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors shrink-0"
            aria-label="Close trace panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 lg:p-7 flex-1">
          {loading && (
            <div className="space-y-5 animate-pulse">
              <div className="h-6 bg-slate-100 rounded w-1/3" />
              <div className="h-24 bg-slate-100 rounded-xl" />
              <div className="h-24 bg-slate-100 rounded-xl" />
              <div className="h-24 bg-slate-100 rounded-xl" />
            </div>
          )}

          {error && (
            <div className="p-4 border border-red-200 bg-red-50 text-sm text-red-800 rounded-xl">
              {error}
            </div>
          )}

          {!loading && !error && trace && (
            <ol className="relative space-y-8">
              {/* Vertical guide rail */}
              <div
                className="absolute left-3.5 top-3 bottom-3 w-px bg-slate-200"
                aria-hidden="true"
              />

              {/* Step 1 */}
              <li className="relative pl-11 space-y-2">
                <span className="absolute left-0 top-0 w-7 h-7 rounded-full bg-[#0D6E7A] text-white text-xs font-mono font-semibold flex items-center justify-center">
                  1
                </span>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
                  <span className="font-semibold text-slate-800">Industry Signal</span>
                  <span aria-hidden="true">·</span>
                  <span>{trace.signal.epistemicCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span>{trace.signal.publishedAt}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{trace.signal.headline}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{trace.signal.summary}</p>
                <div className="pt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{trace.signal.source.publisher}</span>
                  <span aria-hidden="true">·</span>
                  <span>{trace.signal.source.evidenceType}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={trace.signal.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0D6E7A] hover:underline font-medium"
                  >
                    Original Source
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>

              {/* Step 2 */}
              <li className="relative pl-11 space-y-2">
                <span className="absolute left-0 top-0 w-7 h-7 rounded-full bg-slate-100 border border-slate-300 text-slate-700 text-xs font-mono font-semibold flex items-center justify-center">
                  2
                </span>
                <div className="text-xs text-slate-500 font-mono">
                  <span className="font-semibold text-slate-800">Industry Impact</span> ·{' '}
                  {trace.industryImpact.isHypothesis ? 'Analytical Hypothesis' : 'Evidence-Based Synthesis'}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{trace.industryImpact.whyItMatters}</p>
                <p className="text-xs text-slate-500">
                  Affected Malaysia segments: {trace.industryImpact.segments.join(' · ')}
                </p>
              </li>

              {/* Step 3 */}
              <li className="relative pl-11 space-y-3">
                <span className="absolute left-0 top-0 w-7 h-7 rounded-full bg-slate-100 border border-slate-300 text-slate-700 text-xs font-mono font-semibold flex items-center justify-center">
                  3
                </span>
                <div className="flex items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 font-mono">
                    <span className="font-semibold text-slate-800">Future Scenario</span> · Hypothetical Outlook
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateModule('future');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0D6E7A] hover:underline whitespace-nowrap shrink-0"
                  >
                    View Future Module <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {trace.scenarios.map(({ scenario, rationale }) => (
                  <div key={scenario.slug} className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1.5">
                    <div className="text-xs text-slate-500 font-mono">
                      {scenario.horizon} · Confidence: {scenario.confidenceLevel}
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">{scenario.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{rationale}</p>
                    <p className="text-xs text-slate-500 pt-1">
                      Key uncertainty: {scenario.uncertaintyNote}
                    </p>
                  </div>
                ))}
              </li>

              {/* Step 4 */}
              <li className="relative pl-11 space-y-3">
                <span className="absolute left-0 top-0 w-7 h-7 rounded-full bg-slate-100 border border-slate-300 text-slate-700 text-xs font-mono font-semibold flex items-center justify-center">
                  4
                </span>
                <div className="text-xs text-slate-500 font-mono">
                  <span className="font-semibold text-slate-800">Occupational Impact</span> · Roles Affected
                </div>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                  {trace.occupations.map(({ occupation, impactSummary, isHypothesis }) => (
                    <div
                      key={occupation.slug}
                      className="p-3.5 hover:bg-slate-50/80 transition-colors flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-slate-900 text-sm">{occupation.title}</span>
                          <span aria-hidden="true">·</span>
                          <span>{isHypothesis ? 'Analytical Hypothesis' : 'Evidence-Based'}</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{impactSummary}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigateModule('careers', occupation.slug);
                        }}
                        className="text-xs font-medium text-[#0D6E7A] hover:underline whitespace-nowrap shrink-0 pt-0.5"
                      >
                        Inspect Role
                      </button>
                    </div>
                  ))}
                </div>
              </li>

              {/* Step 5 */}
              <li className="relative pl-11 space-y-2.5">
                <span className="absolute left-0 top-0 w-7 h-7 rounded-full bg-slate-100 border border-slate-300 text-slate-700 text-xs font-mono font-semibold flex items-center justify-center">
                  5
                </span>
                <div className="text-xs text-slate-500 font-mono">
                  <span className="font-semibold text-slate-800">Skill Impact</span> · Capabilities Rising
                </div>
                <div className="space-y-2">
                  {trace.skills.map((sk) => (
                    <div key={sk.name} className="text-sm leading-relaxed">
                      <span className="font-semibold text-slate-900">{sk.name}</span>
                      <span className="text-slate-400 mx-2">—</span>
                      <span className="text-slate-600">{sk.rationale}</span>
                    </div>
                  ))}
                </div>
              </li>

              {/* Step 6 */}
              <li className="relative pl-11 space-y-3">
                <span className="absolute left-0 top-0 w-7 h-7 rounded-full bg-slate-100 border border-slate-300 text-slate-700 text-xs font-mono font-semibold flex items-center justify-center">
                  6
                </span>
                <div className="flex items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 font-mono">
                    <span className="font-semibold text-slate-800">Professional Communities</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateModule('communities');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0D6E7A] hover:underline whitespace-nowrap shrink-0"
                  >
                    All Communities <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-2.5">
                  {trace.communities.map((comm) => (
                    <div key={comm.slug} className="flex items-start justify-between gap-4 text-sm">
                      <div>
                        <p className="font-medium text-slate-900">{comm.name}</p>
                        <p className="text-xs text-slate-500">
                          {comm.category} · {comm.geoScope}
                        </p>
                      </div>
                      <a
                        href={comm.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#0D6E7A] hover:underline whitespace-nowrap shrink-0"
                      >
                        Official Site <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </li>

              {/* Step 7 */}
              <li className="relative pl-11 space-y-3">
                <span className="absolute left-0 top-0 w-7 h-7 rounded-full bg-[#0D6E7A] text-white text-xs font-mono font-semibold flex items-center justify-center">
                  7
                </span>
                <div className="text-xs text-slate-500 font-mono">
                  <span className="font-semibold text-slate-800">Personal Roadmap Action</span>
                </div>
                {trace.roadmapGuidance.map((item, idx) => (
                  <p key={idx} className="text-sm text-slate-700 leading-relaxed">
                    {item.action}
                  </p>
                ))}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      const primaryRole = trace.occupations[0]?.occupation.slug;
                      onClose();
                      onNavigateModule('roadmap', primaryRole);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0D6E7A] hover:bg-[#0A5660] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Apply to My Personal Roadmap
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </li>
            </ol>
          )}
        </div>
      </aside>
    </div>
  );
}
