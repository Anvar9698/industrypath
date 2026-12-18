import { useEffect, useState } from 'react';
import { ExternalLink, LogIn, LogOut, Save, ShieldCheck } from 'lucide-react';
import { authFetch } from '../lib/firebase.ts';
import type { OccupationItem, SourceRecord, UserProfileData } from '../types/intelligence.ts';

interface ProfileGovernanceViewProps {
  userProfile: UserProfileData | null;
  isSignedIn: boolean;
  occupations: OccupationItem[];
  sources: SourceRecord[];
  onSignIn: () => void;
  onSignOut: () => void;
  onProfileSaved: (profile: UserProfileData) => void;
}

export function ProfileGovernanceView({
  userProfile,
  isSignedIn,
  occupations,
  sources,
  onSignIn,
  onSignOut,
  onProfileSaved,
}: ProfileGovernanceViewProps) {
  const [displayName, setDisplayName] = useState(userProfile?.displayName || '');
  const [educationLevel, setEducationLevel] = useState(
    userProfile?.educationLevel || 'Undergraduate Student (Year 3/4)',
  );
  const [targetOccupationSlug, setTargetOccupationSlug] = useState(
    userProfile?.targetOccupationSlug || 'data-analyst',
  );
  const [weeklyHours, setWeeklyHours] = useState<number>(userProfile?.weeklyHours || 10);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    if (userProfile) {
      setDisplayName(userProfile.displayName || '');
      setEducationLevel(userProfile.educationLevel || 'Undergraduate Student (Year 3/4)');
      setTargetOccupationSlug(userProfile.targetOccupationSlug || 'data-analyst');
      setWeeklyHours(userProfile.weeklyHours || 10);
    }
  }, [userProfile]);

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!isSignedIn) return;
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await authFetch('/api/profile', {
        method: 'PUT',
        body: JSON.stringify({
          displayName,
          educationLevel,
          targetOccupationSlug,
          weeklyHours,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save profile.');
      onProfileSaved(data.profile as UserProfileData);
      setStatusMsg('Profile preferences saved securely.');
    } catch (err: unknown) {
      setStatusMsg(err instanceof Error ? err.message : 'Unable to save profile.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="space-y-1.5">
        <p className="text-xs font-mono text-[#0D6E7A] font-semibold">
          Account · Privacy · Source Governance
        </p>
        <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
          Profile & Verified Source Registry
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          Manage your private IndustryPath account and inspect every curated Malaysian and
          international publisher backing the platform.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        <div className="lg:col-span-7 surface-card p-6 lg:p-7 space-y-5">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Your Account & Career Scope</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isSignedIn
                  ? `Signed in as ${userProfile?.email ?? 'Authenticated Member'}`
                  : 'Sign in with Google to save your career profile, roadmap progress, and AI advisor history.'}
              </p>
            </div>
            {isSignedIn ? (
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0D6E7A] hover:bg-[#0A5660] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign In with Google
              </button>
            )}
          </div>

          {isSignedIn ? (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="prof-name" className="text-xs font-semibold text-slate-700">
                    Display Name
                  </label>
                  <input
                    id="prof-name"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D6E7A]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="prof-role" className="text-xs font-semibold text-slate-700">
                    Primary Target Occupation
                  </label>
                  <select
                    id="prof-role"
                    value={targetOccupationSlug}
                    onChange={(e) => setTargetOccupationSlug(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:border-[#0D6E7A]"
                  >
                    {occupations.map((occ) => (
                      <option key={occ.slug} value={occ.slug}>
                        {occ.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="prof-edu" className="text-xs font-semibold text-slate-700">
                    Education Stage
                  </label>
                  <input
                    id="prof-edu"
                    type="text"
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D6E7A]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="prof-hours" className="text-xs font-semibold text-slate-700">
                    Weekly Learning Commitment (Hours)
                  </label>
                  <input
                    id="prof-hours"
                    type="number"
                    min={2}
                    max={60}
                    value={weeklyHours}
                    onChange={(e) => setWeeklyHours(Number(e.target.value))}
                    className="w-full px-3.5 py-2 text-sm font-mono tabular-nums border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D6E7A]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <p className="text-xs text-slate-500">
                  {statusMsg ?? 'Market: Malaysia · Language: English (Bahasa Melayu planned)'}
                </p>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0D6E7A] hover:bg-[#0A5660] disabled:opacity-60 rounded-xl whitespace-nowrap"
                >
                  <Save className="w-3.5 h-3.5" />
                  {saving ? 'Saving...' : 'Save Preferences'}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
              <p>
                Guest mode gives you full access to Malaysia’s Data & AI intelligence, future
                scenarios, 6 career profiles, and official community links.
              </p>
              <p>
                Sign in with Google above whenever you want to save your personal roadmap, milestone
                checkmarks, and advisor history privately across devices.
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 surface-card p-6 lg:p-7 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <ShieldCheck className="w-4 h-4 text-[#0D6E7A]" />
            <h2 className="text-base font-bold text-slate-900">Privacy & Epistemic Trust</h2>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-600 leading-relaxed list-disc pl-4">
            <li>
              Personal profile fields, roadmaps, and assistant chats are strictly private to your
              verified account.
            </li>
            <li>
              AI requests run server-side with stateless execution so personal prompts are not
              retained upstream.
            </li>
            <li>
              Every factual record tracks publisher, URL, publication date, retrieval date, and
              evidence classification.
            </li>
            <li>
              When standardized Malaysian figures (such as entry-level AI Engineer salaries) are
              unavailable, we state that transparently instead of fabricating numbers.
            </li>
          </ul>
        </div>
      </section>

      <section className="surface-card p-6 lg:p-7 space-y-4">
        <div className="pb-3 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">
            Verified Source & Provenance Registry ({sources.length})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Direct provenance audit trail across Malaysian government, industry, and international
            research publishers.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                <th className="py-2.5 pr-3 whitespace-nowrap">Code</th>
                <th className="py-2.5 px-3">Source Title & Redistribution Note</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Publisher</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Evidence Type</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Published / Retrieved</th>
                <th className="py-2.5 pl-3 text-right whitespace-nowrap">Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 align-top">
              {sources.map((src) => (
                <tr key={src.code} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 pr-3 font-mono text-slate-500 whitespace-nowrap">
                    {src.code}
                  </td>
                  <td className="py-3 px-3 space-y-1 min-w-[260px]">
                    <p className="font-semibold text-slate-900">{src.title}</p>
                    <p className="text-[11px] text-slate-500">{src.licenseNote}</p>
                  </td>
                  <td className="py-3 px-3 text-slate-700 whitespace-nowrap">{src.publisher}</td>
                  <td className="py-3 px-3 font-mono text-slate-600 whitespace-nowrap">
                    {src.evidenceType}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-500 tabular-nums whitespace-nowrap">
                    {src.publishedAt} / {src.retrievedAt}
                  </td>
                  <td className="py-3 pl-3 text-right whitespace-nowrap">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0D6E7A] font-semibold hover:underline"
                    >
                      Open <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
