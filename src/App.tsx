import { GuessInput } from './components/GuessInput';
import { GameBoard } from './components/GameBoard';
import { HintDisplay } from './components/HintDisplay';
import { useGame } from './hooks/useGame';

function App() {
  const { gameState, hints, stats, makeGuess, revealHint, canRevealHint } = useGame();

  const handleGuess = (country: any) => {
    makeGuess(country.name);
  };

  const getGameStatusMessage = () => {
    switch (gameState.gameStatus) {
      case 'won':
        return (
          <div className="text-center p-6 bg-green-50 rounded-lg border-2 border-green-200">
            <h2 className="text-2xl font-bold text-green-800 mb-2">🎉 Congratulations!</h2>
            <p className="text-green-700">
              You guessed <strong>{gameState.currentCountry?.name}</strong> in {gameState.guesses.length} tries!
            </p>
            <div className="mt-4 text-sm text-green-600">
              <p>Games won: {stats.gamesWon}/{stats.gamesPlayed}</p>
              <p>Current streak: {stats.currentStreak}</p>
            </div>
          </div>
        );
      case 'lost':
        return (
          <div className="text-center p-6 bg-red-50 rounded-lg border-2 border-red-200">
            <h2 className="text-2xl font-bold text-red-800 mb-2">Game Over</h2>
            <p className="text-red-700">
              The correct answer was <strong>{gameState.currentCountry?.name}</strong>
            </p>
            <p className="text-red-600 mt-2">Better luck tomorrow!</p>
            <div className="mt-4 text-sm text-red-600">
              <p>Games won: {stats.gamesWon}/{stats.gamesPlayed}</p>
              <p>Current streak: {stats.currentStreak}</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">GeoWordle</h1>
          <p className="text-gray-600">Guess the country in {gameState.maxGuesses} tries!</p>
          <div className="mt-2 text-sm text-gray-500">
            Guesses: {gameState.guesses.length}/{gameState.maxGuesses}
          </div>
        </header>

        <div className="space-y-8">
          {getGameStatusMessage()}

          <div className="bg-white rounded-lg shadow-md p-6">
            <GuessInput
              onGuess={handleGuess}
              disabled={gameState.gameStatus !== 'playing'}
              placeholder="Enter a country name..."
            />
          </div>

          {gameState.guesses.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Your Guesses</h2>
              <GameBoard guesses={gameState.guesses} maxGuesses={gameState.maxGuesses} />
            </div>
          )}

          <HintDisplay
            hints={hints}
            onRevealHint={revealHint}
            canRevealHint={canRevealHint}
          />

          {gameState.gameStatus !== 'playing' && (
            <div className="text-center">
              <p className="text-gray-600 mb-4">Come back tomorrow for a new country!</p>
              <div className="text-sm text-gray-500">
                <p>Share your results with friends!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
