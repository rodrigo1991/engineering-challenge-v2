let cache = null;

function getStats(items) {
  if (cache) return cache;

  cache = {
    total: items.length,
    averagePrice: items.length
      ? items.reduce((sum, item) => sum + item.price, 0) / items.length
      : 0,
  };

  return cache;
}

function invalidateStats() {
  cache = null;
}

function mean(arr) {
  return arr.reduce((a, b) => a + b.price, 0) / arr.length;
}

module.exports = { mean, getStats, invalidateStats };
