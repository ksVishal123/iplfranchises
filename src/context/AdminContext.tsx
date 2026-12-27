import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ALL_PLAYERS, TEAMS } from '../data/database';
import type { SquadBreakdown } from '../data/database';
import type { Player, Team, TeamId, TeamManagement } from '../types/ipl';

const STORAGE_KEY = 'ipl2027_admin_state_v1';

export interface TeamPlayingXI {
  xi: string[];
  impactPlayerId: string | null;
}

export interface AdminState {
  disabledTeamIds: TeamId[];
  disabledPlayerIds: string[];
  showPlayerPhotos: boolean;
  showTeamPlayers: boolean;
  showPrices: boolean;
  teamManagementOverrides: Partial<Record<TeamId, Partial<TeamManagement>>>;
  playerOverrides: Record<string, Partial<Player>>;
  customPlayers: Player[];
  playingXIs: Partial<Record<TeamId, TeamPlayingXI>>;
}

const DEFAULT_STATE: AdminState = {
  disabledTeamIds: [],
  disabledPlayerIds: [],
  showPlayerPhotos: true,
  showTeamPlayers: true,
  showPrices: true,
  teamManagementOverrides: {},
  playerOverrides: {},
  customPlayers: [],
  playingXIs: {},
};

function loadInitialState(): AdminState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AdminState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      disabledTeamIds: Array.isArray(parsed.disabledTeamIds) ? parsed.disabledTeamIds : [],
      disabledPlayerIds: Array.isArray(parsed.disabledPlayerIds) ? parsed.disabledPlayerIds : [],
      teamManagementOverrides: parsed.teamManagementOverrides ?? {},
      playerOverrides: parsed.playerOverrides ?? {},
      customPlayers: Array.isArray(parsed.customPlayers) ? parsed.customPlayers : [],
      playingXIs: parsed.playingXIs ?? {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface AdminContextValue {
  state: AdminState;
  allTeams: Team[];
  visibleTeams: Team[];
  allPlayers: Player[];
  visiblePlayers: Player[];
  isTeamEnabled: (teamId: TeamId) => boolean;
  isPlayerEnabled: (playerId: string) => boolean;
  getTeam: (teamId: string | undefined) => Team | undefined;
  getPlayer: (playerId: string | undefined) => Player | undefined;
  getVisiblePlayersForTeam: (teamId: TeamId) => Player[];
  getAllPlayersForTeam: (teamId: TeamId) => Player[];
  getTeamBreakdown: (teamId: TeamId) => SquadBreakdown;
  toggleTeam: (teamId: TeamId) => void;
  setAllTeamsEnabled: (enabled: boolean) => void;
  togglePlayer: (playerId: string) => void;
  setTeamPlayersEnabled: (teamId: TeamId, enabled: boolean) => void;
  setAllPlayersEnabled: (enabled: boolean) => void;
  setShowPlayerPhotos: (val: boolean) => void;
  setShowTeamPlayers: (val: boolean) => void;
  setShowPrices: (val: boolean) => void;
  updateTeamManagement: (teamId: TeamId, patch: Partial<TeamManagement>) => void;
  updatePlayer: (playerId: string, patch: Partial<Player>) => void;
  addPlayer: (player: Player) => void;
  deleteCustomPlayer: (playerId: string) => void;
  getTeamPlayingXI: (teamId: TeamId) => TeamPlayingXI;
  togglePlayingXIPlayer: (teamId: TeamId, playerId: string) => { ok: boolean; reason?: string };
  setImpactPlayer: (teamId: TeamId, playerId: string | null) => void;
  movePlayingXIPlayer: (teamId: TeamId, playerId: string, dir: 'up' | 'down') => void;
  autoPickPlayingXI: (teamId: TeamId) => void;
  clearPlayingXI: (teamId: TeamId) => void;
  resetAll: () => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AdminState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const disabledTeamSet = useMemo(() => new Set(state.disabledTeamIds), [state.disabledTeamIds]);
  const disabledPlayerSet = useMemo(
    () => new Set(state.disabledPlayerIds),
    [state.disabledPlayerIds]
  );

  const allTeams = useMemo<Team[]>(() => {
    return TEAMS.map((t) => {
      const ov = state.teamManagementOverrides[t.id];
      if (!ov) return t;
      return {
        ...t,
        management: {
          ...t.management,
          ...ov,
        },
      };
    });
  }, [state.teamManagementOverrides]);

  const visibleTeams = useMemo(
    () => allTeams.filter((t) => !disabledTeamSet.has(t.id)),
    [allTeams, disabledTeamSet]
  );

  const allPlayers = useMemo<Player[]>(() => {
    const mergedBase = ALL_PLAYERS.map((p) => {
      const ov = state.playerOverrides[p.id];
      return ov ? { ...p, ...ov } : p;
    });
    const mergedCustom = state.customPlayers.map((p) => {
      const ov = state.playerOverrides[p.id];
      return ov ? { ...p, ...ov } : p;
    });
    return [...mergedCustom, ...mergedBase];
  }, [state.playerOverrides, state.customPlayers]);

  const visiblePlayers = useMemo(() => {
    if (!state.showTeamPlayers) return [];
    return allPlayers.filter(
      (p) => !disabledTeamSet.has(p.teamId) && !disabledPlayerSet.has(p.id)
    );
  }, [allPlayers, disabledTeamSet, disabledPlayerSet, state.showTeamPlayers]);

  const isTeamEnabled = (teamId: TeamId) => !disabledTeamSet.has(teamId);
  const isPlayerEnabled = (playerId: string) => !disabledPlayerSet.has(playerId);

  const getTeam = (teamId: string | undefined) => {
    if (!teamId) return undefined;
    return allTeams.find((t) => t.id === teamId.toLowerCase());
  };

  const getPlayer = (playerId: string | undefined) => {
    if (!playerId) return undefined;
    return allPlayers.find((p) => p.id === playerId);
  };

  const getAllPlayersForTeam = (teamId: TeamId) => allPlayers.filter((p) => p.teamId === teamId);

  const getVisiblePlayersForTeam = (teamId: TeamId) => {
    if (!state.showTeamPlayers || disabledTeamSet.has(teamId)) return [];
    return allPlayers.filter((p) => p.teamId === teamId && !disabledPlayerSet.has(p.id));
  };

  const getTeamBreakdown = (teamId: TeamId): SquadBreakdown => {
    const squad = getVisiblePlayersForTeam(teamId);
    return {
      total: squad.length,
      indian: squad.filter((p) => !p.isOverseas).length,
      overseas: squad.filter((p) => p.isOverseas).length,
      batters: squad.filter((p) => p.role === 'Batter').length,
      bowlers: squad.filter((p) => p.role === 'Bowler').length,
      allRounders: squad.filter((p) => p.role === 'All-rounder').length,
      wicketkeepers: squad.filter((p) => p.role === 'Wicketkeeper').length,
      retained: squad.filter((p) => p.acquisitionType === 'Retained').length,
      traded: squad.filter((p) => p.acquisitionType === 'Traded').length,
      auctionBought: squad.filter((p) => p.acquisitionType === 'Auction Bought').length,
      totalRosterValueCr: Number(squad.reduce((s, p) => s + (p.priceCr ?? 0), 0).toFixed(2)),
    };
  };

  const toggleTeam = (teamId: TeamId) => {
    setState((prev) => {
      const exists = prev.disabledTeamIds.includes(teamId);
      return {
        ...prev,
        disabledTeamIds: exists
          ? prev.disabledTeamIds.filter((id) => id !== teamId)
          : [...prev.disabledTeamIds, teamId],
      };
    });
  };

  const setAllTeamsEnabled = (enabled: boolean) => {
    setState((prev) => ({
      ...prev,
      disabledTeamIds: enabled ? [] : TEAMS.map((t) => t.id),
    }));
  };

  const togglePlayer = (playerId: string) => {
    setState((prev) => {
      const exists = prev.disabledPlayerIds.includes(playerId);
      return {
        ...prev,
        disabledPlayerIds: exists
          ? prev.disabledPlayerIds.filter((id) => id !== playerId)
          : [...prev.disabledPlayerIds, playerId],
      };
    });
  };

  const setTeamPlayersEnabled = (teamId: TeamId, enabled: boolean) => {
    const teamPlayerIds = allPlayers.filter((p) => p.teamId === teamId).map((p) => p.id);
    const idSet = new Set(teamPlayerIds);
    setState((prev) => {
      const others = prev.disabledPlayerIds.filter((id) => !idSet.has(id));
      return {
        ...prev,
        disabledPlayerIds: enabled ? others : [...others, ...teamPlayerIds],
      };
    });
  };

  const setAllPlayersEnabled = (enabled: boolean) => {
    setState((prev) => ({
      ...prev,
      disabledPlayerIds: enabled ? [] : allPlayers.map((p) => p.id),
    }));
  };

  const setShowPlayerPhotos = (val: boolean) =>
    setState((prev) => ({ ...prev, showPlayerPhotos: val }));

  const setShowTeamPlayers = (val: boolean) =>
    setState((prev) => ({ ...prev, showTeamPlayers: val }));

  const setShowPrices = (val: boolean) => setState((prev) => ({ ...prev, showPrices: val }));

  const updateTeamManagement = (teamId: TeamId, patch: Partial<TeamManagement>) => {
    setState((prev) => ({
      ...prev,
      teamManagementOverrides: {
        ...prev.teamManagementOverrides,
        [teamId]: {
          ...(prev.teamManagementOverrides[teamId] ?? {}),
          ...patch,
        },
      },
    }));
  };

  const updatePlayer = (playerId: string, patch: Partial<Player>) => {
    setState((prev) => ({
      ...prev,
      playerOverrides: {
        ...prev.playerOverrides,
        [playerId]: {
          ...(prev.playerOverrides[playerId] ?? {}),
          ...patch,
        },
      },
    }));
  };

  const addPlayer = (player: Player) => {
    setState((prev) => ({
      ...prev,
      customPlayers: [player, ...prev.customPlayers],
    }));
  };

  const deleteCustomPlayer = (playerId: string) => {
    setState((prev) => ({
      ...prev,
      customPlayers: prev.customPlayers.filter((p) => p.id !== playerId),
      disabledPlayerIds: prev.disabledPlayerIds.filter((id) => id !== playerId),
    }));
  };

  const getTeamPlayingXI = (teamId: TeamId): TeamPlayingXI => {
    const saved = state.playingXIs[teamId];
    return saved ? { xi: saved.xi ?? [], impactPlayerId: saved.impactPlayerId ?? null } : { xi: [], impactPlayerId: null };
  };

  const togglePlayingXIPlayer = (teamId: TeamId, playerId: string): { ok: boolean; reason?: string } => {
    const current = getTeamPlayingXI(teamId);
    if (current.xi.includes(playerId)) {
      setState((prev) => ({
        ...prev,
        playingXIs: {
          ...prev.playingXIs,
          [teamId]: {
            ...current,
            xi: current.xi.filter((id) => id !== playerId),
          },
        },
      }));
      return { ok: true };
    }

    if (current.xi.length >= 11) {
      return { ok: false, reason: 'Playing XI already has 11 players. Remove one or set as Impact Player.' };
    }

    const squad = getVisiblePlayersForTeam(teamId);
    const target = squad.find((p) => p.id === playerId);
    if (!target) return { ok: false, reason: 'Player not found in active squad.' };

    const currentOS = current.xi.filter((id) => squad.find((p) => p.id === id)?.isOverseas).length;
    if (target.isOverseas && currentOS >= 4) {
      return { ok: false, reason: 'IPL rule: Maximum 4 Overseas players allowed in Playing XI.' };
    }

    setState((prev) => ({
      ...prev,
      playingXIs: {
        ...prev.playingXIs,
        [teamId]: {
          xi: [...current.xi, playerId],
          impactPlayerId: current.impactPlayerId === playerId ? null : current.impactPlayerId,
        },
      },
    }));
    return { ok: true };
  };

  const setImpactPlayer = (teamId: TeamId, playerId: string | null) => {
    const current = getTeamPlayingXI(teamId);
    setState((prev) => ({
      ...prev,
      playingXIs: {
        ...prev.playingXIs,
        [teamId]: {
          xi: playerId ? current.xi.filter((id) => id !== playerId) : current.xi,
          impactPlayerId: current.impactPlayerId === playerId ? null : playerId,
        },
      },
    }));
  };

  const movePlayingXIPlayer = (teamId: TeamId, playerId: string, dir: 'up' | 'down') => {
    const current = getTeamPlayingXI(teamId);
    const idx = current.xi.indexOf(playerId);
    if (idx === -1) return;
    const swapIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= current.xi.length) return;
    const next = [...current.xi];
    [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
    setState((prev) => ({
      ...prev,
      playingXIs: {
        ...prev.playingXIs,
        [teamId]: { ...current, xi: next },
      },
    }));
  };

  const autoPickPlayingXI = (teamId: TeamId) => {
    const squad = [...getVisiblePlayersForTeam(teamId)].sort((a, b) => {
      if (a.isCaptain && !b.isCaptain) return -1;
      if (!a.isCaptain && b.isCaptain) return 1;
      return (b.priceCr ?? 0) - (a.priceCr ?? 0);
    });
    const picked: Player[] = [];
    let osCount = 0;

    const tryAdd = (p: Player) => {
      if (picked.length >= 11) return false;
      if (picked.some((x) => x.id === p.id)) return false;
      if (p.isOverseas && osCount >= 4) return false;
      picked.push(p);
      if (p.isOverseas) osCount++;
      return true;
    };

    // 1. Captain first
    squad.filter((p) => p.isCaptain).forEach(tryAdd);
    // 2. At least 1 Wicketkeeper
    const wk = squad.find((p) => p.role === 'Wicketkeeper' && (!p.isOverseas || osCount < 4));
    if (wk) tryAdd(wk);
    // 3. Top 3 Batters, 2 All-rounders, 4 Bowlers
    let bat = 0;
    for (const p of squad.filter((x) => x.role === 'Batter')) {
      if (bat < 3 && tryAdd(p)) bat++;
    }
    let ar = 0;
    for (const p of squad.filter((x) => x.role === 'All-rounder')) {
      if (ar < 2 && tryAdd(p)) ar++;
    }
    let bowl = 0;
    for (const p of squad.filter((x) => x.role === 'Bowler')) {
      if (bowl < 4 && tryAdd(p)) bowl++;
    }
    // 4. Fill remaining slots up to 11 by highest contract value
    for (const p of squad) {
      if (picked.length >= 11) break;
      tryAdd(p);
    }

    // Sort batting order cleanly: Batters & WKs first, then All-rounders, then Bowlers
    const orderRank: Record<Player['role'], number> = {
      Batter: 1,
      Wicketkeeper: 2,
      'All-rounder': 3,
      Bowler: 4,
    };
    picked.sort((a, b) => orderRank[a.role] - orderRank[b.role]);

    // Pick best remaining Indian player as Impact Player
    const pickedIds = new Set(picked.map((p) => p.id));
    const impact =
      squad.find((p) => !pickedIds.has(p.id) && !p.isOverseas) ??
      squad.find((p) => !pickedIds.has(p.id)) ??
      null;

    setState((prev) => ({
      ...prev,
      playingXIs: {
        ...prev.playingXIs,
        [teamId]: {
          xi: picked.map((p) => p.id),
          impactPlayerId: impact?.id ?? null,
        },
      },
    }));
  };

  const clearPlayingXI = (teamId: TeamId) => {
    setState((prev) => ({
      ...prev,
      playingXIs: {
        ...prev.playingXIs,
        [teamId]: { xi: [], impactPlayerId: null },
      },
    }));
  };

  const resetAll = () => {
    setState(DEFAULT_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const value: AdminContextValue = {
    state,
    allTeams,
    visibleTeams,
    allPlayers,
    visiblePlayers,
    isTeamEnabled,
    isPlayerEnabled,
    getTeam,
    getPlayer,
    getVisiblePlayersForTeam,
    getAllPlayersForTeam,
    getTeamBreakdown,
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
    getTeamPlayingXI,
    togglePlayingXIPlayer,
    setImpactPlayer,
    movePlayingXIPlayer,
    autoPickPlayingXI,
    clearPlayingXI,
    resetAll,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
}
