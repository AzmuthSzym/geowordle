export const getDaysSinceEpoch = (): number => {
  const epoch = new Date('2024-01-01').getTime();
  const today = new Date().getTime();
  const dayInMs = 24 * 60 * 60 * 1000;
  return Math.floor((today - epoch) / dayInMs);
};

export const generateDailySeed = (): number => {
  return getDaysSinceEpoch();
};

export const seededRandom = (seed: number): number => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

export const getDateString = (date: Date = new Date()): string => {
  return date.toISOString().split('T')[0];
};