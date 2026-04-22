import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Point {
  x: number;
  y: number;
}

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };

export const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(150);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => {
          const newScore = s + 10;
          onScoreChange(newScore);
          return newScore;
        });
        generateFood(newSnake);
        setSpeed((prev) => Math.max(80, prev - 2));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, onScoreChange]);

  const generateFood = (currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some((s) => s.x === newFood!.x && s.y === newFood!.y)) break;
    }
    setFood(newFood);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (direction.y !== 1) setDirection({ x: 0, y: -1 });
        setIsPaused(false);
        break;
      case 'ArrowDown':
        if (direction.y !== -1) setDirection({ x: 0, y: 1 });
        setIsPaused(false);
        break;
      case 'ArrowLeft':
        if (direction.x !== 1) setDirection({ x: -1, y: 0 });
        setIsPaused(false);
        break;
      case 'ArrowRight':
        if (direction.x !== -1) setDirection({ x: 1, y: 0 });
        setIsPaused(false);
        break;
      case ' ':
        setIsPaused((p) => !p);
        break;
    }
  }, [direction]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [moveSnake, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid Lines (Subtle)
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw Food
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#FF007F';
    ctx.fillStyle = '#FF007F';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Draw Snake
    ctx.shadowBlur = 12;
    ctx.shadowColor = '#00FF41';
    snake.forEach((segment, index) => {
      const alpha = 1 - (index / snake.length) * 0.6;
      ctx.fillStyle = `rgba(0, 255, 65, ${alpha})`;
      
      // Rounded snake segments
      const x = segment.x * cellSize + 2;
      const y = segment.y * cellSize + 2;
      const size = cellSize - 4;
      
      if (index === 0) {
        // Head
        ctx.fillStyle = '#00FF41';
        ctx.fillRect(x, y, size, size);
        
        // Eyes
        ctx.fillStyle = '#050505';
        if (direction.x !== 0) {
          ctx.fillRect(x + size/2 + direction.x * 2, y + 4, 3, 3);
          ctx.fillRect(x + size/2 + direction.x * 2, y + size - 7, 3, 3);
        } else {
          ctx.fillRect(x + 4, y + size/2 + direction.y * 2, 3, 3);
          ctx.fillRect(x + size - 7, y + size/2 + direction.y * 2, 3, 3);
        }
      } else {
        ctx.fillRect(x, y, size, size);
      }
    });

    ctx.shadowBlur = 0;
  }, [snake, food, direction]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(true);
    setSpeed(150);
    onScoreChange(0);
  };

  return (
    <div className="relative group" id="snake-container">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-cyan to-neon-pink opacity-20 blur group-hover:opacity-40 transition duration-1000"></div>
      <div className="relative bg-black rounded-xl overflow-hidden border border-white/10">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="w-full h-auto aspect-square"
          id="snake-canvas"
        />
        
        <AnimatePresence>
          {(gameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm z-10"
              id="game-overlay"
            >
              {gameOver ? (
                <div className="text-center">
                  <h2 className="text-4xl font-bold text-neon-pink uppercase tracking-widest mb-4 font-display">Game Over</h2>
                  <p className="text-white/60 mb-8 font-mono">Final Score: {score}</p>
                  <button
                    onClick={resetGame}
                    className="px-8 py-3 bg-white text-black font-bold uppercase tracking-wider rounded-full hover:scale-105 transition-transform active:scale-95"
                    id="restart-btn"
                  >
                    Try Again
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-neon-cyan uppercase tracking-widest mb-4 font-display">Paused</h2>
                  <p className="text-white/60 mb-6 font-mono text-sm px-10">Use Arrow Keys to Start/Move<br />Space to Pause</p>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="px-8 py-3 bg-neon-cyan text-black font-bold uppercase tracking-wider rounded-full hover:scale-110 transition-transform shadow-[0_0_20px_rgba(0,243,255,0.4)]"
                    id="resume-btn"
                  >
                    Play
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
