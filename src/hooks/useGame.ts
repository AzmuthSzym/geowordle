import { useState, useEffect } from 'react';
import type { GameState, Hint, GameStats } from '../types/game';
import { getDailyCountry, evaluateGuess, generateHints, findCountryByName } from '../utils/gameLogic';
import { getDateString } from '../utils/dateUtils';

const STORAGE_KEY = 'geowordle-game';
const STATS_KEY = 'geowordle-stats';

export const useGame = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentCountry: null,
    guesses: [],
    gameStatus: 'playing',
    hintsRevealed: 0,
    maxGuesses: 6
  });

  const [hints, setHints] = useState<Hint[]>([]);
  const [stats, setStats] = useState<GameStats>({
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    maxStreak: 0,
    guessDistribution: {}
  });

  // Initialize game
  useEffect(() => {
    loadGame();
    loadStats();
  }, []);

  const loadGame = () => {
    const today = getDateString();
    const saved = localStorage.getItem(STORAGE_KEY);
    
    if (saved) {
      const data = JSON.parse(saved);
      if (data.date === today) {
        // Continue today's game
        setGameState(data.gameState);
        setHints(data.hints);
        return;
      }
    }
    
    // Start new game
    startNewGame();
  };

  const loadStats = () => {
    const saved = localStorage.getItem(STATS_KEY);
    if (saved) {
      setStats(JSON.parse(saved));
    }
  };

  const saveGame = (newGameState: GameState, newHints: Hint[]) => {
    const data = {
      date: getDateString(),
      gameState: newGameState,
      hints: newHints
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const saveStats = (newStats: GameStats) => {
    localStorage.setItem(STATS_KEY, JSON.stringify(newStats));
    setStats(newStats);
  };

  const startNewGame = () => {
    const country = getDailyCountry();
    const newHints = generateHints(country);
    
    const newGameState: GameState = {
      currentCountry: country,
      guesses: [],
      gameStatus: 'playing',
      hintsRevealed: 0,
      maxGuesses: 6
    };

    setGameState(newGameState);
    setHints(newHints);
    saveGame(newGameState, newHints);
  };

  const makeGuess = (countryName: string) => {
    if (gameState.gameStatus !== 'playing') return;

    const country = findCountryByName(countryName);
    if (!country || !gameState.currentCountry) return;

    const guess = evaluateGuess(country, gameState.currentCountry);
    const newGuesses = [...gameState.guesses, guess];
    
    // Reveal a hint after each guess (except the last guess)
    const newHintsRevealed = Math.min(gameState.hintsRevealed + 1, hints.length);
    const newHints = hints.map((hint, index) => ({
      ...hint,
      revealed: index < newHintsRevealed
    }));

    // Check win condition
    const isWin = country.id === gameState.currentCountry.id;
    const isLoss = !isWin && newGuesses.length >= gameState.maxGuesses;
    
    const newGameState: GameState = {
      ...gameState,
      guesses: newGuesses,
      gameStatus: isWin ? 'won' : isLoss ? 'lost' : 'playing',
      hintsRevealed: newHintsRevealed
    };

    setGameState(newGameState);
    setHints(newHints);
    saveGame(newGameState, newHints);

    // Update stats if game ended
    if (isWin || isLoss) {
      updateStats(isWin, newGuesses.length);
    }
  };

  const updateStats = (won: boolean, guessCount: number) => {
    const newStats: GameStats = {
      gamesPlayed: stats.gamesPlayed + 1,
      gamesWon: won ? stats.gamesWon + 1 : stats.gamesWon,
      currentStreak: won ? stats.currentStreak + 1 : 0,
      maxStreak: won ? Math.max(stats.maxStreak, stats.currentStreak + 1) : stats.maxStreak,
      guessDistribution: {
        ...stats.guessDistribution,
        [guessCount]: (stats.guessDistribution[guessCount] || 0) + (won ? 1 : 0)
      }
    };

    saveStats(newStats);
  };

  const revealHint = () => {
    if (gameState.hintsRevealed >= hints.length) return;

    const newHintsRevealed = gameState.hintsRevealed + 1;
    const newHints = hints.map((hint, index) => ({
      ...hint,
      revealed: index < newHintsRevealed
    }));

    const newGameState = {
      ...gameState,
      hintsRevealed: newHintsRevealed
    };

    setGameState(newGameState);
    setHints(newHints);
    saveGame(newGameState, newHints);
  };

  const canRevealHint = gameState.guesses.length > gameState.hintsRevealed && 
                       gameState.hintsRevealed < hints.length &&
                       gameState.gameStatus === 'playing';

  return {
    gameState,
    hints,
    stats,
    makeGuess,
    revealHint,
    canRevealHint,
    startNewGame
  };
};