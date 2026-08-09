"use client";

import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react";

export interface AudioPlayerRef {
  playMusic: () => void;
  pauseMusic: () => void;
}

const AudioPlayer = forwardRef<AudioPlayerRef, { autoStart?: boolean }>(
  ({ autoStart = false }, ref) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useImperativeHandle(ref, () => ({
      playMusic: () => {
        if (audioRef.current) {
          audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
        }
      },
      pauseMusic: () => {
        if (audioRef.current) {
          audioRef.current.pause();
          setIsPlaying(false);
        }
      },
    }));

    useEffect(() => {
      if (autoStart && audioRef.current) {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }, [autoStart]);

    const togglePlay = () => {
      if (!audioRef.current) return;
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    };

    return (
      <div className="fixed bottom-6 right-6 z-40">
        {/* Hidden HTML5 Audio Element using royalty-free instrument sound or fallback */}
        <audio
          ref={audioRef}
          src="https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-wedding-acoustic-112191.mp3"
          loop
          preload="auto"
        />

        {/* Floating circular music toggle button */}
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? "Jeda Musik" : "Putar Musik"}
          className={`flex h-12 w-12 items-center justify-center rounded-full border border-[#5A7A5A]/30 bg-[#FAF6EF] text-[#5A7A5A] shadow-xl backdrop-blur-sm transition-transform hover:scale-110 active:scale-95 cursor-pointer ${
            isPlaying ? "animate-spin-slow" : ""
          }`}
        >
          {isPlaying ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-[#5A7A5A]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 9v6m4-6v6" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-[#5A7A5A]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zM9 10l12-3"
              />
            </svg>
          )}
        </button>
      </div>
    );
  }
);

AudioPlayer.displayName = "AudioPlayer";

export default AudioPlayer;
