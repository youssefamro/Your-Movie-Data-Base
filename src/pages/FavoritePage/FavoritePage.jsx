// favoritePage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getfavoriteSeries, removeSeries } from "../../utils/fav";
import Navbar from "../../components/navbar/Navbar";
import "./FavoritePage.css";

export default function FavoritePage() {
    const [results, setResults] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        setResults(getfavoriteSeries());
    }, []);

    const removefavorite = (movie) => {
        removeSeries(movie);
        setResults(getfavoriteSeries()); // refresh the list
    };

    return (
        <><Navbar />
            <div className="favpage-container">
                <h1 >My favorite Series</h1>
                <div className="favpage-series-list">
                    {results.length ? (
                        <div className="favpage-results">
                            {results.map((item, i) => (
                                <div
                                    key={i}
                                    className="favpage-row"
                                    onClick={() => navigate(`/title/${item.imdbID}`)}
                                >
                                    <img
                                        src={item.Poster}
                                        alt={item.Title}
                                        className="favpage-poster"
                                    />
                                    <div className="favpage-info">
                                        <h2 className="favpage-title">{item.Title}</h2>
                                        <div className="favpage-meta">
                                            <span className="favpage-year">{item.Year}</span>
                                            <span className="favpage-type">{item.Type}</span>
                                            <span className="favpage-rating">⭐ {item.imdbRating}</span>
                                        </div>
                                    </div>
                                    <div
                                        className="favpage-remove-button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removefavorite(item.imdbID);
                                        }}
                                    >
                                        ✕
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="favpage-no-results">
                            Try adding some series to your favorites!
                        </div>
                    )}
                </div>
            </div>

        </>
    );
}
