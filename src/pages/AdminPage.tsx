import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Check,
  Download,
  Edit3,
  Eye,
  EyeOff,
  Image as ImageIcon,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  Power,
  RotateCcw,
  Search,
  Settings,
  Shield,
  Tag,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { getCountryFlag } from '../data/database';
import type { AcquisitionType, Player, PlayerRole, TeamId } from '../types/ipl';
import { TeamLogo } from '../components/TeamLogo';

type AdminTab = 'players' | 'teams' | 'controls' | 'admins';

interface AdminAccount {
  id: string;
  username: string;
  displayName: string;
  password: string;
  role: 'Super Admin' | 'Squad Manager';
  isDefault?: boolean;
  createdAt: string;
}

const DEFAULT_PASSCODE =
  (import.meta.env.VITE_ADMIN_PASSCODE as string | undefined) || 'ipl2027admin';
const ACCOUNTS_STORAGE_KEY = 'ipl2027_admin_accounts_v1';
const AUTH_SESSION_KEY = 'ipl2027_admin_session_v1';

const DEFAULT_ACCOUNTS: AdminAccount[] = [
  {
    id: 'super-admin-1',
    username: 'admin',
    displayName: 'Vishal (Super Admin)',
    password: DEFAULT_PASSCODE,
    role: 'Super Admin',
    isDefault: true,
    createdAt: '2026-12-27',
  },
];

function loadAdminAccounts(): AdminAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return DEFAULT_ACCOUNTS;
    const parsed = JSON.parse(raw) as AdminAccount[];
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_ACCOUNTS;
    return parsed;
  } catch {
    return DEFAULT_ACCOUNTS;
  }
}

function saveAdminAccounts(accounts: AdminAccount[]) {
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // ignore storage quota errors
  }
}

export const AdminPage: React.FC = () => {
  const [accounts, setAccounts] = useState<AdminAccount[]>(loadAdminAccounts);
  const [activeAdmin, setActiveAdmin] = useState<AdminAccount | null>(() => {
    try {
      const savedUser = sessionStorage.getItem(AUTH_SESSION_KEY);
      if (!savedUser) return null;
      const list = loadAdminAccounts();
      return list.find((a) => a.username.toLowerCase() === savedUser.toLowerCase()) ?? null;
    } catch {
      return null;
    }
  });

  const [usernameInput, setUsernameInput] = useState('admin');
  const [passInput, setPassInput] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState('');

  const handleUpdateAccounts = (next: AdminAccount[]) => {
    setAccounts(next);
    saveAdminAccounts(next);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const u = usernameInput.trim().toLowerCase();
    const p = passInput.trim();

    const matched = accounts.find(
      (acc) =>
        (acc.username.toLowerCase() === u || (acc.isDefault && u === 'vishal')) &&
        acc.password === p
    );

    if (matched) {
      setActiveAdmin(matched);
      setAuthError('');
      setPassInput('');
      try {
        sessionStorage.setItem(AUTH_SESSION_KEY, matched.username);
      } catch {
        // ignore
      }
    } else {
      setAuthError('Invalid Admin ID or password. Access denied.');
    }
  };

  const handleLogout = () => {
    setActiveAdmin(null);
    try {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  if (!activeAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#07080C] px-4 pt-20 stadium-glow">
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleLogin}
          className="glass-panel-gold w-full max-w-md rounded-3xl p-8 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        >
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#F5D061]">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="text-center font-display text-4xl font-black uppercase tracking-wide text-white">
            ADMIN <span className="text-gold-gradient">LOGIN</span>
          </h1>
          <p className="mt-1.5 text-center text-xs text-slate-400">
            Private IPL 2027 Control Panel · Authorized administrator only.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Admin ID / Username
              </label>
              <input
                type="text"
                autoComplete="username"
                value={usernameInput}
                onChange={(e) => {
                  setUsernameInput(e.target.value);
                  if (authError) setAuthError('');
                }}
                placeholder="admin"
                className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  autoFocus
                  autoComplete="current-password"
                  value={passInput}
                  onChange={(e) => {
                    setPassInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder="Enter admin password..."
                  className="w-full rounded-xl border border-white/15 bg-black/60 py-3 pl-4 pr-11 text-sm text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <p className="text-xs font-semibold text-rose-400">{authError}</p>
            )}
          </div>

          <button
            type="submit"
            className="mt-5 w-full rounded-xl bg-gradient-to-r from-[#FCE588] via-[#F5D061] to-[#D4AF37] py-3.5 text-xs font-black uppercase tracking-[0.2em] text-black shadow-lg hover:brightness-110"
          >
            Unlock Admin Panel
          </button>

          <div className="mt-5 text-center">
            <Link to="/" className="text-xs font-semibold text-slate-400 hover:text-white">
              ← Return to Home
            </Link>
          </div>
        </motion.form>
      </div>
    );
  }

  return (
    <AdminDashboard
      activeAdmin={activeAdmin}
      accounts={accounts}
      onUpdateAccounts={handleUpdateAccounts}
      onLogout={handleLogout}
    />
  );
};

