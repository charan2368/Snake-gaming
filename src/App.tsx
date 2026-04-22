/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Trophy, Activity, Music, Radio } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [currentScore, setCurrentScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = (score: number) => {
    setCurrentScore(score);
    if (score > highScore) {
      setHighScore(score);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#050505] flex flex-col items-center justify-center p-4 md:p-8 scanlines">
      {/* Background Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-neon-cyan/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-neon-pink/10 blur-[120px] rounded-full animate-pulse delay-700" />
      </div>

      {/* Header */}
      <header className="relative z-10 mb-12 text-center" id="app-header">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center justify-center gap-3 mb-2"
        >
          <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-neon-cyan">
             <Radio size={24} />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase italic neon-shadow-cyan" id="app-title">
            Neon<span className="text-white/20">Pulse</span>
          </h1>
        </motion.div>
        <p className="text-white/40 font-mono tracking-widest text-xs uppercase" id="app-tagline">
          Snake Terminal // Synthwave Station
        </p>
      </header>

      {/* Main Content Grid */}
      <main className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Stats & Info */}
        <section className="lg:col-span-3 order-2 lg:order-1 space-y-6" id="stats-section">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6 text-white/40 uppercase text-xs font-mono tracking-tighter">
              <Trophy size={14} className="text-yellow-500" />
              <span>Leaderboard</span>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 block mb-1">Current Score</label>
                <div className="text-4xl font-bold font-mono text-neon-green">{currentScore.toString().padStart(5, '0')}</div>
              </div>
              
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 block mb-1">Top Score</label>
                <div className="text-2xl font-bold font-mono text-white/80">{highScore.toString().padStart(5, '0')}</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4 text-white/40 uppercase text-xs font-mono tracking-tighter">
              <Activity size={14} className="text-neon-pink" />
              <span>System Status</span>
            </div>
            <div className="space-y-3">
               <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-white/40 tracking-wider">Engine:</span>
                  <span className="text-neon-cyan/80">READY</span>
               </div>
               <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-white/40 tracking-wider">Music:</span>
                  <span className="text-neon-pink/80">LIVE</span>
               </div>
               <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-4">
                  <motion.div 
                    animate={{ x: [-100, 400] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="w-1/4 h-full bg-neon-cyan"
                  />
               </div>
            </div>
          </motion.div>
        </section>

        {/* Center: Game Window */}
        <section className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center" id="game-section">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 20 }}
            className="w-full"
          >
            <SnakeGame onScoreChange={handleScoreChange} />
          </motion.div>
          
          <div className="mt-8 flex gap-4 text-white/30 text-[10px] uppercase tracking-[0.2em] font-mono">
             <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 border border-white/20 rounded">ARROWS</span>
                <span>Move</span>
             </div>
             <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 border border-white/20 rounded">SPACE</span>
                <span>Pause</span>
             </div>
          </div>
        </section>

        {/* Right Side: Music Player */}
        <section className="lg:col-span-3 order-3 space-y-6" id="player-section">
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-2 mb-4 px-2 text-white/40 uppercase text-xs font-mono tracking-tighter">
              <Music size={14} className="text-neon-purple" />
              <span>Station Broadcast</span>
            </div>
            <MusicPlayer />
          </motion.div>
          
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="p-6 bg-gradient-to-br from-neon-purple/20 to-transparent border border-white/10 rounded-2xl"
          >
            <p className="text-xs text-white/50 leading-relaxed font-mono">
              Welcome to the Grid. Control the data-stream. Don't let the signal collide with itself. Stay in the zone.
            </p>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-16 text-white/20 text-[10px] uppercase tracking-[0.4em] font-mono" id="app-footer">
        © 2026 NEON PULSE // ALL RIGHTS RESERVED
      </footer>
    </div>
  );
}
