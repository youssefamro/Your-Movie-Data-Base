// Initialize cache if it doesn't exist
if (!localStorage.getItem('favoriteSeries')) {
    localStorage.setItem('favoriteSeries', JSON.stringify([]));
}

export function getfavoriteSeries(length = 0) {
    const favorites = JSON.parse(localStorage.getItem('favoriteSeries')) || [];
    return length > 0 ? favorites.slice(0, length) : favorites;
}


// Add a new favorite series object
export function addfavoriteSeries(seriesObj) {
    const favorites = getfavoriteSeries();

    // Check if a series with the same imdbID already exists
    const exists = favorites.some(series => series.imdbID === seriesObj.imdbID);
    if (exists) return; // skip adding duplicates

    favorites.push(seriesObj);
    localStorage.setItem('favoriteSeries', JSON.stringify(favorites));
}


// ✅ Check if a series exists by imdbID
export function seriesExists(imdbID) {
    const favorites = getfavoriteSeries();
    return favorites.some(series => series.imdbID === imdbID);
}

// 🗑️ Remove a series by imdbID
export function removeSeries(imdbID) {
    const favorites = getfavoriteSeries();
    const updated = favorites.filter(series => series.imdbID !== imdbID);
    localStorage.setItem('favoriteSeries', JSON.stringify(updated));
}

