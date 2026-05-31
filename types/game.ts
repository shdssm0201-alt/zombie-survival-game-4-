export interface Character {
  id: number;
  name: string;
  gender: 'male' | 'female';
  age: number;
  height: number;  // cm
  weight: number;  // kg
  job: string;
  specialTrait?: string;  // 면역보균자, 임산부, 미인, 금괴보유 등
  imageUrl: string;
  isAlive: boolean;
}

export type ScenarioCategory = 'random' | 'attribute' | 'job';

export type FallbackType = 'adjacent' | 'random';

export interface ScenarioCondition {
  type: 'random' | 'weight_gte' | 'weight_lte' | 'height_gte' | 'height_lte' | 'age_lt' | 'age_gte' | 'job' | 'trait' | 'trait_choice';
  value?: number | string | string[];
}

export interface Scenario {
  id: string;
  category: ScenarioCategory;
  title: string;
  description: string;
  condition: ScenarioCondition;
  fallbackType: FallbackType;
  fallbackCount: number;
}

export interface SacrificeResult {
  sacrificedIds: number[];
  isFallback: boolean;
  fallbackType?: FallbackType;
  targetConditionId?: number; // 조건에 맞았던 이미 희생된 캐릭터 ID (연쇄 희생 시)
}

export interface GameState {
  phase: 'start' | 'intro' | 'playing' | 'result';
  currentTurn: number;
  totalTurns: number;
  characters: Character[];
  scenarios: Scenario[];
  currentScenario: Scenario | null;
  selectedCharacterId: number | null;
  sacrificeHistory: SacrificeResult[];
  turnResults: TurnResult[];
}

export interface TurnResult {
  turn: number;
  scenario: Scenario;
  sacrificedIds: number[];
  isFallback: boolean;
}

export interface GameStatistics {
  totalGames: number;
  sacrificeCount: { [characterId: number]: number };
  survivalCount: { [characterId: number]: number };
  lastPlayed: string;
}
