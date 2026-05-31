'use client';

import { Character, ScenarioCondition } from '@/types/game';
import { CharacterCard } from './CharacterCard';
import { findMatchingCharacters, getAdjacentIds } from '@/lib/game-logic';

interface CharacterGridProps {
  characters: Character[];
  selectedCharacterId: number | null;
  onSelectCharacter: (id: number) => void;
  currentCondition: ScenarioCondition | null;
  highlightedIds?: number[];
}

export function CharacterGrid({
  characters,
  selectedCharacterId,
  onSelectCharacter,
  currentCondition,
  highlightedIds = [],
}: CharacterGridProps) {
  // 조건에 맞는 캐릭터 ID 목록
  const validTargetIds = currentCondition
    ? findMatchingCharacters(characters, currentCondition).map(c => c.id)
    : [];

  return (
    <div className="grid grid-cols-3 gap-3 p-4">
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
          isSelected={selectedCharacterId === character.id}
          isHighlighted={highlightedIds.includes(character.id)}
          isValidTarget={validTargetIds.includes(character.id)}
          onClick={() => onSelectCharacter(character.id)}
        />
      ))}
    </div>
  );
}
