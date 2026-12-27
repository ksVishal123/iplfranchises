import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowRightLeft,
  BadgeCheck,
  ExternalLink,
  Gavel,
  Search,
  Sparkles,
  Wallet,
} from 'lucide-react';
import {
  AUCTION_OVERVIEW,
  TEAM_MAP,
  TRADES_2027,
  getCountryFlag,
} from '../data/database';
import { useAdmin } from '../context/AdminContext';
import type { TeamId } from '../types/ipl';
import { TeamLogo } from '../components/TeamLogo';

type AuctionTab = 'buys' | 'retained' | 'trades' | 'released' | 'purses';

export const AuctionPage: React.FC = () => {
  const { visiblePlayers, visibleTeams } = useAdmin();
  const [activeTab, setActiveTab] = useState<AuctionTab>('buys');
  const [teamFilter, setTeamFilter] = useState<'all' | TeamId>('all');
  const [search, setSearch] = useState('');

  const auctionBuys = useMemo(() => {
    const q = search.trim().toLowerCase();
    return visiblePlayers.filter((p) => {
      if (p.acquisitionType !== 'Auction Bought') return false;
      if (teamFilter !== 'all' && p.teamId !== teamFilter) return false;
      if (q && !`${p.name} ${p.country} ${TEAM_MAP[p.teamId].name} ${p.role}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    }).sort((a, b) => (b.priceCr ?? 0) - (a.priceCr ?? 0));
  }, [teamFilter, search, visiblePlayers]);

  const retainedPlayers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return visiblePlayers.filter((p) => {
      if (p.acquisitionType !== 'Retained') return false;
      if (teamFilter !== 'all' && p.teamId !== teamFilter) return false;
      if (q && !`${p.name} ${p.country} ${TEAM_MAP[p.teamId].name} ${p.role}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    }).sort((a, b) => (b.priceCr ?? 0) - (a.priceCr ?? 0));
  }, [teamFilter, search, visiblePlayers]);

  const filteredTrades = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TRADES_2027.filter((tr) => {
      if (teamFilter !== 'all' && tr.fromTeamId !== teamFilter && tr.toTeamId !== teamFilter) {
        return false;
      }
      if (q && !`${tr.playerName} ${tr.fromTeam} ${tr.toTeam}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [teamFilter, search]);

  const filteredReleasedTeams = useMemo(() => {
    const q = search.trim().toLowerCase();
    return visibleTeams.filter((t) => teamFilter === 'all' || t.id === teamFilter).map((t) => ({
      team: t,
      released: t.released2027.filter((name) => !q || name.toLowerCase().includes(q) || t.name.toLowerCase().includes(q)),
    }));
  }, [teamFilter, search, visibleTeams]);

  const topSixBuys = useMemo(
    () =>
      [...visiblePlayers]
        .filter((p) => p.acquisitionType === 'Auction Bought')
        .sort((a, b) => (b.priceCr ?? 0) - (a.priceCr ?? 0))
        .slice(0, 6),
    [visiblePlayers]
  );

  return (
    <div className="min-h-screen bg-[#07080C] pb-20 pt-20">
      {/* CINEMATIC AUCTION STAGE HERO */}
      <section className="relative overflow-hidden border-b border-white/10 py-14 sm:py-20">
        <div className="absolute inset-0">
          <img
            src="/images/auction-stage.jpg"
            alt="IPL 2027 Goa Auction Arena Stage"
            className="h-full w-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07080C]/85 via-[#07080C]/70 to-[#07080C]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-black/65 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FCE588] backdrop-blur-md">
              <Gavel className="h-3.5 w-3.5 text-[#F5D061]" />
              <span>
                {AUCTION_OVERVIEW.auctionDate} · {AUCTION_OVERVIEW.venue}
              </span>
            </div>

            <h1 className="mt-4 font-display text-5xl font-black uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
              IPL 2027 <span className="text-gold-gradient">AUCTION CENTER</span>
            </h1>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Verified post-auction command center for the 20th edition of TATA IPL. Inspect every
              Goa auction purchase, pre-auction retention, franchise trade, notable release, and
              team purse balance.
            </p>

            {/* Verification Badge */}
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/12 px-3 py-1.5 font-semibold text-emerald-300">
                <BadgeCheck className="h-4 w-4" /> Confirmed IPL 2027 Goa Auction Data
              </span>
              <a
                href={AUCTION_OVERVIEW.officialReferenceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 font-semibold text-slate-200 hover:border-[#D4AF37]/50 hover:text-[#F5D061]"
              >
                Official IPL Auction Portal <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Headline KPI Cards */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              {
                label: 'Total Auction Spend',
                value: `₹${AUCTION_OVERVIEW.totalAuctionSpendCr} Cr`,
                sub: `${AUCTION_OVERVIEW.totalPlayersSold} players bought`,
              },
              {
                label: 'Record Auction Buy',
                value: '₹28.00 Cr',
                sub: 'Matheesha Pathirana (MI)',
              },
              {
                label: 'Pre-Auction Retentions',
                value: `${AUCTION_OVERVIEW.totalRetained}`,
                sub: `₹${AUCTION_OVERVIEW.totalRetentionSpendCr} Cr committed`,
              },
              {
                label: 'Record Uncapped Buy',
                value: '₹19.75 Cr',
                sub: 'Siddharth Joon (LSG)',
              },
            ].map((kpi) => (
              <div key={kpi.label} className="glass-panel rounded-2xl p-4 sm:p-5">
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  {kpi.label}
                </span>
                <span className="mt-1 block font-mono-num text-2xl font-black text-[#F5D061] sm:text-3xl">
                  {kpi.value}
                </span>
                <span className="mt-0.5 block text-xs text-slate-300">{kpi.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        {/* HIGHEST AUCTION PURCHASES LEADERBOARD */}
        <section className="mb-12">
          <div className="mb-5 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#F5D061]" />
            <h2 className="font-display text-3xl font-black uppercase text-white">
              Highest 2027 Auction Purchases
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topSixBuys.map((p, idx) => {
              const team = TEAM_MAP[p.teamId];
              return (
                <Link
                  key={p.id}
                  to={`/players/${p.id}`}
                  className="group glass-panel flex items-center justify-between gap-4 rounded-2xl p-4 transition-all hover:border-[#D4AF37]/55"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 font-mono-num text-sm font-black text-[#FCE588]">
                      #{idx + 1}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-display text-2xl font-extrabold uppercase text-white group-hover:text-[#F5D061]">
                        {p.name}
                      </p>
                      <p className="truncate text-xs text-slate-400">
                        {getCountryFlag(p.country)} {p.country} · {team.shortName} · {p.role}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="block font-mono-num text-lg font-black text-[#F5D061]">
                      {p.priceDisplay}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Sold
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* INTERACTIVE TABS + FILTERS */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'buys', label: 'Auction Purchases' },
                { id: 'retained', label: 'Retained Players' },
                { id: 'trades', label: 'Traded Players' },
                { id: 'released', label: 'Released Players' },
                { id: 'purses', label: 'Team Spending & Purse' },
              ] as { id: AuctionTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-black shadow-lg'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab !== 'purses' && (
            <div className="flex flex-wrap gap-3">
              <div className="relative min-w-[220px] flex-1 sm:flex-initial">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search player or franchise..."
                  className="w-full rounded-xl border border-white/12 bg-[#0E121D] py-2.5 pl-9 pr-4 text-xs text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <select
                value={teamFilter}
                onChange={(e) => setTeamFilter(e.target.value as 'all' | TeamId)}
                className="rounded-xl border border-white/12 bg-[#0E121D] px-3.5 py-2.5 text-xs font-bold text-white focus:border-[#D4AF37] focus:outline-none"
                aria-label="Filter auction data by team"
              >
                <option value="all">All Active Franchises ({visibleTeams.length})</option>
                {visibleTeams.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.shortName} — {t.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* TAB CONTENT */}
        {(activeTab === 'buys' || activeTab === 'retained') && (
          <div className="glass-panel overflow-hidden rounded-3xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03] text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-400">
                    <th className="px-5 py-4">Player</th>
                    <th className="px-5 py-4">Franchise</th>
                    <th className="px-5 py-4">Role</th>
                    <th className="px-5 py-4">Nationality</th>
                    <th className="px-5 py-4 text-right">2027 Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/6">
                  {(activeTab === 'buys' ? auctionBuys : retainedPlayers).map((p) => {
                    const team = TEAM_MAP[p.teamId];
                    return (
                      <tr
                        key={p.id}
                        className="transition-colors hover:bg-white/[0.035]"
                      >
                        <td className="px-5 py-3.5">
                          <Link
                            to={`/players/${p.id}`}
                            className="font-bold text-white hover:text-[#F5D061]"
                          >
                            {p.name}
                          </Link>
                          {p.isRecordBuy && (
                            <span className="ml-2 rounded bg-[#D4AF37]/20 px-2 py-0.5 text-[10px] font-bold uppercase text-[#FCE588]">
                              Record
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3.5">
                          <Link
                            to={`/teams/${team.id}`}
                            className="inline-flex items-center gap-2 font-semibold text-slate-200 hover:text-[#F5D061]"
                          >
                            <TeamLogo teamId={team.id} size={24} />
                            <span>{team.shortName}</span>
                          </Link>
                        </td>
                        <td className="px-5 py-3.5 text-slate-300">{p.role}</td>
                        <td className="px-5 py-3.5 text-slate-300">
                          {getCountryFlag(p.country)} {p.country}
                        </td>
                        <td className="px-5 py-3.5 text-right font-mono-num font-bold text-[#F5D061]">
                          {p.priceDisplay}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'trades' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredTrades.map((tr) => (
              <div
                key={tr.id}
                className="glass-panel rounded-2xl p-5 transition-colors hover:border-sky-400/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <TeamLogo teamId={tr.fromTeamId} size={34} />
                    <ArrowRightLeft className="h-4 w-4 text-sky-400" />
                    <TeamLogo teamId={tr.toTeamId} size={34} />
                  </div>
                  <span className="font-mono-num text-lg font-black text-[#F5D061]">
                    {tr.feeDisplay}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-black uppercase text-white">
                  {tr.playerName}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                  <span>{tr.fromTeam}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-sky-400" />
                  <span className="text-[#F5D061]">{tr.toTeam}</span>
                </p>
                {tr.note && <p className="mt-2 text-xs text-slate-400">{tr.note}</p>}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'released' && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredReleasedTeams.map(({ team, released }) => (
              <div key={team.id} className="glass-panel rounded-2xl p-5">
                <div className="mb-3 flex items-center justify-between">
                  <Link to={`/teams/${team.id}`} className="flex items-center gap-3">
                    <TeamLogo teamId={team.id} size={38} />
                    <div>
                      <h3 className="font-display text-2xl font-black uppercase text-white hover:text-[#F5D061]">
                        {team.name}
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        Notable Pre-2027 Releases &amp; Outgoing Moves
                      </p>
                    </div>
                  </Link>
                </div>
                {released.length === 0 ? (
                  <p className="text-xs italic text-slate-500">No matching releases.</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {released.map((name) => (
                      <span
                        key={name}
                        className="rounded-lg border border-rose-400/20 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-200"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'purses' && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="flex items-center gap-2 font-display text-3xl font-black uppercase text-white">
                  <Wallet className="h-6 w-6 text-[#F5D061]" /> Team-Wise Spending &amp; Remaining Purse
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Verified figures from the December 16, 2026 TATA IPL 2027 Mini-Auction in Goa.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[...visibleTeams]
                .sort((a, b) => b.auction2027.auctionSpendCr - a.auction2027.auctionSpendCr)
                .map((t) => {
                  const pct = Math.min((t.auction2027.auctionSpendCr / 40) * 100, 100);
                  return (
                    <div
                      key={t.id}
                      className="rounded-2xl border border-white/8 bg-white/[0.025] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <Link to={`/teams/${t.id}`} className="flex items-center gap-3">
                          <TeamLogo teamId={t.id} size={36} />
                          <div>
                            <p className="font-display text-xl font-extrabold uppercase text-white hover:text-[#F5D061]">
                              {t.name}
                            </p>
                            <p className="text-xs text-slate-400">
                              {t.auction2027.playersBoughtCount} Players Bought · Top Buy:{' '}
                              <span className="text-slate-200">
                                {t.auction2027.topBuy} ({t.auction2027.topBuyPriceDisplay})
                              </span>
                            </p>
                          </div>
                        </Link>
                        <div className="flex gap-5 text-right">
                          <div>
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Auction Spend
                            </span>
                            <span className="font-mono-num text-base font-black text-[#F5D061]">
                              ₹{t.auction2027.auctionSpendCr.toFixed(2)} Cr
                            </span>
                          </div>
                          <div>
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Remaining Purse
                            </span>
                            <span className="font-mono-num text-base font-bold text-emerald-300">
                              ₹{t.auction2027.remainingPurseCr.toFixed(2)} Cr
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/8">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${pct}%`,
                            background: `linear-gradient(90deg, ${t.colors.gradientFrom}, #F5D061)`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
