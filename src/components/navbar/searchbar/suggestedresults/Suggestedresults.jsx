import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { useSearchParams } from 'react-router-dom';
import './Suggestedresults.css';

const Suggestedresults = ({ results, query, type }) => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(true);
    const [showMore, setShowMore] = useState(false);

    const filteredresults = results
        ? results.filter(
            (movie, index, self) =>
                index === self.findIndex((m) => m.imdbID === movie.imdbID)
        )
        : [];

    if (filteredresults.length === 0) return null;

    return (
        <div className="suggested-wrapper">
            <div className={`suggested-results-container ${isOpen ? "open" : "closed"}`}>
                {/* top 5 results */}
                {filteredresults.slice(0, 5).map((movie) => (
                    <div
                        key={movie.imdbID}
                        className="suggested-result-item"
                        onClick={() => {
                            navigate(`/title/${movie.imdbID}`);
                            setIsOpen(false);
                        }}
                    >
                        <img
                            src={
                                movie.Poster !== "N/A"
                                    ? movie.Poster
                                    : "https://via.placeholder.com/50x70?text=No+Image"
                            }
                            alt={movie.Title}
                            className="suggested-result-poster"
                        />
                        <div className="suggested-result-info">
                            <p className="suggested-result-title">{movie.Title}</p>
                            <p className="suggested-result-year">{movie.Year}</p>
                        </div>
                    </div>
                ))}

                {/* toggle */}
                {filteredresults.length > 5 && (
                    <div
                        className="suggested-result-show-more"
                        onClick={() => {
                            navigate(`/search?s=${query}${type ? `&type=${type}` : ''}&page=1`);
                            setIsOpen(false);
                        }}
                    >
                        Show more results
                    </div>
                )}

                {/* more results */}
                {showMore && filteredresults.length > 5 && (
                    <div className="suggested-more-list">
                        {filteredresults.slice(5).map((movie) => (
                            <div
                                key={movie.imdbID}
                                className="suggested-result-item"
                                onClick={() => {
                                    navigate(`/title/${movie.imdbID}`);
                                    setIsOpen(false);
                                }}
                            >
                                <img
                                    src={
                                        movie.Poster !== "N/A"
                                            ? movie.Poster
                                            : "https://via.placeholder.com/50x70?text=No+Image"
                                    }
                                    alt={movie.Title}
                                    className="suggested-result-poster"
                                />
                                <div className="suggested-result-info">
                                    <p className="suggested-result-title">{movie.Title}</p>
                                    <p className="suggested-result-year">{movie.Year}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Suggestedresults;
