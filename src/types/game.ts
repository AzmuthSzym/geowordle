export interface Country {
  id: string;
  name: string;
  capital: string;
  continent: string;
  population: number;
  area: number;
  coordinates: [number, number];
  neighbors: string[];
  flagColors: string[];
  outline: string;
}

export interface Guess {
  country: Country;
  feedback: {
    continent: 'correct' | 'incorrect';
    population: 'correct' | 'higher' | 'lower';
    area: 'correct' | 'higher' | 'lower';
    capital: 'correct' | 'partial' | 'incorrect';
  };
}

export interface GameState {
  currentCountry: Country | null;
  guesses: Guess[];
  gameStatus: 'playing' | 'won' | 'lost';
  hintsRevealed: number;
  maxGuesses: number;
}

export interface GameStats {
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  maxStreak: number;
  guessDistribution: Record<number, number>;
}

export interface Hint {
  id: number;
  title: string;
  content: string;
  revealed: boolean;
}