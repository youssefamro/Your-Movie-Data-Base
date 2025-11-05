import { useState, useEffect } from "react";
import { API_KEY } from "../config";
import { getCached, saveToCache } from "./cache";

export function useSearch({ s, type = "", y = "", r = "json", page = 1 }) {
    const [debouncedQuery, setDebouncedQuery] = useState("");
    const [results, setResults] = useState([]);

    // Debounce meaningful input only
    useEffect(() => {
        const trimmed = s.trim();
        if (!trimmed) {
            console.log("[DEBUG] Ignoring empty/whitespace query.");
            setDebouncedQuery("");
            setResults([]);
            return;
        }

        const handler = setTimeout(() => {
            console.log("[DEBUG] Debounced query set:", trimmed);
            setDebouncedQuery(trimmed);
        }, 1000);

        return () => clearTimeout(handler);
    }, [s]);

    useEffect(() => {
        if (!debouncedQuery) return;

        const params = new URLSearchParams({ apikey: API_KEY, s: debouncedQuery });
        if (type) params.append("type", type);
        if (y) params.append("y", y);
        if (r) params.append("r", r);
        if (page && page !== 1) params.append("page", page);

        const queryKey = params.toString();
        console.log("[DEBUG] Using queryKey:", queryKey);

        const cached = getCached(queryKey);
        if (cached) {
            setResults(cached);
            return;
        }

        async function fetchResults() {
            try {
                console.log("[DEBUG] Fetching from OMDB:", `https://www.omdbapi.com/?${params.toString()}`);
                const res = await fetch(`https://www.omdbapi.com/?${params.toString()}`);
                const data = await res.json();
                console.log("[DEBUG] OMDB response:", data);

                if (data.Response === "False") {
                    console.warn("[DEBUG] OMDB returned False:", data.Error);
                    setResults([]);
                    return;
                }

                const list = data.Search || [];
                saveToCache(queryKey, list);
                setResults(list);
            } catch (err) {
                console.error("[DEBUG] Error fetching:", err);
                setResults([]);
            }
        }

        fetchResults();
    }, [debouncedQuery, type, y, r, page]);

    return results;
}
