export const RISK_LEVELS = Object.freeze({ LOW: 'LOW', MEDIUM: 'MEDIUM', HIGH: 'HIGH' });

const LEVEL_ORDER = { LOW: 0, MEDIUM: 1, HIGH: 2 };

export function computeRiskScore(asteroid) {
  const diameter = asteroid.estimatedDiameterM ?? 0;
  const velocity = asteroid.relativeVelocityKmPerSec ?? 0;
  const missKm = asteroid.missDistanceKm ?? 0;
  const hazardous = asteroid.hazardous ? 1 : 0;

  let score = 0;
  if (diameter > 500) score += 40;
  else if (diameter > 100) score += 25;
  else if (diameter > 50) score += 15;
  else if (diameter > 10) score += 5;

  if (velocity > 30) score += 25;
  else if (velocity > 15) score += 15;
  else if (velocity > 5) score += 5;

  if (missKm > 0 && missKm < 1e6) score += 20;
  else if (missKm < 5e6) score += 10;
  else if (missKm < 2e7) score += 5;

  if (hazardous) score += 30;

  score = Math.min(100, Math.max(0, score));
  const level = score >= 60 ? RISK_LEVELS.HIGH : score >= 30 ? RISK_LEVELS.MEDIUM : RISK_LEVELS.LOW;
  return { riskScore: score, riskLevel: level };
}

export function meetsMinRiskLevel(asteroidLevel, userMinLevel) {
  return (LEVEL_ORDER[asteroidLevel] ?? -1) >= (LEVEL_ORDER[userMinLevel] ?? 0);
}
