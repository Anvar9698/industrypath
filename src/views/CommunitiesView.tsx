import { useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage.tsx';
import type { CommunityItem, OccupationItem } from '../types/intelligence.ts';

interface CommunitiesViewProps {
  communities: CommunityItem[];
  occupations: OccupationItem[];
}

const CATEGORIES = [
  'All Categories',
  'Developer Community',
  'Data Science & AI Community',
  'Professional Association',
  'University & Student Club',
  'Learning & Skills Ecosystem',
] as const;

export function CommunitiesView({ communities, occupations }: CommunitiesViewProps) {
  const [category, setCategory] = useState<string>('All Categories');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [searchText, setSearchText] = useState('');

  const roleTitleBySlug = new Map(occupations.map((o) => [o.slug, o.shortTitle]));

  const filtered = communities.filter((c) => {
    if (category !== 'All Categories' && c.category !== category) return false;
    if (roleFilter !== 'all' && !c.relatedRoles.includes(roleFilter)) return false;
    if (searchText.trim().length >= 2) {
      const q = searchText.trim().toLowerCase();
      const hay =
        `${c.name} ${c.description} ${c.mainFocus} ${c.geoScope} ${c.relatedSkills.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Editorial Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch surface-card overflow-hidden">
        <div className="lg:col-span-7 p-7 lg:p-9 space-y-4">
          <p className="text-xs font-mono text-[#0D6E7A] font-semibold">
            Module 4 · Professional Communities & Opportunities · Malaysia
          </p>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
            Connect With Official Data & AI Ecosystems
          </h1>
          <p className="text-[15px] text-slate-600 leading-relaxed">
            Discover verified Malaysian and international developer groups, data science
            communities, student chapters, and national skills ecosystems.
          </p>
          <p className="text-xs text-slate-500 pt-3 border-t border-slate-100">
            Discovery directory only: IndustryPath links you directly to official external community
            websites without running event ticketing, mentor matchmaking, or recruiting.
          </p>
        </div>
        <div className="lg:col-span-5 min-h-[210px] bg-slate-100">
          <EditorialImage
            src="/src/assets/images/community_my_meetup_1797596744561.jpg"
            alt="Malaysian university students and developers collaborating at a Kuala Lumpur workspace"
            fallbackTitle="Malaysia Developer & Data Science Communities"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Filters */}
      <section className="surface-card p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  category === cat
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Filter by target role"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="text-xs font-medium border border-slate-200 rounded-xl px-3 py-2 bg-white text-slate-700 focus:outline-none focus:border-[#0D6E7A]"
            >
              <option value="all">All 6 Roles</option>
              {occupations.map((occ) => (
                <option key={occ.slug} value={occ.slug}>
                  Relevant to {occ.title}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Filter communities..."
                className="pl-8 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D6E7A] w-48"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Community Directory Cards */}
      {filtered.length === 0 ? (
        <div className="surface-card p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-900">
            No communities match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All Categories');
              setRoleFilter('all');
              setSearchText('');
            }}
            className="text-xs font-semibold text-[#0D6E7A] hover:underline"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((comm) => (
            <article
              key={comm.slug}
              className="surface-card surface-interactive p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono">
                  <span className="font-semibold text-[#0D6E7A]">{comm.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{comm.geoScope}</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900">{comm.name}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{comm.description}</p>

                <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <p className="text-slate-700">
                    <span className="font-semibold text-slate-500">Main focus: </span>
                    {comm.mainFocus}
                  </p>
                  <p className="text-slate-700">
                    <span className="font-semibold text-slate-500">For: </span>
                    {comm.targetParticipants.join(' · ')}
                  </p>
                  <p className="text-slate-700">
                    <span className="font-semibold text-slate-500">Membership: </span>
                    {comm.membershipInfo}
                  </p>
                  <p className="text-slate-500">
                    <span className="font-semibold">Roles: </span>
                    {comm.relatedRoles.map((r) => roleTitleBySlug.get(r) ?? r).join(' · ')}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[11px] font-mono text-slate-400 truncate">
                  {comm.officialUrl.replace(/^https?:\/\//, '')}
                </span>
                <a
                  href={comm.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0D6E7A] hover:bg-[#0A5660] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  Official Website
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
