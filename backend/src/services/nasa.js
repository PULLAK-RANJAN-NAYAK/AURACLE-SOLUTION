import axios from 'axios';

const BASE = 'https://api.nasa.gov/neo/rest/v1';

function getDateRange(days = 7) {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - days);
  return {
    start_date: start.toISOString().slice(0, 10),
    end_date: end.toISOString().slice(0, 10),
  };
}

export async function fetchNeoFeed() {
  const key = process.env.NASA_API_KEY;
  if (!key) throw new Error('NASA_API_KEY is not set');
  const { start_date, end_date } = getDateRange(7);
  const { data } = await axios.get(`${BASE}/feed`, {
    params: { start_date, end_date, api_key: key },
  });
  return data;
}

export async function fetchNeoLookup(asteroidId) {
  const key = process.env.NASA_API_KEY;
  if (!key) throw new Error('NASA_API_KEY is not set');
  const { data } = await axios.get(`${BASE}/neo/${asteroidId}`, {
    params: { api_key: key },
  });
  return data;
}

export function normalizeNeoFeed(feed) {
  const byId = new Map();
  const neo = feed.near_earth_objects || {};
  for (const date of Object.keys(neo)) {
    for (const obj of neo[date]) {
      const id = obj.id;
      if (!byId.has(id)) {
        const diam = obj.estimated_diameter?.meters;
        const minD = diam?.estimated_diameter_min ?? 0;
        const maxD = diam?.estimated_diameter_max ?? 0;
        const closeApproach = obj.close_approach_data?.[0] || {};
        byId.set(id, {
          id: String(id),
          name: obj.name || `NEO ${id}`,
          hazardous: !!obj.is_potentially_hazardous_asteroid,
          estimatedDiameterMin: minD,
          estimatedDiameterMax: maxD,
          estimatedDiameterM: (minD + maxD) / 2,
          relativeVelocityKmPerSec: parseFloat(closeApproach.relative_velocity?.kilometers_per_second ?? 0),
          missDistanceKm: parseFloat(closeApproach.miss_distance?.kilometers ?? 0),
          closeApproachDate: closeApproach.close_approach_date || date,
        });
      }
    }
  }
  return Array.from(byId.values());
}

export function normalizeNeoLookup(obj) {
  const diam = obj.estimated_diameter?.meters;
  const minD = diam?.estimated_diameter_min ?? 0;
  const maxD = diam?.estimated_diameter_max ?? 0;
  const closeApproach = obj.close_approach_data?.[0] || {};
  return {
    id: String(obj.id),
    name: obj.name || `NEO ${obj.id}`,
    hazardous: !!obj.is_potentially_hazardous_asteroid,
    estimatedDiameterMin: minD,
    estimatedDiameterMax: maxD,
    estimatedDiameterM: (minD + maxD) / 2,
    relativeVelocityKmPerSec: parseFloat(closeApproach.relative_velocity?.kilometers_per_second ?? 0),
    missDistanceKm: parseFloat(closeApproach.miss_distance?.kilometers ?? 0),
    closeApproachDate: closeApproach.close_approach_date,
  };
}