const AdminDashboard: React.FC<{
  activeAdmin: AdminAccount;
  accounts: AdminAccount[];
  onUpdateAccounts: (next: AdminAccount[]) => void;
  onLogout: () => void;
}> = ({ activeAdmin, accounts, onUpdateAccounts, onLogout }) => {
  const {
    state,
    allTeams,
    visibleTeams,
    allPlayers,
    visiblePlayers,
    isTeamEnabled,
    isPlayerEnabled,
    getAllPlayersForTeam,
    getVisiblePlayersForTeam,
    toggleTeam,
    setAllTeamsEnabled,
    togglePlayer,
    setTeamPlayersEnabled,
    setAllPlayersEnabled,
    setShowPlayerPhotos,
    setShowTeamPlayers,
    setShowPrices,
    updateTeamManagement,
    updatePlayer,
    addPlayer,
    deleteCustomPlayer,
    resetAll,
  } = useAdmin();

  const [tab, setTab] = useState<AdminTab>('players');
  const [teamFilter, setTeamFilter] = useState<'all' | TeamId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'on' | 'off'>('all');
  const [search, setSearch] = useState('');

  // Edit player modal state
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const [creatingPlayer, setCreatingPlayer] = useState(false);

  // Edit team modal state
  const [editingTeamId, setEditingTeamId] = useState<TeamId | null>(null);

  const customPlayerIds = useMemo(
    () => new Set(state.customPlayers.map((p) => p.id)),
    [state.customPlayers]
  );

  const filteredPlayers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allPlayers.filter((p) => {
      if (teamFilter !== 'all' && p.teamId !== teamFilter) return false;
      const on = isPlayerEnabled(p.id) && isTeamEnabled(p.teamId);
      if (statusFilter === 'on' && !on) return false;
      if (statusFilter === 'off' && on) return false;
      if (
        q &&
        !`${p.name} ${p.country} ${p.role} ${p.teamId}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [allPlayers, teamFilter, statusFilter, search, state.disabledPlayerIds, state.disabledTeamIds]);

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      settings: {
        showTeamPlayers: state.showTeamPlayers,
        showPlayerPhotos: state.showPlayerPhotos,
        showPrices: state.showPrices,
      },
      disabledTeamIds: state.disabledTeamIds,
      disabledPlayerIds: state.disabledPlayerIds,
      visibleTeamsCount: visibleTeams.length,
      visiblePlayersCount: visiblePlayers.length,
      teams: allTeams,
      players: allPlayers,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ipl-2027-admin-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const editingTeam = editingTeamId ? allTeams.find((t) => t.id === editingTeamId) : null;

  return (
    <div className="min-h-screen bg-[#07080C] pb-24 pt-24 stadium-glow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FCE588]">
              <Settings className="h-3.5 w-3.5" /> Signed in: {activeAdmin.displayName} (@{activeAdmin.username})
            </span>
            <h1 className="mt-3 font-display text-5xl font-black uppercase tracking-tight text-white sm:text-6xl">
              ADMIN <span className="text-gold-gradient">PANEL</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Turn any franchise or individual player <strong className="text-white">ON / OFF</strong>{' '}
              instantly across the live site, toggle squad visibility or player photos globally, and
              edit player or team details. Changes save automatically.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setCreatingPlayer(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FCE588] to-[#D4AF37] px-4 py-2.5 text-xs font-black uppercase tracking-[0.14em] text-black shadow-lg hover:brightness-110"
            >
              <Plus className="h-4 w-4" /> Add Player
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-200 hover:border-[#D4AF37]/50 hover:text-[#F5D061]"
            >
              <Download className="h-4 w-4" /> Export JSON
            </button>
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Reset all Admin ON/OFF toggles and edits back to defaults?')) {
                  resetAll();
                }
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-400/35 bg-rose-500/12 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-rose-200 hover:bg-rose-500/25"
            >
              <RotateCcw className="h-4 w-4" /> Reset All
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-black/50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-300 hover:border-white/35 hover:text-white"
              title="Lock Admin Panel"
            >
              <LogOut className="h-4 w-4" /> Lock
            </button>
          </div>
        </motion.div>

        {/* TOP MASTER QUICK SWITCHES BAR */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Master Team Players Switch */}
          <div className="glass-panel flex items-center justify-between gap-4 rounded-2xl p-4">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#F5D061]">
                <Users className="h-3.5 w-3.5" /> Team Players
              </div>
              <p className="mt-1 font-mono-num text-xl font-black text-white">
                {state.showTeamPlayers ? `${visiblePlayers.length} / ${allPlayers.length}` : 'ALL OFF'}
              </p>
              <p className="text-[11px] text-slate-400">Master players visibility</p>
            </div>
            <ToggleSwitch
              checked={state.showTeamPlayers}
              onChange={() => setShowTeamPlayers(!state.showTeamPlayers)}
              label="Toggle all team players"
            />
          </div>

          {/* Active Franchises Switch */}
          <div className="glass-panel flex items-center justify-between gap-4 rounded-2xl p-4">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-sky-300">
                <Shield className="h-3.5 w-3.5" /> Active Teams
              </div>
              <p className="mt-1 font-mono-num text-xl font-black text-white">
                {visibleTeams.length} / {allTeams.length}
              </p>
              <p className="text-[11px] text-slate-400">Visible franchises on site</p>
            </div>
            <ToggleSwitch
              checked={visibleTeams.length > 0}
              onChange={() => setAllTeamsEnabled(visibleTeams.length === 0)}
              label="Toggle all teams"
            />
          </div>

          {/* Player Photos Switch */}
          <div className="glass-panel flex items-center justify-between gap-4 rounded-2xl p-4">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                <ImageIcon className="h-3.5 w-3.5" /> Player Photos
              </div>
              <p className="mt-1 font-display text-2xl font-black uppercase text-white">
                {state.showPlayerPhotos ? 'ON' : 'OFF'}
              </p>
              <p className="text-[11px] text-slate-400">Show / hide cutouts globally</p>
            </div>
            <ToggleSwitch
              checked={state.showPlayerPhotos}
              onChange={() => setShowPlayerPhotos(!state.showPlayerPhotos)}
              label="Toggle player photos"
            />
          </div>

          {/* Auction Prices Switch */}
          <div className="glass-panel flex items-center justify-between gap-4 rounded-2xl p-4">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-purple-300">
                <Tag className="h-3.5 w-3.5" /> Contract Prices
              </div>
              <p className="mt-1 font-display text-2xl font-black uppercase text-white">
                {state.showPrices ? 'ON' : 'OFF'}
              </p>
              <p className="text-[11px] text-slate-400">Show / hide ₹ prices on cards</p>
            </div>
            <ToggleSwitch
              checked={state.showPrices}
              onChange={() => setShowPrices(!state.showPrices)}
              label="Toggle contract prices"
            />
          </div>
        </div>

        {/* NAVIGATION TABS */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'players', label: `Team Players ON / OFF (${visiblePlayers.length}/${allPlayers.length})` },
                { id: 'teams', label: `Franchises ON / OFF (${visibleTeams.length}/${allTeams.length})` },
                { id: 'controls', label: 'Bulk Controls' },
                { id: 'admins', label: `Admin Accounts (${accounts.length})` },
              ] as { id: AdminTab; label: string }[]
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-xl px-4 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] transition-all ${
                  tab === t.id
                    ? 'bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-black shadow-lg'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <Link
            to="/teams"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FCE588] hover:bg-[#D4AF37] hover:text-black"
          >
            <Eye className="h-3.5 w-3.5" /> Preview Live Site
          </Link>
        </div>

        {/* TAB 1: TEAM PLAYERS ON / OFF TABLE */}
        {tab === 'players' && (
          <div className="space-y-5">
            {/* Team Quick Bulk Strip */}
            <div className="glass-panel rounded-2xl p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                  One-Click Team Squad ON / OFF
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowTeamPlayers(true);
                      setAllPlayersEnabled(true);
                    }}
                    className="rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300 hover:bg-emerald-500/25"
                  >
                    Turn All 249 Players ON
                  </button>
                  <button
                    type="button"
                    onClick={() => setAllPlayersEnabled(false)}
                    className="rounded-lg border border-rose-400/35 bg-rose-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-rose-200 hover:bg-rose-500/25"
                  >
                    Turn All 249 Players OFF
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {allTeams.map((team) => {
                  const total = getAllPlayersForTeam(team.id).length;
                  const onCount = getVisiblePlayersForTeam(team.id).length;
                  const allOn = onCount > 0 && state.showTeamPlayers;
                  return (
                    <div
                      key={team.id}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 transition-colors ${
                        allOn
                          ? 'border-white/12 bg-white/[0.03]'
                          : 'border-rose-500/25 bg-rose-500/[0.06]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setTeamFilter(teamFilter === team.id ? 'all' : team.id)}
                        className="flex min-w-0 items-center gap-2 text-left"
                      >
                        <TeamLogo teamId={team.id} size={26} />
                        <div className="min-w-0">
                          <span className="block font-display text-sm font-black uppercase text-white">
                            {team.shortName}
                          </span>
                          <span className="block font-mono-num text-[10px] text-slate-400">
                            {onCount}/{total} ON
                          </span>
                        </div>
                      </button>
                      <ToggleSwitch
                        size="sm"
                        checked={allOn}
                        onChange={() => {
                          if (!state.showTeamPlayers) setShowTeamPlayers(true);
                          setTeamPlayersEnabled(team.id, !allOn);
                        }}
                        label={`Toggle all ${team.shortName} players`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Search & Filter Row */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F5D061]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search player name, country, role, or team..."
                  className="w-full rounded-xl border border-white/12 bg-[#0E121D] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={teamFilter}
                  onChange={(e) => setTeamFilter(e.target.value as 'all' | TeamId)}
                  className="rounded-xl border border-white/12 bg-[#0E121D] px-3.5 py-2.5 text-xs font-bold text-white focus:border-[#D4AF37] focus:outline-none"
                  aria-label="Filter players by team"
                >
                  <option value="all">All 10 Franchises</option>
                  {allTeams.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.shortName} — {t.name}
                    </option>
                  ))}
                </select>

                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'on', label: 'ON Only' },
                    { id: 'off', label: 'OFF Only' },
                  ] as const
                ).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStatusFilter(st.id)}
                    className={`rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider ${
                      statusFilter === st.id
                        ? 'bg-[#D4AF37] text-black'
                        : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:text-white'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Players Control Table */}
            <div className="glass-panel overflow-hidden rounded-3xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.03] text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5">Player</th>
                      <th className="px-4 py-3.5">Team</th>
                      <th className="px-4 py-3.5">Role</th>
                      <th className="px-4 py-3.5">Acquisition</th>
                      <th className="px-4 py-3.5 text-right">Price</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/6">
                    {filteredPlayers.map((p) => {
                      const team = allTeams.find((t) => t.id === p.teamId)!;
                      const playerOn = isPlayerEnabled(p.id);
                      const effectiveOn = playerOn && isTeamEnabled(p.teamId) && state.showTeamPlayers;
                      return (
                        <tr
                          key={p.id}
                          className={`transition-colors ${
                            effectiveOn ? 'hover:bg-white/[0.03]' : 'bg-rose-950/15 opacity-65'
                          }`}
                        >
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-2.5">
                              <ToggleSwitch
                                size="sm"
                                checked={playerOn}
                                onChange={() => togglePlayer(p.id)}
                                label={`Toggle ${p.name}`}
                              />
                              <span
                                className={`text-[10px] font-extrabold uppercase tracking-wider ${
                                  effectiveOn ? 'text-emerald-300' : 'text-rose-300'
                                }`}
                              >
                                {effectiveOn ? 'ON' : 'OFF'}
                              </span>
                            </div>
                          </td>
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-3">
                              {p.photoUrl ? (
                                <img
                                  src={p.photoUrl}
                                  alt={p.name}
                                  className="h-9 w-9 rounded-lg border border-white/10 bg-black/50 object-contain object-bottom"
                                />
                              ) : (
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 font-display text-xs font-bold text-slate-300">
                                  {p.name.slice(0, 2).toUpperCase()}
                                </div>
                              )}
                              <div>
                                <p className="font-bold text-white">{p.name}</p>
                                <p className="text-[11px] text-slate-400">
                                  {getCountryFlag(p.country)} {p.country}
                                  {p.isCaptain ? ' · Captain' : ''}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold uppercase text-slate-200">
                              <TeamLogo teamId={team.id} size={22} />
                              {team.shortName}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-300">{p.role}</td>
                          <td className="px-4 py-3 text-xs text-slate-300">{p.acquisitionType}</td>
                          <td className="px-4 py-3 text-right font-mono-num text-xs font-bold text-[#F5D061]">
                            {p.priceDisplay}
                          </td>
                          <td className="px-5 py-3 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setEditingPlayer(p)}
                                className="rounded-lg border border-white/12 bg-white/[0.04] p-1.5 text-slate-300 hover:border-[#D4AF37]/50 hover:text-[#F5D061]"
                                title="Edit player"
                              >
                                <Edit3 className="h-3.5 w-3.5" />
                              </button>
                              {customPlayerIds.has(p.id) && (
                                <button
                                  type="button"
                                  onClick={() => deleteCustomPlayer(p.id)}
                                  className="rounded-lg border border-rose-400/30 bg-rose-500/15 p-1.5 text-rose-300 hover:bg-rose-500/30"
                                  title="Delete custom player"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {filteredPlayers.length === 0 && (
                <div className="p-10 text-center text-sm text-slate-400">
                  No players match your filter.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: FRANCHISES ON / OFF */}
        {tab === 'teams' && (
          <div className="space-y-4">
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setAllTeamsEnabled(true)}
                className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-300 hover:bg-emerald-500/25"
              >
                Enable All 10 Franchises
              </button>
              <button
                type="button"
                onClick={() => setAllTeamsEnabled(false)}
                className="rounded-xl border border-rose-400/35 bg-rose-500/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-rose-200 hover:bg-rose-500/25"
              >
                Disable All 10 Franchises
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {allTeams.map((team) => {
                const enabled = isTeamEnabled(team.id);
                const visibleCount = getVisiblePlayersForTeam(team.id).length;
                const totalCount = getAllPlayersForTeam(team.id).length;
                return (
                  <div
                    key={team.id}
                    className={`glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 transition-all ${
                      enabled ? 'border-white/12' : 'border-rose-500/35 opacity-65'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <TeamLogo teamId={team.id} size={56} />
                        <div>
                          <h3 className="font-display text-2xl font-black uppercase text-white">
                            {team.name}
                          </h3>
                          <p className="text-xs text-slate-400">
                            Captain:{' '}
                            <span className="font-semibold text-slate-200">
                              {team.management.captain}
                            </span>{' '}
                            · Coach:{' '}
                            <span className="font-semibold text-slate-200">
                              {team.management.headCoach}
                            </span>
                          </p>
                          <p className="mt-1 font-mono-num text-xs text-[#F5D061]">
                            Active Players: {visibleCount} / {totalCount}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <ToggleSwitch
                          checked={enabled}
                          onChange={() => toggleTeam(team.id)}
                          label={`Toggle ${team.name}`}
                        />
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider ${
                            enabled ? 'text-emerald-300' : 'text-rose-300'
                          }`}
                        >
                          {enabled ? 'TEAM ON' : 'TEAM OFF'}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3.5">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setTeamPlayersEnabled(team.id, true)}
                          className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold uppercase text-emerald-300 hover:bg-emerald-500/20"
                        >
                          All Players ON
                        </button>
                        <button
                          type="button"
                          onClick={() => setTeamPlayersEnabled(team.id, false)}
                          className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-2.5 py-1 text-[11px] font-bold uppercase text-rose-200 hover:bg-rose-500/20"
                        >
                          All Players OFF
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setEditingTeamId(team.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-200 hover:border-[#D4AF37]/50 hover:text-[#F5D061]"
                      >
                        <Edit3 className="h-3 w-3" /> Edit Staff
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: BULK CONTROLS */}
        {tab === 'controls' && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="glass-panel rounded-3xl p-6 space-y-5">
              <h2 className="flex items-center gap-2 font-display text-3xl font-black uppercase text-white">
                <Power className="h-6 w-6 text-[#F5D061]" /> Global Visibility Toggles
              </h2>

              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div>
                    <p className="font-bold text-white">Show Team Players Everywhere</p>
                    <p className="text-xs text-slate-400">
                      Turn OFF to hide player rosters on Team pages, Players Explorer &amp; Search.
                    </p>
                  </div>
                  <ToggleSwitch
                    checked={state.showTeamPlayers}
                    onChange={() => setShowTeamPlayers(!state.showTeamPlayers)}
                    label="Show team players"
                  />
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div>
                    <p className="font-bold text-white">Show Player Photographs</p>
                    <p className="text-xs text-slate-400">
                      Turn OFF to switch every player card cleanly to monogram badges.
                    </p>
                  </div>
                  <ToggleSwitch
                    checked={state.showPlayerPhotos}
                    onChange={() => setShowPlayerPhotos(!state.showPlayerPhotos)}
                    label="Show player photos"
                  />
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div>
                    <p className="font-bold text-white">Show 2027 Contract Prices</p>
                    <p className="text-xs text-slate-400">
                      Turn OFF to mask auction / retention prices on player cards.
                    </p>
                  </div>
                  <ToggleSwitch
                    checked={state.showPrices}
                    onChange={() => setShowPrices(!state.showPrices)}
                    label="Show prices"
                  />
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 space-y-4">
              <h2 className="flex items-center gap-2 font-display text-3xl font-black uppercase text-white">
                <EyeOff className="h-6 w-6 text-rose-400" /> Quick Bulk Actions
              </h2>
              <p className="text-xs text-slate-400">
                Instantly toggle every franchise or every player in one click, or restore factory
                defaults.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowTeamPlayers(true);
                    setAllPlayersEnabled(true);
                  }}
                  className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-emerald-300 hover:bg-emerald-500/25"
                >
                  All Players ON
                </button>
                <button
                  type="button"
                  onClick={() => setAllPlayersEnabled(false)}
                  className="rounded-xl border border-rose-400/35 bg-rose-500/15 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-rose-200 hover:bg-rose-500/25"
                >
                  All Players OFF
                </button>
                <button
                  type="button"
                  onClick={() => setAllTeamsEnabled(true)}
                  className="rounded-xl border border-sky-400/35 bg-sky-500/15 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-sky-200 hover:bg-sky-500/25"
                >
                  All 10 Teams ON
                </button>
                <button
                  type="button"
                  onClick={() => setAllTeamsEnabled(false)}
                  className="rounded-xl border border-amber-400/35 bg-amber-500/15 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-amber-200 hover:bg-amber-500/25"
                >
                  All 10 Teams OFF
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ADMIN ACCOUNTS & PASSWORD MANAGEMENT */}
        {tab === 'admins' && (
          <AdminAccountsPanel
            activeAdmin={activeAdmin}
            accounts={accounts}
            onUpdateAccounts={onUpdateAccounts}
          />
        )}
      </div>

      {/* EDIT / ADD PLAYER MODAL */}
      {(editingPlayer || creatingPlayer) && (
        <PlayerEditorModal
          player={editingPlayer}
          teams={allTeams}
          onClose={() => {
            setEditingPlayer(null);
            setCreatingPlayer(false);
          }}
          onSave={(saved) => {
            if (editingPlayer) {
              updatePlayer(editingPlayer.id, saved);
            } else {
              addPlayer(saved);
            }
            setEditingPlayer(null);
            setCreatingPlayer(false);
          }}
        />
      )}

      {/* EDIT TEAM MANAGEMENT MODAL */}
      {editingTeam && (
        <TeamStaffModal
          teamName={editingTeam.name}
          captain={editingTeam.management.captain}
          viceCaptain={editingTeam.management.viceCaptain}
          headCoach={editingTeam.management.headCoach}
          mentor={editingTeam.management.mentor}
          onClose={() => setEditingTeamId(null)}
          onSave={(patch) => {
            updateTeamManagement(editingTeam.id, {
              ...patch,
              captainConfirmed: patch.captain !== 'Not confirmed' && patch.captain.trim() !== '',
            });
            setEditingTeamId(null);
          }}
        />
      )}
    </div>
  );
};

/* ---------- REUSABLE TOGGLE SWITCH ---------- */
const ToggleSwitch: React.FC<{
  checked: boolean;
  onChange: () => void;
  label: string;
  size?: 'sm' | 'md';
}> = ({ checked, onChange, label, size = 'md' }) => {
  const track = size === 'sm' ? 'h-5 w-9' : 'h-7 w-12';
  const knob = size === 'sm' ? 'h-3.5 w-3.5' : 'h-5 w-5';
  const shift = size === 'sm' ? (checked ? 'translate-x-4' : 'translate-x-1') : checked ? 'translate-x-6' : 'translate-x-1';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-colors ${track} ${
        checked
          ? 'border-emerald-400/60 bg-emerald-500/80'
          : 'border-white/15 bg-white/10'
      }`}
    >
      <span
        className={`inline-block transform rounded-full bg-white shadow transition-transform ${knob} ${shift}`}
      />
    </button>
  );
};

/* ---------- EDIT / ADD PLAYER MODAL ---------- */
const PlayerEditorModal: React.FC<{
  player: Player | null;
  teams: { id: TeamId; name: string; shortName: string }[];
  onClose: () => void;
  onSave: (p: Player) => void;
}> = ({ player, teams, onClose, onSave }) => {
  const [name, setName] = useState(player?.name ?? '');
  const [teamId, setTeamId] = useState<TeamId>(player?.teamId ?? 'csk');
  const [country, setCountry] = useState(player?.country ?? 'India');
  const [role, setRole] = useState<PlayerRole>(player?.role ?? 'Batter');
  const [roleDetail, setRoleDetail] = useState(player?.roleDetail ?? 'Batter');
  const [acquisitionType, setAcquisitionType] = useState<AcquisitionType>(
    player?.acquisitionType ?? 'Auction Bought'
  );
  const [priceDisplay, setPriceDisplay] = useState(player?.priceDisplay ?? '₹30 Lakh');
  const [photoUrl, setPhotoUrl] = useState(player?.photoUrl ?? '');
  const [isCaptain, setIsCaptain] = useState(Boolean(player?.isCaptain));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const slug =
      player?.id ??
      `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`;
    const parsedPrice = parseFloat(priceDisplay.replace(/[^0-9.]/g, ''));
    const priceCr = Number.isFinite(parsedPrice)
      ? priceDisplay.toLowerCase().includes('lakh')
        ? Number((parsedPrice / 100).toFixed(2))
        : parsedPrice
      : null;

    onSave({
      id: slug,
      name: name.trim(),
      teamId,
      country: country.trim() || 'India',
      isOverseas: country.trim().toLowerCase() !== 'india',
      role,
      roleDetail: roleDetail.trim() || role,
      battingStyle: player?.battingStyle ?? 'Not confirmed',
      bowlingStyle: player?.bowlingStyle ?? 'Not confirmed',
      acquisitionType,
      tradedFrom: player?.tradedFrom,
      priceCr,
      priceDisplay: priceDisplay.trim() || 'Not confirmed',
      isCaptain,
      isRecordBuy: player?.isRecordBuy,
      photoUrl: photoUrl.trim() || null,
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4 backdrop-blur-md"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl border border-[#D4AF37]/40 bg-[#0C101A] p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-display text-3xl font-black uppercase text-white">
            {player ? `Edit ${player.name}` : 'Add IPL 2027 Player'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Full Name
            </span>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
            />
          </label>

          <label>
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Franchise
            </span>
            <select
              value={teamId}
              onChange={(e) => setTeamId(e.target.value as TeamId)}
              className="w-full rounded-xl border border-white/15 bg-[#0A0E17] px-3 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
            >
              {teams.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.shortName} — {t.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Country
            </span>
            <input
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
            />
          </label>

          <label>
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Role
            </span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as PlayerRole)}
              className="w-full rounded-xl border border-white/15 bg-[#0A0E17] px-3 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
            >
              <option value="Batter">Batter</option>
              <option value="Bowler">Bowler</option>
              <option value="All-rounder">All-rounder</option>
              <option value="Wicketkeeper">Wicketkeeper</option>
            </select>
          </label>

          <label>
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Acquisition
            </span>
            <select
              value={acquisitionType}
              onChange={(e) => setAcquisitionType(e.target.value as AcquisitionType)}
              className="w-full rounded-xl border border-white/15 bg-[#0A0E17] px-3 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
            >
              <option value="Retained">Retained</option>
              <option value="Auction Bought">Auction Bought</option>
              <option value="Traded">Traded</option>
            </select>
          </label>

          <label>
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Role Detail
            </span>
            <input
              value={roleDetail}
              onChange={(e) => setRoleDetail(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
            />
          </label>

          <label>
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Contract Price
            </span>
            <input
              value={priceDisplay}
              onChange={(e) => setPriceDisplay(e.target.value)}
              placeholder="e.g. ₹14.00 Cr"
              className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
            />
          </label>

          <label className="sm:col-span-2">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Photo URL (leave blank for monogram)
            </span>
            <input
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="/players/csk/ruturaj-gaikwad.png or https://..."
              className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
            />
          </label>

          <label className="flex items-center gap-2.5 sm:col-span-2">
            <input
              type="checkbox"
              checked={isCaptain}
              onChange={(e) => setIsCaptain(e.target.checked)}
              className="h-4 w-4 accent-[#D4AF37]"
            />
            <span className="text-xs font-semibold text-slate-200">Mark as Confirmed Captain</span>
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/15 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FCE588] to-[#D4AF37] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-black"
          >
            <Check className="h-4 w-4" /> Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

/* ---------- EDIT TEAM STAFF MODAL ---------- */
const TeamStaffModal: React.FC<{
  teamName: string;
  captain: string;
  viceCaptain: string;
  headCoach: string;
  mentor: string;
  onClose: () => void;
  onSave: (patch: {
    captain: string;
    viceCaptain: string;
    headCoach: string;
    mentor: string;
  }) => void;
}> = ({ teamName, captain: c0, viceCaptain: vc0, headCoach: hc0, mentor: m0, onClose, onSave }) => {
  const [captain, setCaptain] = useState(c0);
  const [viceCaptain, setViceCaptain] = useState(vc0);
  const [headCoach, setHeadCoach] = useState(hc0);
  const [mentor, setMentor] = useState(m0);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4 backdrop-blur-md"
      onClick={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ captain, viceCaptain, headCoach, mentor });
        }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl border border-[#D4AF37]/40 bg-[#0C101A] p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-display text-2xl font-black uppercase text-white">
            Edit {teamName} Staff
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3.5">
          {[
            { label: 'Captain', value: captain, set: setCaptain },
            { label: 'Vice-Captain', value: viceCaptain, set: setViceCaptain },
            { label: 'Head Coach', value: headCoach, set: setHeadCoach },
            { label: 'Team Mentor', value: mentor, set: setMentor },
          ].map((field) => (
            <label key={field.label} className="block">
              <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {field.label}
              </span>
              <input
                value={field.value}
                onChange={(e) => field.set(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
              />
            </label>
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/15 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-300"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FCE588] to-[#D4AF37] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-black"
          >
            <Check className="h-4 w-4" /> Save Staff
          </button>
        </div>
      </form>
    </div>
  );
};

/* ---------- ADMIN ACCOUNTS & CREDENTIALS MANAGER ---------- */
const AdminAccountsPanel: React.FC<{
  activeAdmin: AdminAccount;
  accounts: AdminAccount[];
  onUpdateAccounts: (next: AdminAccount[]) => void;
}> = ({ activeAdmin, accounts, onUpdateAccounts }) => {
  const [newUsername, setNewUsername] = useState('');
  const [newDisplayName, setNewDisplayName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState<'Super Admin' | 'Squad Manager'>('Squad Manager');
  const [formMsg, setFormMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [editingPassId, setEditingPassId] = useState<string | null>(null);
  const [updatedPass, setUpdatedPass] = useState('');

  const handleCreateAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    const uname = newUsername.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
    if (uname.length < 3) {
      setFormMsg({ type: 'err', text: 'Admin ID must be at least 3 characters (letters/numbers).' });
      return;
    }
    if (newPassword.trim().length < 4) {
      setFormMsg({ type: 'err', text: 'Password must be at least 4 characters.' });
      return;
    }
    if (accounts.some((a) => a.username.toLowerCase() === uname)) {
      setFormMsg({ type: 'err', text: `Admin ID "@${uname}" already exists.` });
      return;
    }

    const created: AdminAccount = {
      id: `admin-${Date.now().toString(36)}`,
      username: uname,
      displayName: newDisplayName.trim() || uname.toUpperCase(),
      password: newPassword.trim(),
      role: newRole,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    onUpdateAccounts([...accounts, created]);
    setNewUsername('');
    setNewDisplayName('');
    setNewPassword('');
    setFormMsg({ type: 'ok', text: `Admin "@${created.username}" created successfully.` });
  };

  const handleSavePassword = (id: string) => {
    if (updatedPass.trim().length < 4) return;
    onUpdateAccounts(
      accounts.map((a) => (a.id === id ? { ...a, password: updatedPass.trim() } : a))
    );
    setEditingPassId(null);
    setUpdatedPass('');
  };

  const handleDeleteAdmin = (acc: AdminAccount) => {
    if (acc.isDefault || accounts.length <= 1) return;
    if (window.confirm(`Remove admin account "@${acc.username}"?`)) {
      onUpdateAccounts(accounts.filter((a) => a.id !== acc.id));
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* CREATE NEW ADMIN FORM */}
      <form onSubmit={handleCreateAdmin} className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F5D061]">
            <UserPlus className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-black uppercase text-white">
              Create New Admin
            </h2>
            <p className="text-xs text-slate-400">
              Add an extra Admin ID &amp; password for private `/admin` access.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <label>
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Admin ID (Username)
            </span>
            <input
              required
              value={newUsername}
              onChange={(e) => {
                setNewUsername(e.target.value);
                setFormMsg(null);
              }}
              placeholder="e.g. vishal_admin"
              className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none"
            />
          </label>

          <label>
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Display Name
            </span>
            <input
              value={newDisplayName}
              onChange={(e) => setNewDisplayName(e.target.value)}
              placeholder="e.g. Vishal"
              className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none"
            />
          </label>

          <label>
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Password
            </span>
            <input
              required
              type="text"
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                setFormMsg(null);
              }}
              placeholder="Min 4 characters"
              className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none"
            />
          </label>

          <label>
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Role
            </span>
            <select
              value={newRole}
              onChange={(e) => setNewRole(e.target.value as 'Super Admin' | 'Squad Manager')}
              className="w-full rounded-xl border border-white/15 bg-[#0A0E17] px-3 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
            >
              <option value="Super Admin">Super Admin</option>
              <option value="Squad Manager">Squad Manager</option>
            </select>
          </label>
        </div>

        {formMsg && (
          <p
            className={`text-xs font-semibold ${
              formMsg.type === 'ok' ? 'text-emerald-300' : 'text-rose-400'
            }`}
          >
            {formMsg.text}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FCE588] to-[#D4AF37] py-3 text-xs font-black uppercase tracking-[0.16em] text-black shadow-lg hover:brightness-110"
        >
          <UserPlus className="h-4 w-4" /> Create Admin Account
        </button>
      </form>

      {/* ACTIVE ADMIN LIST */}
      <div className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
            <UserCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-black uppercase text-white">
              Authorized Admins ({accounts.length})
            </h2>
            <p className="text-xs text-slate-400">
              Private panel URL: <code className="text-[#F5D061]">/admin</code> · Shortcut:{' '}
              <code className="text-[#F5D061]">Ctrl + Shift + A</code>
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {accounts.map((acc) => {
            const isCurrent = acc.id === activeAdmin.id;
            const isEditingPass = editingPassId === acc.id;
            return (
              <div
                key={acc.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-white">{acc.displayName}</p>
                      <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#FCE588]">
                        {acc.role}
                      </span>
                      {isCurrent && (
                        <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-mono-num text-xs text-slate-400">
                      ID: <span className="text-slate-200">{acc.username}</span>
                      {acc.isDefault ? ' (or vishal)' : ''} · Created {acc.createdAt}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPassId(isEditingPass ? null : acc.id);
                        setUpdatedPass('');
                      }}
                      className="rounded-lg border border-white/12 bg-white/[0.04] p-1.5 text-slate-300 hover:border-[#D4AF37]/50 hover:text-[#F5D061]"
                      title="Change password"
                    >
                      <KeyRound className="h-3.5 w-3.5" />
                    </button>
                    {!acc.isDefault && (
                      <button
                        type="button"
                        onClick={() => handleDeleteAdmin(acc)}
                        className="rounded-lg border border-rose-400/30 bg-rose-500/15 p-1.5 text-rose-300 hover:bg-rose-500/30"
                        title="Remove admin"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {isEditingPass && (
                  <div className="mt-3 flex gap-2 border-t border-white/10 pt-3">
                    <input
                      type="text"
                      value={updatedPass}
                      onChange={(e) => setUpdatedPass(e.target.value)}
                      placeholder="New password (min 4 chars)..."
                      className="flex-1 rounded-lg border border-white/15 bg-black/60 px-3 py-1.5 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleSavePassword(acc.id)}
                      className="rounded-lg bg-[#D4AF37] px-3 py-1.5 text-xs font-black uppercase text-black"
                    >
                      Save
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
