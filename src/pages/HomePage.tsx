import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  ChevronRight,
  Flame,
  Gavel,
  Scale,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { AUCTION_OVERVIEW, TEAM_MAP, TRADES_2027 } from '../data/database';
import { useAdmin } from '../context/AdminContext';
import { TeamCard } from '../components/TeamCard';
import { PlayerCard } from '../components/PlayerCard';

export const HomePage: React.FC = () => {
  const { visibleTeams, visiblePlayers } = useAdmin();

  const topAuctionBuys = [...visiblePlayers]
    .filter((p) => p.acquisitionType === 'Auction Bought' && p.priceCr !== null)
    .sort((a, b) => (b.priceCr ?? 0) - (a.priceCr ?? 0))
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-[#07080C]">
      {/* FULL-SCREEN CINEMATIC STADIUM HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
        {/* Background Stadium Photography */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-stadium.jpg"
            alt="Night-time IPL 2027 Cricket Stadium under floodlights"
            className="h-full w-full object-cover object-center scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07080C]/80 via-[#07080C]/55 to-[#07080C]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07080C]/92 via-[#07080C]/55 to-transparent" />
          {/* Gold stadium floodlight flare */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
            style={{ background: 'radial-gradient(circle, #F5D061 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#0C101A]/75 px-4 py-1.5 backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-[#F5D061] shadow-[0_0_12px_#F5D061]" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#FCE588]">
                  TATA IPL 2027 · 20TH EDITION · OFFICIAL SQUADS VERIFIED
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className="font-display text-6xl font-black uppercase leading-[0.88] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-[6.5rem]"
              >
                THE BATTLE
                <span className="block text-gold-gradient">FOR GLORY</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18 }}
                className="mt-6 max-w-2xl font-display text-2xl font-bold uppercase tracking-[0.14em] text-slate-200 sm:text-3xl"
              >
                10 FRANCHISES. ONE TROPHY. IPL 2027.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
              >
                Explore every verified 2027 franchise squad, all {visiblePlayers.length} active players,
                Goa mini-auction record buys, blockbuster player trades, and 19 seasons of IPL
                championship heritage.
              </motion.p>

              {/* Hero Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32 }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/teams"
                  className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#FCE588] via-[#F5D061] to-[#D4AF37] px-7 py-4 text-xs font-black uppercase tracking-[0.2em] text-black shadow-[0_14px_38px_rgba(212,175,55,0.38)] transition-all hover:scale-[1.02] hover:shadow-[0_18px_46px_rgba(212,175,55,0.52)]"
                >
                  <span>EXPLORE ALL TEAMS</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/players"
                  className="group inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white/[0.06] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-white backdrop-blur-md transition-all hover:border-[#F5D061]/60 hover:bg-white/[0.12]"
                >
                  <Users className="h-4 w-4 text-[#F5D061]" />
                  <span>DISCOVER PLAYERS</span>
                </Link>
              </motion.div>
            </div>

            {/* Right Cinematic Trophy Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="lg:col-span-4"
            >
              <div className="glass-panel-gold overflow-hidden rounded-3xl shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
                <div className="relative h-72 overflow-hidden bg-[#0A0D14]">
                  <img
                    src="/images/trophy-spotlight.jpg"
                    alt="Official TATA IPL Championship Trophy"
                    className="h-full w-full object-cover object-[50%_24%] transition-transform duration-700 hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1017] via-[#0D1017]/20 to-black/30" />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#F5D061]/20" />
                  <div className="absolute left-4 top-4 rounded-full border border-[#F5D061]/45 bg-black/75 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FCE588] backdrop-blur-md">
                    Defending Champions
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                        2025 &amp; 2026 Title Holders
                      </p>
                      <h3 className="mt-0.5 font-display text-2xl font-black uppercase text-white">
                        Royal Challengers Bengaluru
                      </h3>
                    </div>
                    <Trophy className="h-7 w-7 shrink-0 text-[#F5D061]" />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Record 2027 Buy
                      </span>
                      <span className="font-mono-num text-sm font-bold text-[#F5D061]">
                        ₹28.00 Cr
                      </span>
                      <span className="block text-[11px] text-slate-300">M. Pathirana (MI)</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Goa Auction Spend
                      </span>
                      <span className="font-mono-num text-sm font-bold text-white">
                        ₹{AUCTION_OVERVIEW.totalAuctionSpendCr} Cr
                      </span>
                      <span className="block text-[11px] text-slate-300">
                        {AUCTION_OVERVIEW.totalPlayersSold} Players Sold
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Season Pulse Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {[
              { label: 'Active Franchises', value: `${visibleTeams.length}`, sub: 'Complete 2027 Rosters' },
              { label: 'Active 2027 Players', value: `${visiblePlayers.length}`, sub: 'Verified 2027 Squads' },
              { label: 'Goa Auction Spend', value: `₹${AUCTION_OVERVIEW.totalAuctionSpendCr} Cr`, sub: '68 Players Acquired' },
              { label: 'Pre-Auction Retentions', value: `${AUCTION_OVERVIEW.totalRetained}`, sub: `₹${AUCTION_OVERVIEW.totalRetentionSpendCr} Cr Total` },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass-panel rounded-2xl px-4 py-4 sm:px-5"
              >
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                  {stat.label}
                </span>
                <span className="mt-1 block font-display text-3xl font-black tracking-wide text-white sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-0.5 block text-[11px] text-slate-400">{stat.sub}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PRIORITY SECTION 1: ALL 10 IPL 2027 FRANCHISES EXPLORER */}
      <section className="relative border-t border-white/8 py-20 stadium-glow">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#F5D061]">
                <Flame className="h-4 w-4" /> IPL 2027 FRANCHISE DIRECTORY
              </span>
              <h2 className="mt-2 font-display text-5xl font-black uppercase tracking-tight text-white sm:text-6xl">
                ALL 10 <span className="text-gold-gradient">IPL FRANCHISES</span>
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
                Select any franchise to inspect its complete 2027 squad, verified coaching staff,
                auction purse analytics, and championship legacy.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/compare"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#D4AF37]/50 hover:text-[#F5D061]"
              >
                <Scale className="h-4 w-4 text-[#F5D061]" />
                Compare Teams
              </Link>
              <Link
                to="/teams"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-5 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FCE588] transition-colors hover:bg-[#D4AF37] hover:text-black"
              >
                Full Teams View <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleTeams.map((team, idx) => (
              <TeamCard key={team.id} team={team} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* PRIORITY SECTION 2: HEADLINE 2027 AUCTION SIGNINGS & PLAYER DATABASE PREVIEW */}
      <section className="relative border-t border-white/8 bg-[#0A0D15] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#F5D061]">
                <Gavel className="h-4 w-4" /> GOA MINI-AUCTION · DEC 16, 2026
              </span>
              <h2 className="mt-2 font-display text-5xl font-black uppercase tracking-tight text-white sm:text-6xl">
                TOP 2027 <span className="text-gold-gradient">AUCTION SIGNINGS</span>
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Headline record-breakers from the ITC Grand Goa auction floor. Explore all{' '}
                {visiblePlayers.length} active squad players across every role and nationality in the Complete
                Player Explorer.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/auction"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:border-[#D4AF37]/50 hover:text-[#F5D061]"
              >
                Auction 2027 Center <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/players"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F5D061] to-[#D4AF37] px-5 py-3 text-xs font-black uppercase tracking-[0.16em] text-black hover:brightness-110"
              >
                Browse All {visiblePlayers.length} Players <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {topAuctionBuys.map((player) => (
              <PlayerCard key={player.id} player={player} />
            ))}
          </div>

          {/* Blockbuster Trades Strip */}
          <div className="mt-12 rounded-3xl border border-white/10 bg-[#0D111C] p-6 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-sky-400">
                  PRE-AUCTION TRADE WINDOW
                </span>
                <h3 className="mt-1 font-display text-3xl font-black uppercase text-white">
                  Blockbuster 2027 Franchise Trades
                </h3>
              </div>
              <Link
                to="/auction"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5D061] hover:underline"
              >
                View all {TRADES_2027.length} confirmed trades <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
              {TRADES_2027.slice(0, 4).map((trade) => {
                const fromT = TEAM_MAP[trade.fromTeamId];
                const toT = TEAM_MAP[trade.toTeamId];
                return (
                  <div
                    key={trade.id}
                    className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 transition-colors hover:border-sky-400/40"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                      <span className="text-slate-400">{fromT.shortName}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-sky-400" />
                      <span className="text-[#F5D061]">{toT.shortName}</span>
                    </div>
                    <p className="mt-2 font-display text-2xl font-extrabold uppercase text-white">
                      {trade.playerName}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="rounded bg-sky-500/15 px-2 py-0.5 font-semibold text-sky-300">
                        {trade.type}
                      </span>
                      <span className="font-mono-num font-bold text-[#F5D061]">
                        {trade.feeDisplay}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE MORE TOOLS: COMPARISON, STATISTICS, HISTORY */}
      <section className="relative border-t border-white/8 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Link
              to="/compare"
              className="group glass-panel rounded-3xl p-7 transition-all hover:border-[#D4AF37]/50"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F5D061]">
                <Scale className="h-6 w-6" />
              </div>
              <h3 className="font-display text-3xl font-black uppercase text-white group-hover:text-[#F5D061]">
                Head-to-Head Comparison
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Compare any two IPL 2027 franchises side-by-side across squad depth, overseas quota,
                batters, bowlers, all-rounders, and historical titles.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#F5D061]">
                Launch Comparison <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              to="/statistics"
              className="group glass-panel rounded-3xl p-7 transition-all hover:border-[#D4AF37]/50"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/40 bg-sky-500/15 text-sky-300">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="font-display text-3xl font-black uppercase text-white group-hover:text-[#F5D061]">
                Statistics &amp; Records
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Verified all-time IPL batting, bowling, and team win-rate leaderboards cleanly
                separated from IPL 2027 auction and squad analytics.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#F5D061]">
                Explore Stats <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              to="/history"
              className="group glass-panel rounded-3xl p-7 transition-all hover:border-[#D4AF37]/50"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="font-display text-3xl font-black uppercase text-white group-hover:text-[#F5D061]">
                Championship History
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Trace every IPL champion from Rajasthan Royals in 2008 to Royal Challengers
                Bengaluru&rsquo;s back-to-back titles in 2025 &amp; 2026.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#F5D061]">
                View Legacy <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
