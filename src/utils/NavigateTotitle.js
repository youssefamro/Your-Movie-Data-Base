import { API_KEY } from "../config";

// Simple in-memory cache
const detailsCache = new Map();

/**
 * Fetch full movie/series details by IMDb ID
 * @param {string} imdbID - e.g. "tt0372784"
 * @returns {Promise<Object>} movie/series details
 */
export async function fetchDetails(imdbID) {
    if (!imdbID) throw new Error("IMDb ID is required");

    // check cache
    if (detailsCache.has(imdbID)) {
        return detailsCache.get(imdbID);
    }

    // build URL
    const url = `${API_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`;

    // fetch
    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "False") {
        throw new Error(data.Error || "Failed to fetch details");
    }

    // cache result
    detailsCache.set(imdbID, data);

    return data;
}
