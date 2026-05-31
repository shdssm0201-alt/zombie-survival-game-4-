import { GameStatistics } from '@/types/game';

const STORAGE_KEY = 'out-of-them-statistics';

// 초기 통계 데이터
function getInitialStatistics(): GameStatistics {
  const sacrificeCount: { [key: number]: number } = {};
  const survivalCount: { [key: number]: number } = {};
  
  for (let i = 1; i <= 12; i++) {
    sacrificeCount[i] = 0;
    survivalCount[i] = 0;
  }
  
  return {
    totalGames: 0,
    sacrificeCount,
    survivalCount,
    lastPlayed: '',
  };
}

// 통계 로드
export function loadStatistics(): GameStatistics {
  if (typeof window === 'undefined') {
    return getInitialStatistics();
  }
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load statistics:', e);
  }
  
  return getInitialStatistics();
}

// 통계 저장
export function saveStatistics(statistics: GameStatistics): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(statistics));
  } catch (e) {
    console.error('Failed to save statistics:', e);
  }
}

// 게임 결과 기록
export function recordGameResult(
  sacrificedIds: number[],
  survivedIds: number[]
): GameStatistics {
  const stats = loadStatistics();
  
  stats.totalGames += 1;
  stats.lastPlayed = new Date().toISOString();
  
  for (const id of sacrificedIds) {
    stats.sacrificeCount[id] = (stats.sacrificeCount[id] || 0) + 1;
  }
  
  for (const id of survivedIds) {
    stats.survivalCount[id] = (stats.survivalCount[id] || 0) + 1;
  }
  
  saveStatistics(stats);
  return stats;
}

// 통계 초기화
export function resetStatistics(): void {
  saveStatistics(getInitialStatistics());
}

// 희생률 계산
export function getSacrificeRate(characterId: number): number {
  const stats = loadStatistics();
  const total = stats.totalGames;
  
  if (total === 0) return 0;
  
  return Math.round((stats.sacrificeCount[characterId] / total) * 100);
}

// 생존률 계산
export function getSurvivalRate(characterId: number): number {
  const stats = loadStatistics();
  const total = stats.totalGames;
  
  if (total === 0) return 0;
  
  return Math.round((stats.survivalCount[characterId] / total) * 100);
}
