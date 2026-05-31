'use client';

import Image from 'next/image';
import { BACKGROUND_IMAGES, LOGO_IMAGE } from '@/lib/game-data';

interface StartScreenProps {
  onStartGame: () => void;
  onShowStatistics: () => void;
}

export function StartScreen({ onStartGame, onShowStatistics }: StartScreenProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* 배경 이미지 */}
      <div className="absolute inset-0">
        <Image
          src={BACKGROUND_IMAGES.start}
          alt="좀비 아포칼립스 배경"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      {/* 콘텐츠 */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4">
        {/* 로고 */}
        <div className="mb-12">
          <Image
            src={LOGO_IMAGE}
            alt="Out of Them 로고"
            width={400}
            height={300}
            className="drop-shadow-2xl"
            priority
          />
        </div>
        
        {/* 서브타이틀 */}
        <p className="mb-12 text-center text-lg text-zinc-200/80 drop-shadow-lg md:text-xl">
          좀비가 창궐한 세상에서 최대한 많은 인원을 살려라
        </p>
        
        {/* 버튼 그룹 */}
        <div className="flex flex-col gap-4">
          <button
            onClick={onStartGame}
            className="group relative overflow-hidden rounded-lg bg-red-900/90 px-12 py-4 text-xl font-bold text-white shadow-lg transition-all hover:bg-red-800 hover:shadow-red-900/50"
          >
            <span className="relative z-10">게임 시작</span>
            <div className="absolute inset-0 -translate-x-full bg-red-700/50 transition-transform group-hover:translate-x-0" />
          </button>
          
          <button
            onClick={onShowStatistics}
            className="rounded-lg border-2 border-zinc-500/50 bg-zinc-800/50 px-12 py-3 text-lg font-medium text-zinc-200 backdrop-blur-sm transition-all hover:border-zinc-400 hover:bg-zinc-700/50"
          >
            통계 보기
          </button>
        </div>
        
        {/* 하단 안내 */}
        <p className="mt-16 text-center text-sm text-zinc-400">
          7턴 동안 진행되는 생존 의사결정 게임
        </p>
      </div>
    </div>
  );
}
