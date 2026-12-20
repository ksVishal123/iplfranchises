import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Trophy } from 'lucide-react';
import { HISTORICAL_SEASONS, TEAMS } from '../data/database';
import { TeamLogo } from '../components/TeamLogo';

export const HistoryPage: React.FC = () => {
  const [filterWinner, setFilterWinner] = useState<string>('all');

  const championshipBoard = useMemo(
    () =>
      [...TEAMS]
        .filter((t) => t.history.titles > 0)
        .sort((a, b) => b.history.titles - a.history.titles),
    []
  );

  const filteredSeasons = useMemo(() => {
    if (filterWinner === 'all') return HISTORICAL_SEASONS;
    return HISTORICAL_SEASONS.filter((s) => s.winnerId === filterWinner);
  }, [filterWinner]);

  return (
    <div className="min-h-screen bg-[#07080C] pb-20 pt-20">
      {/* TROPHY LEGACY HERO */}
      <section className="relative overflow-hidden border-b border-white/10 py-14 sm:py-20">
        <div className="absolute inset-0">
          <img
            src="/images/trophy-spotlight.jpg"
            alt="Official TATA IPL Championship Trophy"
            className="h-full w-full scale-105 object-cover object-[50%_25%] opacity-30 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07080C]/85 via-[#07080C]/75 to-[#07080C]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-8"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-black/65 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FCE588]">
                <Trophy className="h-3.5 w-3.5 text-[#F5D061]" /> HISTORICAL ARCHIVE · 2008 TO 2026
              </span>
              <h1 className="mt-4 font-display text-5xl font-black uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
                IPL CHAMPIONSHIP <span className="text-gold-gradient">HISTORY</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
                Nineteen completed editions leading into the milestone 20th season in 2027. Historical
                results below are explicitly separated from IPL 2027 squads and competition data.
              </p>
            </motion.div>

            {/* Framed Official TATA IPL Trophy Pedestal Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex justify-center lg:col-span-4 lg:justify-end"
            >
              <div className="relative w-56 overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-[#0C101A] shadow-[0_20px_60px_rgba(0,0,0,0.75)] sm:w-64">
                <img
                  src="/images/trophy-pedestal.jpg"
                  alt="TATA IPL Trophy on Official Black & Gold Pedestal"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080C]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 text-center text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#FCE588]">
                  TATA IPL Championship Trophy
                </span>
              </div>
            </motion.div>
          </div>

          {/* Championship Honours Board */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {championshipBoard.map((team) => (
              <Link
                key={team.id}
                to={`/teams/${team.id}`}
                className="glass-panel-gold group flex flex-col items-center rounded-2xl p-4 text-center transition-transform hover:-translate-y-1"
              >
                <TeamLogo teamId={team.id} size={58} />
                <span className="mt-3 font-display text-xl font-black uppercase text-white group-hover:text-[#F5D061]">
                  {team.shortName}
                </span>
                <span className="mt-1 font-mono-num text-2xl font-black text-[#F5D061]">
                  {team.history.titles}×
                </span>
                <span className="mt-1 text-[10px] font-semibold text-slate-400">
                  {team.history.titleYears.join(', ')}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEASON-BY-SEASON TIMELINE */}
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#F5D061]">
              COMPLETE FINALS ARCHIVE (19 SEASONS)
            </span>
            <h2 className="mt-1 font-display text-4xl font-black uppercase text-white">
              Season-by-Season Results (2008–2026)
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'All Seasons (19)' },
              { id: 'mi', label: 'MI (5)' },
              { id: 'csk', label: 'CSK (5)' },
              { id: 'kkr', label: 'KKR (3)' },
              { id: 'rcb', label: 'RCB (2)' },
              { id: 'gt', label: 'GT (1)' },
              { id: 'srh', label: 'SRH (1)' },
              { id: 'rr', label: 'RR (1)' },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilterWinner(btn.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  filterWinner === btn.id
                    ? 'bg-[#D4AF37] text-black'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Upcoming 2027 Banner */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D4AF37]/45 bg-gradient-to-r from-[#D4AF37]/15 via-[#141824] to-[#0C101A] p-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.2em] text-[#FCE588]">
              <Calendar className="h-4 w-4" /> UPCOMING · 20TH EDITION
            </span>
            <h3 className="mt-1 font-display text-3xl font-black uppercase text-white">
              TATA IPL 2027 — Champion To Be Crowned
            </h3>
            <p className="text-xs text-slate-300">
              Royal Challengers Bengaluru enter IPL 2027 as defending back-to-back champions (2025 &amp;
              2026).
            </p>
          </div>
          <Link
            to="/teams"
            className="shrink-0 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-black uppercase tracking-widest text-black hover:brightness-110"
          >
            Explore 2027 Squads
          </Link>
        </div>

        {/* Historical Seasons Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredSeasons.map((season) => (
            <div
              key={season.year}
              className="glass-panel rounded-2xl p-5 transition-colors hover:border-[#D4AF37]/45"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-num text-3xl font-black text-gold-gradient">
                  {season.year}
                </span>
                {season.winnerId !== 'dc-old' ? (
                  <Link to={`/teams/${season.winnerId}`}>
                    <TeamLogo teamId={season.winnerId} size={42} />
                  </Link>
                ) : (
                  <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-bold uppercase text-slate-300">
                    Defunct
                  </span>
                )}
              </div>

              <div className="mt-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5D061]">
                  Champions
                </span>
                <h3 className="font-display text-2xl font-black uppercase text-white">
                  {season.winner}
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  Runner-up: <span className="font-semibold text-white">{season.runnerUp}</span>
                </p>
                <p className="mt-1 text-xs font-semibold text-emerald-300">{season.margin}</p>
              </div>

              <div className="mt-4 flex items-center gap-1.5 border-t border-white/8 pt-3 text-[11px] text-slate-400">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                <span className="truncate">{season.venue}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
