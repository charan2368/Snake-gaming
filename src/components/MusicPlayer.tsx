import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  color: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Vapor Shadows",
    artist: "SynthAI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#00F3FF",
  },
  {
    id: 2,
    title: "Neon Pulse",
    artist: "DataWave",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#FF007F",
  },
  {
    id: 3,
    title: "Cyber Stream",
    artist: "CyberCore",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#00FF41",
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio playback blocked", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const seekTo = (Number(e.target.value) / 100) * (audioRef.current?.duration || 0);
    if (audioRef.current) {
      audioRef.current.currentTime = seekTo;
      setProgress(Number(e.target.value));
    }
  };

  return (
    <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden" id="music-player">
      {/* Background Glow */}
      <div 
        className="absolute -top-24 -left-24 w-48 h-48 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: currentTrack.color }}
      ></div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />

      <div className="flex items-center gap-6 mb-8 relative z-10">
        <div className="w-24 h-24 rounded-xl bg-black/40 border border-white/5 flex items-center justify-center relative overflow-hidden group">
          <motion.div 
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="text-white/20"
          >
            <Music size={48} />
          </motion.div>
          
          <AnimatePresence>
            {isPlaying && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-x-2 bottom-2 flex items-end justify-center gap-1 h-8"
              >
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ height: ["20%", "80%", "40%", "100%", "20%"] }}
                    transition={{ 
                      duration: 0.8, 
                      repeat: Infinity, 
                      delay: i * 0.1,
                      ease: "easeInOut"
                    }}
                    className="w-1 bg-white/40 rounded-full"
                    style={{ backgroundColor: currentTrack.color }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-white truncate mb-1">{currentTrack.title}</h3>
          <p className="text-sm text-white/50 truncate font-mono uppercase tracking-wider">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="space-y-4 relative z-10">
        <div className="relative group">
          <input
            type="range"
            value={progress}
            onChange={handleSeek}
            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white hover:accent-opacity-100 transition-all"
            style={{ 
              background: `linear-gradient(to right, ${currentTrack.color} ${progress}%, rgba(255,255,255,0.1) ${progress}%)` 
            }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-white/30">
            <Volume2 size={16} />
          </div>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={prevTrack}
              className="p-2 text-white/60 hover:text-white transition-colors"
              id="prev-btn"
            >
              <SkipBack size={24} />
            </button>
            
            <button 
              onClick={togglePlay}
              className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              id="play-pause-btn"
            >
              {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
            </button>
            
            <button 
              onClick={nextTrack}
              className="p-2 text-white/60 hover:text-white transition-colors"
              id="next-btn"
            >
              <SkipForward size={24} />
            </button>
          </div>
          
          <div className="w-4" /> {/* Spacer */}
        </div>
      </div>
      
      {/* Track List Mini - Hidden by default, maybe show on hover? */}
      <div className="mt-8 pt-6 border-t border-white/5 space-y-2">
        {TRACKS.map((track, idx) => (
          <div 
            key={track.id}
            onClick={() => {
              setCurrentTrackIndex(idx);
              setIsPlaying(true);
            }}
            className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${idx === currentTrackIndex ? 'bg-white/10' : 'hover:bg-white/5'}`}
          >
            <div className="flex items-center gap-3">
              <span className={`text-xs font-mono ${idx === currentTrackIndex ? 'text-white' : 'text-white/30'}`}>
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className={`text-sm ${idx === currentTrackIndex ? 'font-medium text-white' : 'text-white/60'}`}>
                {track.title}
              </span>
            </div>
            {idx === currentTrackIndex && isPlaying && (
              <div className="flex gap-0.5">
                {[1, 2, 3].map(i => (
                  <motion.div 
                    key={i}
                    animate={{ scaleY: [1, 2, 1] }}
                    transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                    className="w-0.5 h-2 bg-white/60 origin-bottom"
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
