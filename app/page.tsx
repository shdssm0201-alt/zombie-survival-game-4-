'use client';

import { useState, useEffect } from 'react';
import { Character, TurnResult } from '@/types/game';

// PC 컴포넌트
import { IntroScreen }    from '@/components/game/IntroScreen';
import { StartScreen }    from '@/components/game/StartScreen';
import { GameBoard }      from '@/components/game/GameBoard';
import { ResultScreen }   from '@/components/game/ResultScreen';
import { StatisticsScreen } from '@/components/game/StatisticsScreen';

// 모바일 컴포넌트
import { MobileGameBoard }    from '@/components/mobile/MobileGameBoard';
import { MobileResultScreen } from '@/components/mobile/MobileResultScreen';

type GamePhase = 'intro' | 'start' | 'playing' | 'result' | 'statistics';

interface GameResult {
  characters: Character[];
  turnResults: TurnResult[];
}

export default function Home() {
  const [phase, setPhase]           = useState<GamePhase>('intro');
  const [gameResult, setGameResult] = useState<GameResult | null>(null);
  const [isMobile, setIsMobile]     = useState(false);

  // 화면 너비 감지 — 768px 미만이면 모바일
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleIntroComplete  = () => setPhase('start');
  const handleStartGame      = () => { setPhase('playing'); setGameResult(null); };
  const handleShowStatistics = () => setPhase('statistics');
  const handleGameEnd = (characters: Character[], turnResults: TurnResult[]) => {
    setGameResult({ characters, turnResults });
    setPhase('result');
  };
  const handlePlayAgain = () => { setPhase('playing'); setGameResult(null); };
  const handleGoHome    = () => { setPhase('start');   setGameResult(null); };

  // ── 인트로·시작·통계 화면은 공용 (반응형 OK) ──
  if (phase === 'intro')      return <IntroScreen onComplete={handleIntroComplete} />;
  if (phase === 'start')      return <StartScreen onStartGame={handleStartGame} onShowStatistics={handleShowStatistics} />;
  if (phase === 'statistics') return <StatisticsScreen onBack={handleGoHome} />;

  // ── 게임 / 결과 화면은 모바일·PC 분기 ──
  if (phase === 'playing') {
    return isMobile
      ? <MobileGameBoard onGameEnd={handleGameEnd} />
      : <GameBoard       onGameEnd={handleGameEnd} />;
  }

  if (phase === 'result' && gameResult) {
    return isMobile
      ? <MobileResultScreen
          characters={gameResult.characters}
          turnResults={gameResult.turnResults}
          onPlayAgain={handlePlayAgain}
          onGoHome={handleGoHome}
        />
      : <ResultScreen
          characters={gameResult.characters}
          turnResults={gameResult.turnResults}
          onPlayAgain={handlePlayAgain}
          onGoHome={handleGoHome}
        />;
  }

  return null;
}
