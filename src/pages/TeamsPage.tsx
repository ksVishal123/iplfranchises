import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Scale, Search, Trophy, Users } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { TeamCard } from '../components/TeamCard';

type TeamSort = 'alpha' | 'titles' | 'spend' | 'winPct';

export const TeamsPage: React.FC = () => {
  const { visibleTeams, visiblePlayers } = useAdmin();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<TeamSort>('alpha');

  const filteredTeams = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = visibleTeams.filter(
      (t) =>
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.shortName.toLowerCase().includes(q) ||
        t.city.toLowerCase().includes(q) ||
        t.homeStadium.toLowerCase().includes(q)
    );

    return [...list].sort((a, b) => {
      if (sortBy === 'titles') return b.history.titles - a.history.titles || a.name.localeCompare(b.name);
      if (sortBy === 'spend') return b.auction2027.auctionSpendCr - a.auction2027.auctionSpendCr;
      if (sortBy === 'winPct') return b.history.winPercentage - a.history.winPercentage;
      return a.name.localeCompare(b.name);
    });
  }, [search, sortBy, visibleTeams]);

  return (
    <div className="min-h-screen bg-[#07080C] pt-24 pb-20 stadium-glow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#F5D061]">
              <Trophy className="h-4 w-4" /> TATA IPL 2027 · OFFICIAL FRANCHISE EXPLORER
            </span>
            <h1 className="mt-2 font-display text-5xl font-black uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
              ALL 10 <span className="text-gold-gradient">IPL 2027 TEAMS</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
              Complete 2027 franchise directory covering {visiblePlayers.length} active squad
              members, stadiums, verified captains &amp; coaches, and post-Goa auction analytics.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/compare"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-5 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FCE588] transition-colors hover:bg-[#D4AF37] hover:text-black"
            >
              <Scale className="h-4 w-4" /> Compare Any 2 Teams
            </Link>
            <Link
              to="/players"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:border-[#D4AF37]/50"
            >
              <Users className="h-4 w-4 text-[#F5D061]" /> All {visiblePlayers.length} Players
            </Link>
          </div>
        </motion.div>

        {/* Controls Bar */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by franchise, city, or home stadium..."
              className="w-full rounded-xl border border-white/12 bg-[#0E121D] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-[#D4AF37]/60 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
              Sort By:
            </span>
            {(
              [
                { id: 'alpha', label: 'A–Z' },
                { id: 'titles', label: 'Most Titles' },
                { id: 'winPct', label: 'Win %' },
                { id: 'spend', label: '2027 Auction Spend' },
              ] as { id: TeamSort; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSortBy(opt.id)}
                className={`rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  sortBy === opt.id
                    ? 'bg-[#D4AF37] text-black'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 10 Franchise Grid */}
        {filteredTeams.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center">
            <p className="text-slate-300">No franchises match &ldquo;{search}&rdquo;.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredTeams.map((team, idx) => (
              <TeamCard key={team.id} team={team} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
