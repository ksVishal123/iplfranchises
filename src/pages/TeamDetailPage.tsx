import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  Building2,
  CheckCircle2,
  Download,
  Info,
  MapPin,
  Scale,
  Search,
  Shield,
  Trophy,
  UserCheck,
  Users,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import type { AcquisitionType, PlayerRole } from '../types/ipl';
import { TeamLogo } from '../components/TeamLogo';
import { PlayerCard } from '../components/PlayerCard';
import { PlayingXIBuilder } from '../components/PlayingXIBuilder';
import { PosterSaveModal } from '../components/PosterSaveModal';
import { downloadFullSquadPoster, isMobileBrowser, preloadImagesParallel } from '../utils/posterExport';
import type { GeneratedPoster } from '../utils/posterExport';

export const TeamDetailPage: React.FC = () => {
  const { teamId } = useParams<{ teamId: string }>();
  const {
    state,
    visibleTeams,
    isTeamEnabled,
    getTeam,
    getVisiblePlayersForTeam,
    getTeamBreakdown,
    getTeamPlayingXI,
  } = useAdmin();
  const team = getTeam(teamId);

  const [squadView, setSquadView] = useState<'full' | 'xi'>('full');
  const [downloadingSquad, setDownloadingSquad] = useState(false);
  const [mobilePoster, setMobilePoster] = useState<GeneratedPoster | null>(null);
  const [roleFilter, setRoleFilter] = useState<'All' | PlayerRole>('All');
  const [acqFilter, setAcqFilter] = useState<'All' | AcquisitionType>('All');
  const [originFilter, setOriginFilter] = useState<'All' | 'Indian' | 'Overseas'>('All');
  const [search, setSearch] = useState('');

  const squad = useMemo(
    () => (team && isTeamEnabled(team.id) ? getVisiblePlayersForTeam(team.id) : []),
    [team, isTeamEnabled, getVisiblePlayersForTeam]
  );

  useEffect(() => {
    if (!team || squad.length === 0) return;
    const urls: (string | null | undefined)[] = [`/logos/${team.id}.png`];
    if (state.showPlayerPhotos) {
      squad.forEach((p) => urls.push(p.photoUrl));
    }
    void preloadImagesParallel(urls);
  }, [team, squad, state.showPlayerPhotos]);

  const filteredSquad = useMemo(() => {
    const q = search.trim().toLowerCase();
    return squad.filter((p) => {
      if (roleFilter !== 'All' && p.role !== roleFilter) return false;
      if (acqFilter !== 'All' && p.acquisitionType !== acqFilter) return false;
      if (originFilter === 'Indian' && p.isOverseas) return false;
      if (originFilter === 'Overseas' && !p.isOverseas) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.country.toLowerCase().includes(q) &&
        !p.roleDetail.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [squad, roleFilter, acqFilter, originFilter, search]);

  if (!team || !isTeamEnabled(team.id)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#07080C] px-4 pt-24 text-center">
        <h1 className="font-display text-5xl font-black uppercase text-white">
          Franchise Unavailable
        </h1>
        <p className="mt-2 text-slate-400">
          This IPL 2027 franchise page is currently unavailable.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            to="/teams"
            className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 text-xs font-black uppercase tracking-widest text-black"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Teams
          </Link>
        </div>
      </div>
    );
  }

  const breakdown = getTeamBreakdown(team.id);
  const xiCount = getTeamPlayingXI(team.id).xi.length;

  const closeMobilePoster = () => {
    if (mobilePoster) {
      URL.revokeObjectURL(mobilePoster.url);
      setMobilePoster(null);
    }
  };

  const handleDownloadSquad = async () => {
    if (squad.length === 0) return;
    setDownloadingSquad(true);
    try {
      const poster = await downloadFullSquadPoster({
        team,
        squad,
        showPhotos: state.showPlayerPhotos,
        showPrices: state.showPrices,
      });
      if (poster && isMobileBrowser()) {
        if (mobilePoster) URL.revokeObjectURL(mobilePoster.url);
        setMobilePoster(poster);
      }
    } finally {
      setDownloadingSquad(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07080C] pb-20 pt-20">
      {/* QUICK FRANCHISE SWITCHER STRIP */}
      <div className="border-b border-white/8 bg-[#0A0D15]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          <Link
            to="/teams"
            className="mr-2 inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-300 hover:border-[#D4AF37]/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Teams
          </Link>
          {visibleTeams.map((t) => (
            <Link
              key={t.id}
              to={`/teams/${t.id}`}
              className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider transition-all ${
                t.id === team.id
                  ? 'border-[#F5D061] bg-[#D4AF37]/20 text-[#FCE588]'
                  : 'border-white/8 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-white'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: t.colors.primary === '#1B2133' ? t.colors.secondary : t.colors.primary }}
              />
              {t.shortName}
            </Link>
          ))}
        </div>
      </div>

      {/* SECTION A: TEAM OVERVIEW HERO */}
      <section
        className="relative overflow-hidden border-b border-white/10 py-14 sm:py-16"
        style={{
          background: `radial-gradient(65% 85% at 15% 20%, ${team.colors.glow}, transparent 68%), linear-gradient(135deg, ${team.colors.gradientFrom}28 0%, #07080C 60%)`,
        }}
      >
        {/* Giant background shortName */}
        <span
          className="pointer-events-none absolute -bottom-10 right-6 font-display text-[13rem] font-black italic leading-none tracking-tighter opacity-[0.06] sm:text-[18rem]"
          style={{ color: team.colors.secondary }}
        >
          {team.shortName}
        </span>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-8"
            >
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <div className="shrink-0 drop-shadow-[0_18px_36px_rgba(0,0,0,0.75)]">
                  <TeamLogo teamId={team.id} size={116} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FCE588]">
                      IPL 2027 Franchise
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[11px] font-semibold text-slate-300">
                      Est. {team.foundedYear}
                    </span>
                    {team.history.titles > 0 && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FCE588] to-[#D4AF37] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-black">
                        <Trophy className="h-3.5 w-3.5" /> {team.history.titles}× IPL Champions
                      </span>
                    )}
                  </div>
                  <h1 className="mt-3 font-display text-5xl font-black uppercase leading-[0.92] tracking-tight text-white sm:text-6xl lg:text-7xl">
                    {team.name}
                  </h1>
                  <p className="mt-2 font-display text-xl font-bold uppercase tracking-[0.14em] text-[#F5D061]">
                    {team.tagline}
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {team.history.summary}
              </p>

              {/* Venue & City Meta Pills */}
              <div className="mt-6 flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-xs text-slate-200 backdrop-blur-md">
                  <MapPin className="h-4 w-4 text-[#F5D061]" />
                  <span>{team.city}</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-xs text-slate-200 backdrop-blur-md">
                  <Building2 className="h-4 w-4 text-[#F5D061]" />
                  <span>
                    {team.homeStadium} (Cap. {team.stadiumCapacity})
                  </span>
                </div>
                <Link
                  to={`/compare?a=${team.id}&b=${team.id === 'mi' ? 'csk' : 'mi'}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#FCE588] transition-colors hover:bg-[#D4AF37] hover:text-black"
                >
                  <Scale className="h-4 w-4" /> Compare {team.shortName}
                </Link>
              </div>
            </motion.div>

            {/* Right Quick 2027 Purse & Trophy Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-4"
            >
              <div className="glass-panel rounded-3xl p-6">
                <h2 className="font-display text-lg font-extrabold uppercase tracking-[0.18em] text-[#F5D061]">
                  2027 Snapshot
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Squad Size
                    </span>
                    <p className="mt-1 font-mono-num text-2xl font-bold text-white">
                      {breakdown.total}
                      <span className="text-xs font-normal text-slate-400"> / 25</span>
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Overseas
                    </span>
                    <p className="mt-1 font-mono-num text-2xl font-bold text-sky-300">
                      {breakdown.overseas}
                      <span className="text-xs font-normal text-slate-400"> / 8</span>
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Goa Auction Spend
                    </span>
                    <p className="mt-1 font-mono-num text-xl font-bold text-[#F5D061]">
                      ₹{team.auction2027.auctionSpendCr.toFixed(2)} Cr
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Remaining Purse
                    </span>
                    <p className="mt-1 font-mono-num text-xl font-bold text-emerald-300">
                      ₹{team.auction2027.remainingPurseCr.toFixed(2)} Cr
                    </p>
                  </div>
                </div>

                {team.history.titleYears.length > 0 && (
                  <div className="mt-4 border-t border-white/10 pt-4">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      Championship Years (Historical)
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {team.history.titleYears.map((yr) => (
                        <span
                          key={yr}
                          className="inline-flex items-center gap-1 rounded-md border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2.5 py-1 font-mono-num text-xs font-bold text-[#FCE588]"
                        >
                          <Trophy className="h-3 w-3" /> {yr}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {team.notes2027 && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <p>{team.notes2027}</p>
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* SECTION B: COMPLETE 2027 TEAM SQUAD + PLAYING XI BUILDER */}
        <section className="py-14">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#F5D061]">
                <Users className="h-4 w-4" /> VERIFIED POST-AUCTION ROSTER
              </span>
              <h2 className="mt-1 font-display text-4xl font-black uppercase text-white sm:text-5xl">
                {team.shortName} 2027 COMPLETE SQUAD{' '}
                <span className="text-gold-gradient">({breakdown.total})</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Full Squad vs Set Playing XI Switcher */}
              <div className="inline-flex rounded-xl border border-white/12 bg-[#0C101A] p-1">
                <button
                  type="button"
                  onClick={() => setSquadView('full')}
                  className={`rounded-lg px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-all ${
                    squadView === 'full'
                      ? 'bg-white/12 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Full Squad ({breakdown.total})
                </button>
                <button
                  type="button"
                  onClick={() => setSquadView('xi')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-all ${
                    squadView === 'xi'
                      ? 'bg-gradient-to-r from-[#FCE588] to-[#D4AF37] text-black shadow-md'
                      : 'text-[#F5D061] hover:bg-[#D4AF37]/15'
                  }`}
                >
                  <span>Set My 11</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono-num text-[10px] font-black ${
                      squadView === 'xi' ? 'bg-black/20 text-black' : 'bg-[#D4AF37]/20 text-[#FCE588]'
                    }`}
                  >
                    {xiCount}/11
                  </span>
                </button>
              </div>

              {state.showTeamPlayers && squad.length > 0 && (
                <button
                  type="button"
                  disabled={downloadingSquad}
                  onClick={handleDownloadSquad}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/45 bg-emerald-500/20 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-emerald-200 shadow-md transition-all hover:bg-emerald-500/30 disabled:opacity-50"
                >
                  <Download className="h-4 w-4" />
                  {downloadingSquad ? 'Saving...' : 'Download Squad'}
                </button>
              )}

              {squadView === 'full' && (
                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={`Search ${team.shortName} players...`}
                    className="w-full rounded-xl border border-white/12 bg-[#0E121D] py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-500 focus:border-[#D4AF37]/60 focus:outline-none"
                  />
                </div>
              )}
            </div>
          </div>

          {squadView === 'xi' ? (
            !state.showTeamPlayers || squad.length === 0 ? (
              <div className="glass-panel rounded-2xl p-10 text-center">
                <p className="font-display text-2xl font-bold uppercase text-white">
                  {team.shortName} Squad Currently Unavailable
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Player lineup details for {team.name} will be updated shortly.
                </p>
              </div>
            ) : (
              <PlayingXIBuilder team={team} squad={squad} />
            )
          ) : (
            <>

          {/* Squad Filters */}
          <div className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-white/8 bg-[#0C101A] p-4">
            {/* Role Filter */}
            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Batter', 'Bowler', 'All-rounder', 'Wicketkeeper'] as const).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setRoleFilter(role)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                    roleFilter === role
                      ? 'bg-[#D4AF37] text-black'
                      : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  {role === 'All' ? `All (${breakdown.total})` : `${role}s`}
                </button>
              ))}
            </div>

            <div className="hidden h-5 w-px bg-white/10 md:block" />

            {/* Acquisition Filter */}
            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Retained', 'Traded', 'Auction Bought'] as const).map((acq) => (
                <button
                  key={acq}
                  type="button"
                  onClick={() => setAcqFilter(acq)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                    acqFilter === acq
                      ? 'bg-sky-400 text-black'
                      : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  {acq}
                </button>
              ))}
            </div>

            <div className="hidden h-5 w-px bg-white/10 md:block" />

            {/* Indian / Overseas Filter */}
            <div className="flex gap-1.5">
              {(['All', 'Indian', 'Overseas'] as const).map((orig) => (
                <button
                  key={orig}
                  type="button"
                  onClick={() => setOriginFilter(orig)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                    originFilter === orig
                      ? 'bg-purple-400 text-black'
                      : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  {orig}
                </button>
              ))}
            </div>
          </div>

          {/* Squad Grid */}
          {!state.showTeamPlayers || squad.length === 0 ? (
            <div className="glass-panel rounded-2xl p-10 text-center">
              <p className="font-display text-2xl font-bold uppercase text-white">
                {team.shortName} Squad Currently Unavailable
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Squad roster details for {team.name} will be available shortly.
              </p>
            </div>
          ) : filteredSquad.length === 0 ? (
            <div className="glass-panel rounded-2xl p-10 text-center text-sm text-slate-400">
              No {team.shortName} 2027 squad players match the selected filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredSquad.map((player) => (
                <PlayerCard key={player.id} player={player} showTeamBadge={false} />
              ))}
            </div>
          )}
            </>
          )}
        </section>

        {/* SECTION C & D: MANAGEMENT + TEAM STATISTICS & HISTORY */}
        <section className="grid grid-cols-1 gap-8 border-t border-white/10 pt-14 lg:grid-cols-12">
          {/* C. TEAM MANAGEMENT */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#F5D061]">
              <UserCheck className="h-4 w-4" /> LEADERSHIP &amp; COACHING
            </span>
            <h2 className="mt-1 font-display text-3xl font-black uppercase text-white">
              2027 Team Management
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Only officially confirmed appointments are shown. Unconfirmed positions are marked
              explicitly.
            </p>

            <div className="mt-6 space-y-3">
              {[
                { label: 'Captain', value: team.management.captain, confirmed: team.management.captainConfirmed },
                { label: 'Vice-Captain', value: team.management.viceCaptain, confirmed: team.management.viceCaptain !== 'Not confirmed' },
                { label: 'Head Coach', value: team.management.headCoach, confirmed: team.management.headCoach !== 'Not confirmed' },
                { label: 'Team Mentor', value: team.management.mentor, confirmed: team.management.mentor !== 'Not confirmed' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3.5"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {item.label}
                  </span>
                  <span
                    className={`text-sm font-bold ${
                      item.confirmed ? 'text-white' : 'italic text-amber-300/80'
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Verified Support Staff */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-300">
                Confirmed Support Staff
              </h3>
              {team.management.supportStaff.length === 0 ? (
                <p className="mt-2 text-xs italic text-slate-500">
                  Full 2027 backroom support staff roster: Not confirmed
                </p>
              ) : (
                <div className="mt-3 space-y-2">
                  {team.management.supportStaff.map((staff) => (
                    <div
                      key={`${staff.role}-${staff.name}`}
                      className="flex items-center justify-between rounded-xl border border-white/6 bg-black/30 px-3.5 py-2.5 text-xs"
                    >
                      <span className="text-slate-400">{staff.role}</span>
                      <span className="font-semibold text-white">{staff.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Notable Released Players */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-rose-300">
                Notable Releases / Outgoing Trades (Pre-2027)
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {team.released2027.map((name) => (
                  <span
                    key={name}
                    className="rounded-lg border border-rose-400/20 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-200"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* D. TEAM STATISTICS & HISTORICAL RECORD */}
          <div className="space-y-6 lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#F5D061]">
                <Award className="h-4 w-4" /> HISTORICAL RECORD (2008–2026)
              </span>
              <h2 className="mt-1 font-display text-3xl font-black uppercase text-white">
                Franchise Performance &amp; Legacy
              </h2>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 p-4 text-center">
                  <span className="block font-mono-num text-3xl font-black text-[#F5D061]">
                    {team.history.titles}
                  </span>
                  <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-300">
                    IPL Titles
                  </span>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-center">
                  <span className="block font-mono-num text-3xl font-black text-white">
                    {team.history.matchesPlayed}
                  </span>
                  <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Matches
                  </span>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-center">
                  <span className="block font-mono-num text-3xl font-black text-emerald-300">
                    {team.history.wins}
                  </span>
                  <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Wins
                  </span>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-center">
                  <span className="block font-mono-num text-3xl font-black text-sky-300">
                    {team.history.winPercentage}%
                  </span>
                  <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Win Rate
                  </span>
                </div>
              </div>

              {/* 2027 Squad Composition Bars */}
              <div className="mt-7 border-t border-white/10 pt-6">
                <h3 className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-slate-300">
                  IPL 2027 Squad Composition Breakdown
                </h3>
                <div className="space-y-3">
                  {[
                    { label: 'Batters', count: breakdown.batters, color: '#F5D061' },
                    { label: 'Bowlers', count: breakdown.bowlers, color: '#38BDF8' },
                    { label: 'All-Rounders', count: breakdown.allRounders, color: '#34D399' },
                    { label: 'Wicketkeepers', count: breakdown.wicketkeepers, color: '#C084FC' },
                  ].map((row) => (
                    <div key={row.label}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-300">{row.label}</span>
                        <span className="font-mono-num font-bold text-white">
                          {row.count} ({breakdown.total ? Math.round((row.count / breakdown.total) * 100) : 0}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${breakdown.total ? (row.count / breakdown.total) * 100 : 0}%`,
                            backgroundColor: row.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Milestones */}
              <div className="mt-7 border-t border-white/10 pt-6">
                <h3 className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-slate-300">
                  <Shield className="h-4 w-4 text-[#F5D061]" /> Franchise Milestones &amp; 2027 Highlights
                </h3>
                <ul className="space-y-2.5">
                  {team.history.milestones.map((m) => (
                    <li key={m} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5D061]" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      <PosterSaveModal poster={mobilePoster} onClose={closeMobilePoster} />
    </div>
  );
};
