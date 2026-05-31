import { Character, Scenario, SacrificeResult, ScenarioCondition } from '@/types/game';
import { RANDOM_SCENARIOS, ATTRIBUTE_SCENARIOS, JOB_SCENARIOS } from './game-data';

// 배열 셔플 함수
export function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// 게임 시나리오 선택 (무작위 3개 + 속성 2개 + 직업 2개 = 총 7개)
export function selectScenarios(): Scenario[] {
  const randomScenarios = shuffle(RANDOM_SCENARIOS).slice(0, 3);
  const attributeScenarios = shuffle(ATTRIBUTE_SCENARIOS).slice(0, 2);
  const jobScenarios = shuffle(JOB_SCENARIOS).slice(0, 2);
  
  return [...randomScenarios, ...attributeScenarios, ...jobScenarios];
}

// 3x4 그리드에서 인접 캐릭터 ID 계산
export function getAdjacentIds(id: number): number[] {
  // 그리드 배치:
  // [ 1] [ 2] [ 3]
  // [ 4] [ 5] [ 6]
  // [ 7] [ 8] [ 9]
  // [10] [11] [12]
  
  const row = Math.floor((id - 1) / 3);  // 0, 1, 2, 3
  const col = (id - 1) % 3;               // 0, 1, 2
  const adjacent: number[] = [];
  
  // 상
  if (row > 0) adjacent.push(id - 3);
  // 하
  if (row < 3) adjacent.push(id + 3);
  // 좌
  if (col > 0) adjacent.push(id - 1);
  // 우
  if (col < 2) adjacent.push(id + 1);
  
  return adjacent;
}

// 조건에 맞는 캐릭터 찾기
export function findMatchingCharacters(
  characters: Character[],
  condition: ScenarioCondition
): Character[] {
  return characters.filter(char => {
    if (!char.isAlive) return false;
    
    switch (condition.type) {
      case 'random':
        return true;
      case 'weight_gte':
        return char.weight >= (condition.value as number);
      case 'weight_lte':
        return char.weight <= (condition.value as number);
      case 'height_gte':
        return char.height >= (condition.value as number);
      case 'height_lte':
        return char.height <= (condition.value as number);
      case 'age_lt':
        return char.age < (condition.value as number);
      case 'age_gte':
        return char.age >= (condition.value as number);
      case 'job':
        return char.job === condition.value;
      case 'trait':
        return char.specialTrait === condition.value;
      case 'trait_choice':
        return (condition.value as string[]).includes(char.specialTrait || '');
      default:
        return false;
    }
  });
}

// 조건에 맞는 이미 희생된 캐릭터 찾기
export function findDeadMatchingCharacters(
  characters: Character[],
  condition: ScenarioCondition
): Character[] {
  return characters.filter(char => {
    if (char.isAlive) return false;
    
    switch (condition.type) {
      case 'random':
        return false; // 무작위 조건은 이미 희생된 캐릭터 찾기 불가
      case 'weight_gte':
        return char.weight >= (condition.value as number);
      case 'weight_lte':
        return char.weight <= (condition.value as number);
      case 'height_gte':
        return char.height >= (condition.value as number);
      case 'height_lte':
        return char.height <= (condition.value as number);
      case 'age_lt':
        return char.age < (condition.value as number);
      case 'age_gte':
        return char.age >= (condition.value as number);
      case 'job':
        return char.job === condition.value;
      case 'trait':
        return char.specialTrait === condition.value;
      case 'trait_choice':
        return (condition.value as string[]).includes(char.specialTrait || '');
      default:
        return false;
    }
  });
}

// 선택된 캐릭터가 조건에 맞는지 확인
export function isValidSelection(
  character: Character,
  condition: ScenarioCondition
): boolean {
  if (!character.isAlive) return false;
  
  switch (condition.type) {
    case 'random':
      return true;
    case 'weight_gte':
      return character.weight >= (condition.value as number);
    case 'weight_lte':
      return character.weight <= (condition.value as number);
    case 'height_gte':
      return character.height >= (condition.value as number);
    case 'height_lte':
      return character.height <= (condition.value as number);
    case 'age_lt':
      return character.age < (condition.value as number);
    case 'age_gte':
      return character.age >= (condition.value as number);
    case 'job':
      return character.job === condition.value;
    case 'trait':
      return character.specialTrait === condition.value;
    case 'trait_choice':
      return (condition.value as string[]).includes(character.specialTrait || '');
    default:
      return false;
  }
}

