import React, { useState, useRef, useEffect } from 'react';
import type { Country } from '../types/game';
import { getCountrySuggestions } from '../utils/gameLogic';

interface GuessInputProps {
  onGuess: (country: Country) => void;
  disabled: boolean;
  placeholder?: string;
}

export const GuessInput: React.FC<GuessInputProps> = ({
  onGuess,
  disabled,
  placeholder = "Enter a country name..."
}) => {
  const [input, setInput] = useState('');
  const [suggestions, setSuggestions] = useState<Country[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (input.length >= 2) {
      const newSuggestions = getCountrySuggestions(input);
      setSuggestions(newSuggestions);
      setShowSuggestions(newSuggestions.length > 0);
      setSelectedIndex(-1);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled) return;

    let countryToSubmit: Country | null = null;

    if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
      countryToSubmit = suggestions[selectedIndex];
    } else if (suggestions.length === 1) {
      countryToSubmit = suggestions[0];
    } else {
      const exactMatch = suggestions.find(
        country => country.name.toLowerCase() === input.toLowerCase()
      );
      if (exactMatch) {
        countryToSubmit = exactMatch;
      }
    }

    if (countryToSubmit) {
      onGuess(countryToSubmit);
      setInput('');
      setSuggestions([]);
      setShowSuggestions(false);
      setSelectedIndex(-1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
    }
  };

  const selectSuggestion = (country: Country) => {
    onGuess(country);
    setInput('');
    setSuggestions([]);
    setShowSuggestions(false);
    setSelectedIndex(-1);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
            autoComplete="off"
          />
          <button
            type="submit"
            disabled={disabled || !input.trim()}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Guess
          </button>
        </div>
      </form>

      {showSuggestions && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {suggestions.map((country, index) => (
            <button
              key={country.id}
              onClick={() => selectSuggestion(country)}
              className={`w-full px-4 py-3 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none ${
                index === selectedIndex ? 'bg-blue-50' : ''
              }`}
            >
              <div className="font-medium">{country.name}</div>
              <div className="text-sm text-gray-600">
                {country.capital}, {country.continent}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};