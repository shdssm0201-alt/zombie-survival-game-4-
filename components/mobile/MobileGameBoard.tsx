'use client';

import { useState } from 'react';
import { Character, Scenario, GameState, TurnResult, SacrificeResult } from '@/types/game';
import { INITIAL_CHARACTERS } from '@/lib/game-data';
import {
  selectScenarios, processSacrifice, updateCharacterStates,
  countSurvivors, findMatchingCharacters, isValidSelection,
} from '@/lib/game-logic';
import { MobileScenarioScreen } from './MobileScenarioScreen';
import { MobileCharacterSelectScreen } from './MobileCharacterSelectScreen';

type GameView = 'scenario' | 'character-select';

interface Props {
  onGameEnd: (characters: Character[], turnResults: TurnResult[]) => void;
}

export function MobileGameBoard({ onGameEnd }: Props) {
  const [currentView, setCurrentView] = useState<GameView>('scenario');
  const [gameState, setGameState] = useState<GameState>(() => {
    const scenarios = selectScenarios();
    return {
      phase: 'playing',
      currentTurn: 1,
      totalTurns: 7,
      characters: JSON.parse(JSON.stringify(INITIAL_CHARACTERS)),
      scenarios,
      currentScenario: scenarios[0],
      selectedCharacterId: null,
      sacrificeHistory: [],
      turnResults: [],
    };
  });

  const [showSacrificeAnimation, setShowSacrificeAnimation] = useState(false);
  const [lastSacrificeResult, setLastSacrificeResult] = useState<SacrificeResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSelectCharacter = (id: number) => {
    const character = gameState.characters.find(c => c.id === id);
    if (!character || !character.isAlive) return;
    setGameState(prev => ({
      ...prev,
      selectedCharacterId: prev.selectedCharacterId === id ? null : id,
    }));
    setErrorMessage(null);
  };

  const handleConfirmSacrifice = () => {
    if (!gameState.currentScenario) return;
    const scenario = gameState.currentScenario;
    const selectedChar = gameState.selectedCharacterId
      ? gameState.characters.find(c => c.id === gameState.selectedCharacterId)
      : null;

    if (scenario.condition.type !== 'random') {
      const matchingAlive = findMatchingCharacters(gameState.characters, scenario.condition);
      if (matchingAlive.length > 0) {
        if (!selectedChar || !isValidSelection(selectedChar, scenario.condition)) {
          setErrorMessage('조건에 맞는 캐릭터를 선택해주세요.');
          return;
        }
      }
    } else {
      if (!selectedChar || !selectedChar.isAlive) {
        setErrorMessage('희생시킬 캐릭터를 선택해주세요.');
        return;
      }
    }

    const result = processSacrifice(gameState.characters, scenario, gameState.selectedCharacterId);
    setLastSacrificeResult(result);
    setShowSacrificeAnimation(true);

    setTimeout(() => {
      const updatedCharacters = updateCharacterStates(gameState.characters, result.sacrificedIds);
      const turnResult: TurnResult = {
        turn: gameState.currentTurn, scenario,
        sacrificedIds: result.sacrificedIds, isFallback: result.isFallback,
      };
      const newTurnResults = [...gameState.turnResults, turnResult];
      const nextTurn = gameState.currentTurn + 1;

      if (nextTurn > gameState.totalTurns) {
        onGameEnd(updatedCharacters, newTurnResults);
      } else {
        setGameState(prev => ({
          ...prev,
          currentTurn: nextTurn,
          characters: updatedCharacters,
          currentScenario: prev.scenarios[nextTurn - 1],
          selectedCharacterId: null,
          turnResults: newTurnResults,
        }));
        setCurrentView('scenario');
      }
      setShowSacrificeAnimation(false);
      setLastSacrificeResult(null);
      setErrorMessage(null);
    }, 2000);
  };

  const survivorCount = countSurvivors(gameState.characters);

  if (currentView === 'scenario' && gameState.currentScenario) {
    return (
      <MobileScenarioScreen
        scenario={gameState.currentScenario}
        currentTurn={gameState.currentTurn}
        totalTurns={gameState.totalTurns}
        survivors={survivorCount}
        totalCharacters={12}
        onSelectCharacter={() => setCurrentView('character-select')}
      />
    );
  }

  return (
    <>
      <MobileCharacterSelectScreen
        characters={gameState.characters}
        selectedCharacterId={gameState.selectedCharacterId}
        onSelectCharacter={handleSelectCharacter}
        onConfirm={handleConfirmSacrifice}
        onBack={() => setCurrentView('scenario')}
        currentCondition={gameState.currentScenario?.condition || null}
      />

      {/* 에러 토스트 */}
      {errorMessage && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-red-600 bg-red-900/90 px-5 py-2.5 text-sm text-red-200 shadow-lg">
          {errorMessage}
        </div>
      )}

      {/* 희생 애니메이션 */}
      {showSacrificeAnimation && lastSacrificeResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-6">
          <div className="w-full max-w-sm rounded-2xl bg-zinc-900 p-8 text-center shadow-2xl"
            style={{ fontFamily: "'NeoDGM', monospace" }}>
            {lastSacrificeResult.isFallback ? (
              <>
                <h3 className="mb-3 text-2xl font-bold text-red-400">
                  {lastSacrificeResult.fallbackType === 'adjacent' ? '연쇄 희생!' : '무작위 희생!'}
                </h3>
                <p className="text-base text-zinc-300">조건에 맞는 캐릭터가 이미 희생되어</p>
                <p className="mt-1 text-base text-red-300">
                  {lastSacrificeResult.sacrificedIds.length}명이 희생되었습니다
                </p>
              </>
            ) : (
              <>
                <h3 className="mb-3 text-2xl font-bold text-red-400">희생</h3>
                <p className="text-base text-zinc-300">
                  {gameState.characters.find(c => c.id === lastSacrificeResult.sacrificedIds[0])?.job}
                  {lastSacrificeResult.sacrificedIds.length > 1
                    ? ` 외 ${lastSacrificeResult.sacrificedIds.length - 1}명이`
                    : '이(가)'} 희생되었습니다
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
