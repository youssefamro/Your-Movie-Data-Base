const MAX_CACHE = 20;

// Load initial cache from localStorage
const cachedData = JSON.parse(localStorage.getItem("searchCache") || "{}");
const cacheKeys = JSON.parse(localStorage.getItem("searchCacheKeys") || "[]");

const cachedSeries = JSON.parse(localStorage.getItem("seriesCache") || "{}");
const cachedSeriesKeys = JSON.parse(localStorage.getItem("seriesCacheKeys") || "[]");

// Helper function to extract search key starting from &s
function getSearchCacheKey(fullKey) {
    const index = fullKey.indexOf('&s');
    return index !== -1 ? fullKey.substring(index) : fullKey;
}

// Helper function to extract series key starting from &i
function getSeriesCacheKey(fullKey) {
    const index = fullKey.indexOf('&i');
    return index !== -1 ? fullKey.substring(index) : fullKey;
}

export function getCached(queryKey) {
    const cacheKey = getSearchCacheKey(queryKey);
    if (cachedData[cacheKey]) {
        console.log("[CACHE] Hit for:", cacheKey);
        return cachedData[cacheKey];
    }
    console.log("[CACHE] Miss for:", cacheKey);
    return null;
}

export function saveToCache(queryKey, results) {
    const cacheKey = getSearchCacheKey(queryKey);
    cachedData[cacheKey] = results;

    const existingIndex = cacheKeys.indexOf(cacheKey);
    if (existingIndex !== -1) cacheKeys.splice(existingIndex, 1);
    cacheKeys.push(cacheKey);

    if (cacheKeys.length > MAX_CACHE) {
        const oldestKey = cacheKeys.shift();
        delete cachedData[oldestKey];
    }

    localStorage.setItem("searchCache", JSON.stringify(cachedData));
    localStorage.setItem("searchCacheKeys", JSON.stringify(cacheKeys));
}

export function getCachedSeries(seriesKey) {
    const cacheKey = getSeriesCacheKey(seriesKey);
    if (cachedSeries[cacheKey]) {
        console.log("[CACHE] Hit for series:", cacheKey);
        return cachedSeries[cacheKey];
    }
    console.log("[CACHE] Miss for series:", cacheKey);
    return null;
}

export function saveToSeriesCache(seriesKey, results) {
    const cacheKey = getSeriesCacheKey(seriesKey);
    cachedSeries[cacheKey] = results;

    const existingIndex = cachedSeriesKeys.indexOf(cacheKey);
    if (existingIndex !== -1) cachedSeriesKeys.splice(existingIndex, 1);
    cachedSeriesKeys.push(cacheKey);

    if (cachedSeriesKeys.length > MAX_CACHE) {
        const oldestKey = cachedSeriesKeys.shift();
        delete cachedSeries[oldestKey];
    }

    localStorage.setItem("seriesCache", JSON.stringify(cachedSeries));
    localStorage.setItem("seriesCacheKeys", JSON.stringify(cachedSeriesKeys));
}

export function getFirstNSeries(amount) {
    const firstFiveKeys = cachedSeriesKeys.slice(0, amount);
    const firstFiveSeries = firstFiveKeys.map(key => ({
        key,
        value: cachedSeries[key],
    }));
    console.log("[CACHE] First 5 series:", firstFiveSeries);
    return firstFiveSeries;
}