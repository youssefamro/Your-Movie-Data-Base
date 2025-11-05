import { useState, useEffect } from "react";
import { API_KEY } from "../../config";
import { getCachedSeries, saveToSeriesCache } from "../../utils/cache";

/**
 * Fetch movie/series details by imdbID
 * @param {string} id - imdbID from URL (e.g., tt0372784)
 * @param {boolean} fullPlot - whether to fetch full plot or short plot
 */
export function useFetchById(id, fullPlot = true) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!id) return;

        const plot = fullPlot ? "full" : "short";
        const params = new URLSearchParams({ apikey: API_KEY, i: id, plot: plot });
        const cacheKey = params.toString();

        // Check cache first
        const cached = getCachedSeries(cacheKey);
        if (cached) {
            console.log("[DEBUG] Cache hit for ID:", id);
            setData(cached);
            return;
        }

        async function fetchById() {
            try {
                setLoading(true);
                console.log("[DEBUG] Fetching from OMDB:", `https://www.omdbapi.com/?${params.toString()}`);
                const res = await fetch(`https://www.omdbapi.com/?${params.toString()}`);
                const result = await res.json();
                console.log("[DEBUG] OMDB response for ID:", result);

                if (result.Response === "False") {
                    console.warn("[DEBUG] OMDB returned False:", result.Error);
                    setData(null);
                    setError(result.Error);
                    return;
                }

                saveToSeriesCache(cacheKey, result);
                setData(result);
                setError(null);
            } catch (err) {
                console.error("[DEBUG] Error fetching by ID:", err);
                setError(err.message || "Unknown error");
                setData(null);
            } finally {
                setLoading(false);
            }
        }

        fetchById();
    }, [id, fullPlot]);

    return { data, loading, error };
}
