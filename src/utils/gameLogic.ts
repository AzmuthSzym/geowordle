import type { Country, Guess, Hint } from '../types/game';
import countriesData from '../data/countries.json';
import { generateDailySeed, seededRandom } from './dateUtils';

export const countries: Country[] = countriesData as Country[];

export const getDailyCountry = (): Country => {
  const seed = generateDailySeed();
  const randomIndex = Math.floor(seededRandom(seed) * countries.length);
  return countries[randomIndex];
};

export const normalizeCountryName = (name: string): string => {
  return name.toLowerCase().trim().replace(/[^a-z0-9\s]/g, '');
};

export const findCountryByName = (name: string): Country | null => {
  const normalized = normalizeCountryName(name);
  return countries.find(country => 
    normalizeCountryName(country.name) === normalized
  ) || null;
};

export const evaluateGuess = (guess: Country, target: Country): Guess => {
  const populationDiff = Math.abs(guess.population - target.population) / target.population;
  const areaDiff = Math.abs(guess.area - target.area) / target.area;
  
  return {
    country: guess,
    feedback: {
      continent: guess.continent === target.continent ? 'correct' : 'incorrect',
      population: populationDiff < 0.1 ? 'correct' : 
                 guess.population > target.population ? 'lower' : 'higher',
      area: areaDiff < 0.1 ? 'correct' : 
            guess.area > target.area ? 'lower' : 'higher',
      capital: guess.capital === target.capital ? 'correct' :
               guess.capital.charAt(0).toLowerCase() === target.capital.charAt(0).toLowerCase() ? 'partial' : 'incorrect'
    }
  };
};

export const generateHints = (country: Country): Hint[] => [
  {
    id: 1,
    title: 'Continent',
    content: country.continent,
    revealed: false
  },
  {
    id: 2,
    title: 'Population Range',
    content: getPopulationRange(country.population),
    revealed: false
  },
  {
    id: 3,
    title: 'Capital First Letter',
    content: `Capital starts with "${country.capital.charAt(0)}"`,
    revealed: false
  },
  {
    id: 4,
    title: 'Area Range',
    content: getAreaRange(country.area),
    revealed: false
  },
  {
    id: 5,
    title: 'Flag Colors',
    content: `Flag contains: ${country.flagColors.join(', ')}`,
    revealed: false
  },
  {
    id: 6,
    title: 'Neighboring Countries',
    content: country.neighbors.length > 0 
      ? `Borders: ${country.neighbors.slice(0, 3).join(', ')}${country.neighbors.length > 3 ? '...' : ''}`
      : 'This is an island nation or has no land borders',
    revealed: false
  }
];

const getPopulationRange = (population: number): string => {
  if (population < 1000000) return 'Less than 1 million';
  if (population < 10000000) return '1-10 million';
  if (population < 50000000) return '10-50 million';
  if (population < 100000000) return '50-100 million';
  if (population < 500000000) return '100-500 million';
  return 'Over 500 million';
};

const getAreaRange = (area: number): string => {
  if (area < 100000) return 'Less than 100,000 km²';
  if (area < 500000) return '100,000-500,000 km²';
  if (area < 1000000) return '500,000-1 million km²';
  if (area < 5000000) return '1-5 million km²';
  return 'Over 5 million km²';
};

export const getCountrySuggestions = (input: string): Country[] => {
  if (input.length < 2) return [];
  
  const normalized = normalizeCountryName(input);
  return countries
    .filter(country => 
      normalizeCountryName(country.name).includes(normalized)
    )
    .slice(0, 5);
};