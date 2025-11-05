import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { seriesExists, addfavoriteSeries, removeSeries } from "../../utils/fav";
import Navbar from "../../components/navbar/Navbar";
import './TitlePage.css';

import { useFetchById } from "./useFetchById";

const TitlePage = () => {
    const { imdbID } = useParams();
    const { data: movie, loading, error } = useFetchById(imdbID, true); // full plot

    const [isHidden, setIsHidden] = useState(true);
    const [isfavorite, setIsfavorite] = useState(seriesExists(imdbID));

    const togglefavorite = () => {
        if (isfavorite) {

            removeSeries(imdbID);
            setIsfavorite(prevState => !prevState);
        } else {
            addfavoriteSeries(movie);
            setIsfavorite(prevState => !prevState);
        };
    }
    useEffect(() => {
        if (imdbID) {
            setIsfavorite(seriesExists(imdbID));
        }
    }, [imdbID, movie]); // recheck whenever movie changes
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    if (!movie) return <p>Movie not found.</p>;

    return (
        <>
            <Navbar />
            <div className="title-page-container">
                <div>
                    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                        <h1>{movie.Title}</h1>
                        <div
                            className={`favorite-button ${isfavorite ? 'active' : 'inactive'}`}
                            onClick={togglefavorite}

                        >
                            {isfavorite ? '★' : '☆'}
                        </div>
                        <h1 style={{ position: 'absolute', right: '10px' }}>{movie.Year}</h1>
                    </div>


                </div>
                <div className="title-page-header">
                    <div className="main-info">
                        <div className="poster-section">
                            <img
                                src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
                                alt={movie.Title}
                            />
                        </div>

                        <div className="info-grid">
                            <p><strong>Director:</strong> {movie.Director}</p>
                            <p><strong>Writer:</strong> {movie.Writer}</p>
                            <p><strong>Actors:</strong> {movie.Actors}</p>
                            <p><strong>Language:</strong> {movie.Language}</p>
                            <p><strong>Country:</strong> {movie.Country}</p>
                            <p><strong>Awards:</strong> {movie.Awards}</p>
                            <p><strong>Box Office:</strong> {movie.BoxOffice}</p>
                        </div>

                        <div className="vertical-line"></div>

                        <div className="ratings-section">
                            {movie.Rated && (
                                <div className="movie-rated" style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                    <div className="rated-box">{movie.Rated}</div>
                                </div>
                            )}

                            {movie.Ratings && movie.Ratings.length > 0 && (
                                <div className="ratings-col">
                                    {movie.Ratings.map((r) => (
                                        <div key={r.Source} className="rating-block">
                                            <div className="rating-source">
                                                {r.Source === "Internet Movie Database" ? "IMDB" : r.Source}
                                            </div>
                                            <div className="rating-value">{r.Value}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="details-section">
                        <p className="meta">{movie.Runtime} | {movie.Genre}</p>
                        <div className="horizontal-line"></div>

                        <h2 className="title-plot">Plot</h2>

                        <p
                            className={`plot ${isHidden ? "hidden" : "visible"}`}
                            onClick={() => setIsHidden(!isHidden)}
                        >
                            {isHidden ? (
                                <span className="hidden-text"></span>
                            ) : (
                                movie.Plot
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TitlePage;
