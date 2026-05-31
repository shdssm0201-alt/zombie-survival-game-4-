'use client';

import { useState } from 'react';
import { Character, Scenario, GameState, TurnResult, SacrificeResult } from '@/types/game';
import { INITIAL_CHARACTERS } from '@/lib/game-data';
import { 
  selectScenarios, 
  processSacrifice, 
  updateCharacterStates, 
  countSurvivors,
  findMatchingCharacters,
  isValidSelection,
} from '@/lib/game-logic';
import { ScenarioScreen } from './ScenarioScreen';
import { CharacterSelectScreen } from './CharacterSelectScreen';

type GameView = 'scenario' | 'character-select';

interface GameBoardProps {
  onGameEnd: (characters: Character[], turnResults: TurnResult[]) => void;
}

export function GameBoard({ onGameEnd }: GameBoardProps) {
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

  // 캐릭터 선택
  const handleSelectCharacter = (id: number) => {
    const character = gameState.characters.find(c => c.id === id);
    if (!character || !character.isAlive) return;
    
    setGameState(prev => ({
      ...prev,
      selectedCharacterId: prev.selectedCharacterId === id ? null : id,
    }));
    setErrorMessage(null);
  };

  // 희생 확정
  const handleConfirmSacrifice = () => {
    if (!gameState.currentScenario) return;
    
    const scenario = gameState.currentScenario;
    const selectedChar = gameState.selectedCharacterId
      ? gameState.characters.find(c => c.id === gameState.selectedCharacterId)
      : null;
    
    // 무작위 시나리오가 아닌 경우, 조건 확인
    if (scenario.condition.type !== 'random') {
      // 조건에 맞는 살아있는 캐릭터가 있는지 확인
      const matchingAlive = findMatchingCharacters(gameState.characters, scenario.condition);
      
      if (matchingAlive.length > 0) {
        // 조건에 맞는 캐릭터가 있으면 반드시 그 캐릭터를 선택해야 함
        if (!selectedChar || !isValidSelection(selectedChar, scenario.condition)) {
          setErrorMessage('조건에 맞는 캐릭터를 선택해주세요.');
          return;
        }
      }
    } else {
      // 무작위 시나리오인 경우, 누군가를 선택해야 함
      if (!selectedChar || !selectedChar.isAlive) {
        setErrorMessage('희생시킬 캐릭터를 선택해주세요.');
        return;
      }
    }
    
    // 희생 처리
    const result = processSacrifice(
      gameState.characters,
      scenario,
      gameState.selectedCharacterId
    );
    
    setLastSacrificeResult(result);
    setShowSacrificeAnimation(true);
    
    // 애니메이션 후 상태 업데이트
    setTimeout(() => {
      const updatedCharacters = updateCharacterStates(gameState.characters, result.sacrificedIds);
      
      const turnResult: TurnResult = {
        turn: gameState.currentTurn,
        scenario,
        sacrificedIds: result.sacrificedIds,
        isFallback: result.isFallback,
      };
      
      const newTurnResults = [...gameState.turnResults, turnResult];
      
      // 다음 턴으로
      const nextTurn = gameState.currentTurn + 1;
      
      if (nextTurn > gameState.totalTurns) {
        // 게임 종료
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
        setCurrentView('scenario'); // 다음 턴은 시나리오 화면으로
      }
      
      setShowSacrificeAnimation(false);
      setLastSacrificeResult(null);
      setErrorMessage(null);
    }, 2000);
  };

  const survivorCount = countSurvivors(gameState.characters);

  // 시나리오 화면
  if (currentView === 'scenario' && gameState.currentScenario) {
    return (
      <ScenarioScreen
        scenario={gameState.currentScenario}
        currentTurn={gameState.currentTurn}
        totalTurns={gameState.totalTurns}
        survivors={survivorCount}
        totalCharacters={12}
        onSelectCharacter={() => setCurrentView('character-select')}
      />
    );
  }

  // 캐릭터 선택 화면
  return (
    <>
      <CharacterSelectScreen
        characters={gameState.characters}
        selectedCharacterId={gameState.selectedCharacterId}
        onSelectCharacter={handleSelectCharacter}
        onConfirm={handleConfirmSacrifice}
        onBack={() => setCurrentView('scenario')}
        currentCondition={gameState.currentScenario?.condition || null}
      />

      {/* 에러 메시지 토스트 */}
      {errorMessage && (
        <div className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-red-600 bg-red-900/90 px-6 py-3 text-red-200 shadow-lg">
          {errorMessage}
        </div>
      )}

      {/* 희생 애니메이션 오버레이 */}
      {showSacrificeAnimation && lastSacrificeResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <div
            className="rounded-xl bg-zinc-900 p-10 text-center shadow-2xl"
            style={{ fontFamily: "'NeoDGM', monospace" }}
          >
            {lastSacrificeResult.isFallback ? (
              <>
                <h3 className="mb-4 text-3xl font-bold text-red-400">
                  {lastSacrificeResult.fallbackType === 'adjacent' 
                    ? '연쇄 희생 발생!' 
                    : '무작위 희생 발생!'}
                </h3>
                <p className="mb-2 text-xl text-zinc-300">
                  조건에 맞는 캐릭터가 이미 희생되어
                </p>
                <p className="text-xl text-red-300">
                  {lastSacrificeResult.sacrificedIds.length}명이 희생되었습니다
                </p>
              </>
            ) : (
              <>
                <h3 className="mb-4 text-3xl font-bold text-red-400">희생</h3>
                <p className="text-xl text-zinc-300">
                  {gameState.characters.find(c => c.id === lastSacrificeResult.sacrificedIds[0])?.name}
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
