const NodeCache = require('node-cache');

const cache = new NodeCache({ stdTTL: parseInt(process.env.CACHE_TTL) || 600 });

const getCacheKey = (type, params) => {
  return `${type}:${JSON.stringify(params)}`;
};

const getFromCache = (key) => {
  const data = cache.get(key);
  if (data) {
    console.log(`✅ Cache HIT for: ${key}`);
    return data;
  }
  console.log(`❌ Cache MISS for: ${key}`);
  return null;
};

const setInCache = (key, value) => {
  cache.set(key, value);
  console.log(`💾 Cached: ${key}`);
};

const clearCache = () => {
  cache.flushAll();
  console.log('🗑️  Cache cleared');
};

module.exports = {
  getCacheKey,
  getFromCache,
  setInCache,
  clearCache,
};
