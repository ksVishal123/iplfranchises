import React, { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, Trophy, X, ArrowRight } from 'lucide-react';
import { TEAM_MAP, getCountryFlag } from '../data/database';
import { useAdmin } from '../context/AdminContext';
import { TeamLogo } from './TeamLogo';

const NAV_ITEMS = [
  { label: 'HOME', to: '/' },
  { label: 'TEAMS', to: '/teams' },
  { label: 'PLAYERS', to: '/players' },
  { label: 'AUCTION 2027', to: '/auction' },
  { label: 'STATISTICS', to: '/statistics' },
  { label: 'HISTORY', to: '/history' },
  { label: 'ABOUT', to: '/about' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { visibleTeams, visiblePlayers } = useAdmin();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        navigate('/admin');
      }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { teams: visibleTeams.slice(0, 4), players: visiblePlayers.slice(0, 6) };
    const matchedTeams = visibleTeams.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortName.toLowerCase().includes(q) ||
        t.city.toLowerCase().includes(q) ||
        t.homeStadium.toLowerCase().includes(q)
    );
    const matchedPlayers = visiblePlayers.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        TEAM_MAP[p.teamId].shortName.toLowerCase().includes(q)
    ).slice(0, 8);
    return { teams: matchedTeams, players: matchedPlayers };
  }, [query, visibleTeams, visiblePlayers]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#07080C]/90 shadow-[0_8px_30px_rgba(0,0,0,0.65)] backdrop-blur-xl'
            : 'border-b border-white/5 bg-[#07080C]/55 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link to="/" className="group flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#D4AF37]/25 via-[#181C28] to-[#07080C] shadow-[0_0_24px_rgba(212,175,55,0.22)] transition-transform group-hover:scale-105">
              <Trophy className="h-5 w-5 text-[#F5D061]" />
            </div>
            <div className="leading-none">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-2xl font-black tracking-wider text-white">
                  IPL
                </span>
                <span className="font-display text-2xl font-black tracking-wider text-gold-gradient">
                  2027
                </span>
              </div>
              <span className="block text-[9px] font-bold uppercase tracking-[0.26em] text-slate-400">
                FRANCHISE EXPLORER
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`relative px-3.5 py-2 text-xs font-bold tracking-[0.14em] transition-colors ${
                    isActive ? 'text-[#F5D061]' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#F5D061] via-[#D4AF37] to-[#F5D061]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Controls: Search + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="group flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-300 transition-all hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 hover:text-white"
              aria-label="Search teams and players"
            >
              <Search className="h-4 w-4 text-[#F5D061]" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-white/15 bg-black/50 px-1.5 py-0.5 font-mono-num text-[10px] text-slate-400 md:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white transition-colors hover:border-[#D4AF37]/50 lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-white/10 bg-[#0A0D15]/98 backdrop-blur-2xl lg:hidden"
            >
              <div className="space-y-1 px-4 py-4">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.to === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold tracking-[0.14em] transition-colors ${
                        isActive
                          ? 'border border-[#D4AF37]/35 bg-[#D4AF37]/12 text-[#F5D061]'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {item.label}
                      <ArrowRight className="h-4 w-4 opacity-50" />
                    </Link>
                  );
                })}
                <Link
                  to="/compare"
                  className="mt-2 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-bold tracking-[0.14em] text-slate-200 hover:border-[#D4AF37]/40"
                >
                  COMPARE FRANCHISES
                  <ArrowRight className="h-4 w-4 text-[#F5D061]" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Instant Global Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center bg-black/80 px-4 pt-20 backdrop-blur-md sm:pt-28"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#0C101A] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
                <Search className="h-5 w-5 text-[#F5D061]" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search all 10 IPL 2027 franchises or 249 players (e.g. Pathirana, CSK, Kohli, Sonny Baker)..."
                  className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none sm:text-base"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:text-white"
                  aria-label="Close search"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
                {searchResults.teams.length > 0 && (
                  <div>
                    <h4 className="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      Franchises ({searchResults.teams.length})
                    </h4>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {searchResults.teams.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            setQuery('');
                            navigate(`/teams/${t.id}`);
                          }}
                          className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-2.5 text-left transition-colors hover:border-[#D4AF37]/45 hover:bg-white/[0.06]"
                        >
                          <TeamLogo teamId={t.id} size={38} />
                          <div className="min-w-0">
                            <p className="truncate font-display text-lg font-bold uppercase tracking-wide text-white">
                              {t.name}
                            </p>
                            <p className="truncate text-xs text-slate-400">{t.city}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    IPL 2027 Players ({searchResults.players.length}
                    {query ? ' matches' : ' featured'})
                  </h4>
                  {searchResults.players.length === 0 ? (
                    <p className="rounded-xl border border-white/8 bg-white/[0.02] p-4 text-center text-sm text-slate-400">
                      No IPL 2027 players found matching &ldquo;{query}&rdquo;.
                    </p>
                  ) : (
                    <div className="space-y-1.5">
                      {searchResults.players.map((p) => {
                        const team = TEAM_MAP[p.teamId];
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              setQuery('');
                              navigate(`/players/${p.id}`);
                            }}
                            className="flex w-full items-center justify-between rounded-xl border border-white/6 bg-white/[0.02] px-3 py-2.5 text-left transition-colors hover:border-[#D4AF37]/45 hover:bg-white/[0.06]"
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-base">{getCountryFlag(p.country)}</span>
                              <div>
                                <p className="text-sm font-bold text-white">{p.name}</p>
                                <p className="text-xs text-slate-400">
                                  {team.name} · {p.role} · {p.acquisitionType}
                                </p>
                              </div>
                            </div>
                            <span className="font-mono-num text-xs font-bold text-[#F5D061]">
                              {p.priceDisplay}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