// 희생 처리
export function processSacrifice(
  characters: Character[],
  scenario: Scenario,
  selectedCharacterId: number | null
): SacrificeResult {
  const selectedChar = selectedCharacterId 
    ? characters.find(c => c.id === selectedCharacterId)
    : null;
  
  // 선택된 캐릭터가 조건에 맞으면 직접 희생
  if (selectedChar && selectedChar.isAlive && isValidSelection(selectedChar, scenario.condition)) {
    return {
      sacrificedIds: [selectedCharacterId!],
      isFallback: false,
    };
  }
  
  // 조건에 맞는 살아있는 캐릭터가 있는지 확인
  const matchingAlive = findMatchingCharacters(characters, scenario.condition);
  
  if (matchingAlive.length > 0) {
    // 무작위 조건인 경우, 선택된 캐릭터가 살아있으면 그대로 희생
    if (scenario.condition.type === 'random' && selectedChar && selectedChar.isAlive) {
      return {
        sacrificedIds: [selectedCharacterId!],
        isFallback: false,
      };
    }
    // 조건에 맞는 캐릭터가 있지만 선택되지 않은 경우 - 선택 무효
    return {
      sacrificedIds: [],
      isFallback: false,
    };
  }
  
  // 조건에 맞는 살아있는 캐릭터가 없음 - 폴백 처리
  if (scenario.fallbackType === 'adjacent') {
    // 이미 희생된 조건 캐릭터 찾기
    const deadMatching = findDeadMatchingCharacters(characters, scenario.condition);
    
    if (deadMatching.length > 0) {
      // 이미 희생된 캐릭터의 인접 캐릭터들 희생
      const adjacentToSacrifice: number[] = [];
      
      for (const deadChar of deadMatching) {
        const adjacentIds = getAdjacentIds(deadChar.id);
        for (const adjId of adjacentIds) {
          const adjChar = characters.find(c => c.id === adjId);
          if (adjChar && adjChar.isAlive && !adjacentToSacrifice.includes(adjId)) {
            adjacentToSacrifice.push(adjId);
          }
        }
      }
      
      return {
        sacrificedIds: adjacentToSacrifice,
        isFallback: true,
        fallbackType: 'adjacent',
        targetConditionId: deadMatching[0].id,
      };
    }
  }
  
  // 무작위 희생
  if (scenario.fallbackType === 'random') {
    const aliveChars = characters.filter(c => c.isAlive);
    const shuffled = shuffle(aliveChars);
    const toSacrifice = shuffled.slice(0, Math.min(scenario.fallbackCount, shuffled.length));
    
    return {
      sacrificedIds: toSacrifice.map(c => c.id),
      isFallback: true,
      fallbackType: 'random',
    };
  }
  
  return {
    sacrificedIds: [],
    isFallback: true,
  };
}

// 캐릭터 상태 업데이트
export function updateCharacterStates(
  characters: Character[],
  sacrificedIds: number[]
): Character[] {
  return characters.map(char => ({
    ...char,
    isAlive: sacrificedIds.includes(char.id) ? false : char.isAlive,
  }));
}

// 생존자 수 계산
export function countSurvivors(characters: Character[]): number {
  return characters.filter(c => c.isAlive).length;
}

// 조건 텍스트 생성
export function getConditionText(condition: ScenarioCondition): string {
  switch (condition.type) {
    case 'random':
      return '누구든 선택 가능';
    case 'weight_gte':
      return `몸무게 ${condition.value}kg 이상`;
    case 'weight_lte':
      return `몸무게 ${condition.value}kg 이하`;
    case 'height_gte':
      return `키 ${condition.value}cm 이상`;
    case 'height_lte':
      return `키 ${condition.value}cm 이하`;
    case 'age_lt':
      return `나이 ${condition.value}세 미만`;
    case 'age_gte':
      return `나이 ${condition.value}세 이상`;
    case 'job':
      return `직업: ${condition.value}`;
    case 'trait':
      return `특성: ${condition.value}`;
    case 'trait_choice':
      return `특성: ${(condition.value as string[]).join(' 또는 ')}`;
    default:
      return '';
  }
}
