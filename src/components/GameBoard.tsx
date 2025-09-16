import React from 'react';
import type { Guess } from '../types/game';

interface GameBoardProps {
  guesses: Guess[];
  maxGuesses: number;
}

export const GameBoard: React.FC<GameBoardProps> = ({ guesses, maxGuesses }) => {
  const renderFeedbackCell = (
    value: string,
    feedback: 'correct' | 'partial' | 'incorrect' | 'higher' | 'lower'
  ) => {
    const baseClasses = "px-3 py-2 text-center font-medium rounded";
    
    let bgClass = "";
    let textClass = "text-white";
    
    switch (feedback) {
      case 'correct':
        bgClass = "bg-green-500";
        break;
      case 'partial':
        bgClass = "bg-yellow-500";
        break;
      case 'higher':
        bgClass = "bg-red-400";
        value = `${value} ↑`;
        break;
      case 'lower':
        bgClass = "bg-red-400";
        value = `${value} ↓`;
        break;
      default:
        bgClass = "bg-gray-500";
    }
    
    return (
      <div className={`${baseClasses} ${bgClass} ${textClass}`}>
        {value}
      </div>
    );
  };

  const formatPopulation = (pop: number): string => {
    if (pop >= 1000000000) return `${(pop / 1000000000).toFixed(1)}B`;
    if (pop >= 1000000) return `${(pop / 1000000).toFixed(1)}M`;
    if (pop >= 1000) return `${(pop / 1000).toFixed(1)}K`;
    return pop.toString();
  };

  const formatArea = (area: number): string => {
    if (area >= 1000000) return `${(area / 1000000).toFixed(1)}M km²`;
    if (area >= 1000) return `${(area / 1000).toFixed(0)}K km²`;
    return `${area} km²`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-3 text-left font-semibold">Country</th>
              <th className="px-4 py-3 text-center font-semibold">Continent</th>
              <th className="px-4 py-3 text-center font-semibold">Population</th>
              <th className="px-4 py-3 text-center font-semibold">Area</th>
              <th className="px-4 py-3 text-center font-semibold">Capital</th>
            </tr>
          </thead>
          <tbody>
            {guesses.map((guess, index) => (
              <tr key={index} className="border-b">
                <td className="px-4 py-3 font-medium">{guess.country.name}</td>
                <td className="px-4 py-3">
                  {renderFeedbackCell(guess.country.continent, guess.feedback.continent)}
                </td>
                <td className="px-4 py-3">
                  {renderFeedbackCell(
                    formatPopulation(guess.country.population),
                    guess.feedback.population
                  )}
                </td>
                <td className="px-4 py-3">
                  {renderFeedbackCell(
                    formatArea(guess.country.area),
                    guess.feedback.area
                  )}
                </td>
                <td className="px-4 py-3">
                  {renderFeedbackCell(guess.country.capital, guess.feedback.capital)}
                </td>
              </tr>
            ))}
            
            {/* Empty rows for remaining guesses */}
            {Array.from({ length: maxGuesses - guesses.length }).map((_, index) => (
              <tr key={`empty-${index}`} className="border-b">
                <td className="px-4 py-3 text-gray-400">—</td>
                <td className="px-4 py-3 text-center text-gray-400">—</td>
                <td className="px-4 py-3 text-center text-gray-400">—</td>
                <td className="px-4 py-3 text-center text-gray-400">—</td>
                <td className="px-4 py-3 text-center text-gray-400">—</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 text-sm text-gray-600">
        <div className="flex flex-wrap gap-4 justify-center">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Correct</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span>Partial</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-400 rounded"></div>
            <span>Wrong (↑ higher, ↓ lower)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-500 rounded"></div>
            <span>Wrong</span>
          </div>
        </div>
      </div>
    </div>
  );
};