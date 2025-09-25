// utils/cache.js
import {redis} from '../redis.js'

export const getOrSetCache = async (key, ttlSeconds, fetchFn) => {
  const cached = await redis.get(key);
  if (cached) {
    return JSON.parse(cached);
  }
  const fresh = await fetchFn();
  await redis.set(key, JSON.stringify(fresh), "EX", ttlSeconds);
  return fresh;
}