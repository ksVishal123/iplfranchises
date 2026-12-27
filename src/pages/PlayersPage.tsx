import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, Plane, RotateCcw, Search, Users } from 'lucide-react';
import { TEAM_MAP } from '../data/database';
import { useAdmin } from '../context/AdminContext';
import type { AcquisitionType, PlayerRole, TeamId } from '../types/ipl';
import { PlayerCard } from '../components/PlayerCard';

type SortOption = 'price-desc' | 'price-asc' | 'name-asc' | 'team';

export const PlayersPage: React.FC = () => {
  const { visiblePlayers, visibleTeams, state } = useAdmin();
  const [search, setSearch] = useState('');
  const [selectedTeam, setSelectedTeam] = useState<'all' | TeamId>('all');
  const [selectedOrigin, setSelectedOrigin] = useState<'all' | 'indian' | 'overseas'>('all');
  const [selectedRole, setSelectedRole] = useState<'all' | PlayerRole>('all');
  const [selectedAcq, setSelectedAcq] = useState<'all' | AcquisitionType>('all');
  const [sortBy, setSortBy] = useState<SortOption>('price-desc');
  const [visibleCount, setVisibleCount] = useState(40);

  const filteredPlayers = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = visiblePlayers.filter((p) => {
      if (selectedTeam !== 'all' && p.teamId !== selectedTeam) return false;
      if (selectedOrigin === 'indian' && p.isOverseas) return false;
      if (selectedOrigin === 'overseas' && !p.isOverseas) return false;
      if (selectedRole !== 'all' && p.role !== selectedRole) return false;
      if (selectedAcq !== 'all' && p.acquisitionType !== selectedAcq) return false;
      if (q) {
        const team = TEAM_MAP[p.teamId];
        const hay = `${p.name} ${p.country} ${p.role} ${p.roleDetail} ${p.battingStyle} ${p.bowlingStyle} ${team.name} ${team.shortName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-desc') return (b.priceCr ?? -1) - (a.priceCr ?? -1);
      if (sortBy === 'price-asc') return (a.priceCr ?? 999) - (b.priceCr ?? 999);
      if (sortBy === 'team') return a.teamId.localeCompare(b.teamId) || a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name);
    });
  }, [search, selectedTeam, selectedOrigin, selectedRole, selectedAcq, sortBy, visiblePlayers]);

  const counts = useMemo(() => {
    return {
      total: visiblePlayers.length,
      indian: visiblePlayers.filter((p) => !p.isOverseas).length,
      overseas: visiblePlayers.filter((p) => p.isOverseas).length,
      batters: visiblePlayers.filter((p) => p.role === 'Batter').length,
      bowlers: visiblePlayers.filter((p) => p.role === 'Bowler').length,
      allRounders: visiblePlayers.filter((p) => p.role === 'All-rounder').length,
      wicketkeepers: visiblePlayers.filter((p) => p.role === 'Wicketkeeper').length,
    };
  }, [visiblePlayers]);

  const hasActiveFilters =
    search !== '' ||
    selectedTeam !== 'all' ||
    selectedOrigin !== 'all' ||
    selectedRole !== 'all' ||
    selectedAcq !== 'all';

  const resetFilters = () => {
    setSearch('');
    setSelectedTeam('all');
    setSelectedOrigin('all');
    setSelectedRole('all');
    setSelectedAcq('all');
    setVisibleCount(40);
  };

  return (
    <div className="min-h-screen bg-[#07080C] pb-20 pt-24 stadium-glow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 border-b border-white/10 pb-8"
        >
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#F5D061]">
            <Users className="h-4 w-4" /> COMPLETE IPL 2027 PLAYER DATABASE
          </span>
          <h1 className="mt-2 font-display text-5xl font-black uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
            DISCOVER ALL <span className="text-gold-gradient">{counts.total} PLAYERS</span>
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-slate-400 sm:text-base">
            Every verified retained, traded, and Goa auction player across all 10 IPL 2027 squads.
            Filter instantaneously by franchise, nationality, playing role, or acquisition type —
            click any player to inspect their full 2027 profile.
          </p>

          {/* Quick Live Breakdown Counters */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: 'Indian', value: counts.indian },
              { label: 'Overseas', value: counts.overseas },
              { label: 'Batters', value: counts.batters },
              { label: 'Bowlers', value: counts.bowlers },
              { label: 'All-Rounders', value: counts.allRounders },
              { label: 'Wicketkeepers', value: counts.wicketkeepers },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5"
              >
                <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  {item.label}
                </span>
                <span className="font-mono-num text-xl font-bold text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Sticky Filter & Instant Search Command Bar */}
        <div className="glass-panel mb-8 rounded-3xl p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Search Input */}
            <div className="relative lg:col-span-5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F5D061]" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(40);
                }}
                placeholder="Instant search by player, country, style, or franchise..."
                className="w-full rounded-xl border border-white/15 bg-black/50 py-3 pl-10 pr-4 text-sm text-white placeholder-slate-400 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Franchise Select */}
            <div className="lg:col-span-3">
              <select
                value={selectedTeam}
                onChange={(e) => {
                  setSelectedTeam(e.target.value as 'all' | TeamId);
                  setVisibleCount(40);
                }}
                className="w-full rounded-xl border border-white/15 bg-[#0B0F1A] px-3.5 py-3 text-sm font-semibold text-white focus:border-[#D4AF37] focus:outline-none"
                aria-label="Filter by IPL 2027 Team"
              >
                <option value="all">All Active Franchises ({visibleTeams.length})</option>
                {visibleTeams.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.shortName} — {t.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Acquisition Filter */}
            <div className="lg:col-span-2">
              <select
                value={selectedAcq}
                onChange={(e) => {
                  setSelectedAcq(e.target.value as 'all' | AcquisitionType);
                  setVisibleCount(40);
                }}
                className="w-full rounded-xl border border-white/15 bg-[#0B0F1A] px-3.5 py-3 text-sm font-semibold text-white focus:border-[#D4AF37] focus:outline-none"
                aria-label="Filter by acquisition type"
              >
                <option value="all">All Acquisitions</option>
                <option value="Retained">Retained</option>
                <option value="Auction Bought">Auction Bought</option>
                <option value="Traded">Traded</option>
              </select>
            </div>

            {/* Sort */}
            <div className="lg:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full rounded-xl border border-white/15 bg-[#0B0F1A] px-3.5 py-3 text-sm font-semibold text-white focus:border-[#D4AF37] focus:outline-none"
                aria-label="Sort players"
              >
                <option value="price-desc">Highest Value</option>
                <option value="price-asc">Lowest Value</option>
                <option value="name-asc">Name A–Z</option>
                <option value="team">By Franchise</option>
              </select>
            </div>
          </div>

          {/* Pill Filters Row: Role + Indian/Overseas */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <Filter className="h-3.5 w-3.5" /> Role:
              </span>
              {(
                [
                  { id: 'all', label: 'All Players' },
                  { id: 'Batter', label: 'Batsmen' },
                  { id: 'Bowler', label: 'Bowlers' },
                  { id: 'All-rounder', label: 'All-Rounders' },
                  { id: 'Wicketkeeper', label: 'Wicketkeepers' },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setSelectedRole(r.id);
                    setVisibleCount(40);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                    selectedRole === r.id
                      ? 'bg-[#D4AF37] text-black'
                      : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: 'All Nationalities' },
                  { id: 'indian', label: '🇮🇳 Indian' },
                  { id: 'overseas', label: 'Overseas' },
                ] as const
              ).map((orig) => (
                <button
                  key={orig.id}
                  type="button"
                  onClick={() => {
                    setSelectedOrigin(orig.id);
                    setVisibleCount(40);
                  }}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                    selectedOrigin === orig.id
                      ? 'bg-purple-400 text-black'
                      : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {orig.id === 'overseas' && <Plane className="h-3 w-3" />}
                  {orig.label}
                </button>
              ))}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-400/35 bg-rose-500/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-200 hover:bg-rose-500/25"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Result Count Indicator */}
        <div className="mb-5 flex items-center justify-between text-xs text-slate-400">
          <span>
            Showing{' '}
            <strong className="font-mono-num text-white">
              {Math.min(visibleCount, filteredPlayers.length)}
            </strong>{' '}
            of{' '}
            <strong className="font-mono-num text-[#F5D061]">{filteredPlayers.length}</strong>{' '}
            matching IPL 2027 players
          </span>
        </div>

        {/* Players Grid */}
        {!state.showTeamPlayers || visiblePlayers.length === 0 ? (
          <div className="glass-panel rounded-3xl p-14 text-center">
            <p className="font-display text-3xl font-bold uppercase text-white">
              Player Roster Currently Unavailable
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Please check back shortly for the updated IPL 2027 player list.
            </p>
            <Link
              to="/teams"
              className="mt-5 inline-block rounded-xl bg-[#D4AF37] px-6 py-3 text-xs font-black uppercase tracking-widest text-black"
            >
              Explore Franchises
            </Link>
          </div>
        ) : filteredPlayers.length === 0 ? (
          <div className="glass-panel rounded-3xl p-14 text-center">
            <p className="font-display text-2xl font-bold uppercase text-white">
              No Matching IPL 2027 Players
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Try clearing one of your active filters or searching by a different name or franchise.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-black uppercase tracking-widest text-black"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredPlayers.slice(0, visibleCount).map((player) => (
                <PlayerCard key={player.id} player={player} showTeamBadge />
              ))}
            </div>

            {visibleCount < filteredPlayers.length && (
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 40)}
                  className="rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#FCE588] transition-all hover:bg-[#D4AF37] hover:text-black"
                >
                  Load 40 More Players ({filteredPlayers.length - visibleCount} remaining)
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredPlayers.length)}
                  className="rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-slate-300 hover:border-white/30 hover:text-white"
                >
                  Show All {filteredPlayers.length}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
