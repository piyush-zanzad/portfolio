import React, { useState, useEffect } from 'react';
import { Award, ShieldAlert, Cpu, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useOSStore } from '../../store/useOSStore';

export default function TicTacToe() {
  const { theme } = useOSStore();
  const isDarkMode = theme === 'dark';

  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  
  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((cell) => cell !== null);

  // Trigger win confetti
  useEffect(() => {
    if (winner === 'X') {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  }, [winner]);

  // AI Moves Trigger
  useEffect(() => {
    if (!isXNext && !winner && !isDraw) {
      const timer = setTimeout(() => {
        makeAIMove();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isXNext, winner, isDraw]);

  // Smart Minimax AI Move
  const makeAIMove = () => {
    const bestMove = getBestMove(board);
    if (bestMove !== null) {
      const newBoard = [...board];
      newBoard[bestMove] = 'O';
      setBoard(newBoard);
      setIsXNext(true);
    }
  };

  const handleClick = (index) => {
    if (board[index] || winner || isDraw || !isXNext) return;

    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);
    setIsXNext(false);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  // Minimax calculations
  function getBestMove(currentBoard) {
    let bestScore = -Infinity;
    let move = null;
    for (let i = 0; i < 9; i++) {
      if (currentBoard[i] === null) {
        currentBoard[i] = 'O';
        let score = minimax(currentBoard, 0, false);
        currentBoard[i] = null;
        if (score > bestScore) {
          bestScore = score;
          move = i;
        }
      }
    }
    return move;
  }

  const scores = { O: 10, X: -10, tie: 0 };

  function minimax(tempBoard, depth, isMaximizing) {
    const tempWinner = calculateWinner(tempBoard);
    if (tempWinner === 'O') return scores.O - depth;
    if (tempWinner === 'X') return scores.X + depth;
    if (tempBoard.every((cell) => cell !== null)) return scores.tie;

    if (isMaximizing) {
      let bestScore = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (tempBoard[i] === null) {
          tempBoard[i] = 'O';
          let score = minimax(tempBoard, depth + 1, false);
          tempBoard[i] = null;
          bestScore = Math.max(score, bestScore);
        }
      }
      return bestScore;
    } else {
      let bestScore = Infinity;
      for (let i = 0; i < 9; i++) {
        if (tempBoard[i] === null) {
          tempBoard[i] = 'X';
          let score = minimax(tempBoard, depth + 1, true);
          tempBoard[i] = null;
          bestScore = Math.min(score, bestScore);
        }
      }
      return bestScore;
    }
  }

  return (
    <div className="flex-1 flex flex-col md:flex-row min-h-0 select-none">
      {/* Settings Side Panel */}
      <div className={`w-full md:w-80 border-b md:border-b-0 md:border-l p-4.5 flex flex-col gap-4 overflow-y-auto order-1 md:order-2 ${
        isDarkMode ? 'border-white/5 bg-zinc-950/20' : 'border-black/5 bg-white/40'
      }`}>
        <div className="flex flex-col">
          <span className="text-xs font-bold text-amber-600 dark:text-amber-500 uppercase tracking-wider">Project 4 Showcase</span>
          <h2 className="text-sm font-bold text-gray-900 dark:text-white my-0.5">Tic Tac Toe Arena</h2>
          <span className="text-[10px] text-gray-600 dark:text-gray-400 font-mono">React, JavaScript, Minimax AI</span>
        </div>

        <p className="text-[11px] text-gray-700 dark:text-gray-300 leading-normal">
          Interactive Tic Tac Toe game. Challenge an unbeatable Smart AI opponent engineered with optimal Minimax game tree decision algorithms.
        </p>

        {/* AI Opponent Info Card */}
        <div className="flex flex-col gap-2 p-3 rounded-xl border border-amber-500/20 bg-amber-500/10 dark:bg-amber-500/5">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <Cpu size={14} />
            <span className="text-xs font-bold">Smart Minimax AI</span>
          </div>
          <p className="text-[10px] text-gray-700 dark:text-gray-300 leading-relaxed">
            Calculates every branch of possible future board states to play optimal, unbeatable counter-moves.
          </p>
          <div className="flex items-center justify-between text-[10px] text-gray-600 dark:text-gray-400 pt-1 border-t border-amber-500/10">
            <span>Player: <strong className="text-indigo-600 dark:text-indigo-400">X (You)</strong></span>
            <span>AI: <strong className="text-rose-600 dark:text-rose-400">O (Minimax)</strong></span>
          </div>
        </div>

        {/* Reset Action */}
        <div className="flex-1 flex flex-col justify-end pt-4 border-t border-black/5 dark:border-white/5 gap-2">
          <button 
            onClick={resetGame}
            className="w-full py-2 rounded-lg bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-bold text-gray-800 dark:text-gray-200 border border-transparent hover:border-amber-500/20 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw size={12} />
            Reset Arena
          </button>
        </div>
      </div>

      {/* 3x3 Game Board Grid */}
      <div className={`flex-1 min-h-[300px] md:min-h-0 flex items-center justify-center p-6 order-2 md:order-1 ${
        isDarkMode ? 'bg-black/35' : 'bg-slate-100/60'
      }`}>
        <div className="flex flex-col gap-4 items-center">
          {/* Status Alert Badge */}
          <div className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 ${
            winner ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30' : isDraw ? 'bg-gray-500/20 text-gray-700 dark:text-gray-300 border border-gray-500/30' : 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
          }`}>
            {winner ? (
              <>
                <Award size={14} /> Winner: {winner === 'X' ? 'You (Player X)' : 'Smart AI (Player O)'}
              </>
            ) : isDraw ? (
              <>
                <ShieldAlert size={14} /> It is a Draw!
              </>
            ) : (
              <>
                <Cpu size={14} className={isXNext ? '' : 'animate-pulse text-amber-500'} /> 
                {isXNext ? 'Your Turn (X)' : 'AI is Thinking... (O)'}
              </>
            )}
          </div>

          {/* Grid board */}
          <div className={`grid grid-cols-3 gap-2.5 p-2.5 rounded-2xl border ${
            isDarkMode ? 'bg-zinc-800/20 border-white/5' : 'bg-white border-slate-200 shadow-md'
          }`}>
            {board.map((cell, idx) => (
              <button
                key={idx}
                onClick={() => handleClick(idx)}
                className={`w-18 h-18 sm:w-20 sm:h-20 rounded-xl text-3xl font-extrabold flex items-center justify-center transition-all ${
                  cell === 'X' 
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10' 
                    : cell === 'O' 
                    ? 'text-rose-600 dark:text-rose-400 bg-rose-500/10' 
                    : isDarkMode
                    ? 'hover:bg-white/5 cursor-pointer bg-black/25 border-white/5'
                    : 'hover:bg-slate-100 cursor-pointer bg-slate-50 border-slate-200'
                } border shadow-sm`}
              >
                {cell}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
