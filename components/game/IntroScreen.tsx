'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { INTRO_MEDIA } from '@/lib/game-data';

interface IntroScreenProps {
  onComplete: () => void;
}

export function IntroScreen({ onComplete }: IntroScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentMedia = INTRO_MEDIA[currentIndex];
  const isLastMedia = currentIndex === INTRO_MEDIA.length - 1;

  // 비디오가 끝나면 다음으로 넘어감
  const handleVideoEnd = () => {
    setIsVideoPlaying(false);
    goToNext();
  };

  // 다음 미디어로 이동
  const goToNext = () => {
    if (isLastMedia) {
      onComplete();
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  // 이미지는 3초 후 자동으로 넘어감
  useEffect(() => {
    if (currentMedia.type === 'image') {
      const timer = setTimeout(() => {
        goToNext();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, currentMedia.type]);

  // 비디오 자동 재생
  useEffect(() => {
    if (currentMedia.type === 'video' && videoRef.current) {
      setIsVideoPlaying(true);
      videoRef.current.play().catch(() => {
        // 자동 재생이 실패하면 다음으로 넘어감
        goToNext();
      });
    }
  }, [currentIndex, currentMedia.type]);

  // 클릭 시 다음으로 넘어감
  const handleClick = () => {
    if (currentMedia.type === 'video' && videoRef.current) {
      videoRef.current.pause();
    }
    goToNext();
  };

  return (
    <div 
      className="relative flex min-h-screen cursor-pointer items-center justify-center bg-black"
      onClick={handleClick}
    >
      {/* 미디어 컨텐츠 */}
      <div className="relative h-screen w-full">
        {currentMedia.type === 'video' ? (
          <video
            ref={videoRef}
            src={currentMedia.url}
            className="h-full w-full object-contain"
            onEnded={handleVideoEnd}
            playsInline
            muted
          />
        ) : (
          <Image
            src={currentMedia.url}
            alt="인트로 이미지"
            fill
            className="object-contain"
            priority
          />
        )}
      </div>

      {/* 스킵 버튼 */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onComplete();
        }}
        className="absolute right-4 top-4 z-10 rounded bg-black/50 px-3 py-1.5 text-sm text-white/70 transition-colors hover:bg-black/70 hover:text-white"
      >
        건너뛰기
      </button>

      {/* 진행 표시 */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
        {INTRO_MEDIA.map((_, index) => (
          <div
            key={index}
            className={`h-1.5 w-8 rounded-full transition-colors ${
              index === currentIndex
                ? 'bg-white'
                : index < currentIndex
                  ? 'bg-white/50'
                  : 'bg-white/20'
            }`}
          />
        ))}
      </div>

      {/* 클릭 안내 */}
      <p className="absolute bottom-16 left-1/2 -translate-x-1/2 text-sm text-white/50">
        클릭하여 계속
      </p>
    </div>
  );
}
