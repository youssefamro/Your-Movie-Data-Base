//blank homepage for now
import Navbar from "../components/navbar/Navbar";
import RotatingBanner from "../components/rotatingBanner/RotatingBanner";
import "./Home.css";
import { getfavoriteSeries } from "../utils/fav";
import { useNavigate } from "react-router-dom";
export default function Home() {
    const results = getfavoriteSeries(5);
    const navigate = useNavigate();
    return (
        <>
            <div className="Home-page">
                <div className="Recently-Viewed-Banner">
                    <h1
                        style={{
                            color: "azure",       // text color
                            fontSize: "36px",       // size of the text
                            fontWeight: "bold",     // thickness (normal, bold, 500, etc.)
                            padding: "20px 0 0 20px", // margin around the text (top, right, bottom, left)
                        }}
                    >
                        Recently Viewed
                    </h1>

                    <RotatingBanner />
                </div>
                <h1
                    style={{
                        color: "azure",       // text color
                        fontSize: "36px",       // size of the text
                        fontWeight: "bold",     // thickness (normal, bold, 500, etc.)
                        padding: "20px 0 0 20px", // margin around the text (top, right, bottom, left)
                    }}
                >
                    My favorite Series
                </h1>
                <div className="homefav-series-list">
                    {results.length ? (
                        <div className="homefav-results">
                            {results.map((item, i) => (
                                <div
                                    key={i}
                                    className="homefav-row"
                                    onClick={() => navigate(`/title/${item.imdbID}`)}
                                >
                                    <img
                                        src={item.Poster}
                                        alt={item.Title}
                                        className="homefav-poster"
                                    />
                                    <div className="homefav-info">
                                        <h2 className="homefav-title">{item.Title}</h2>
                                        <div className="homefav-meta">
                                            <span className="homefav-year">{item.Year}</span>
                                            <span className="homefav-type">{item.Type}</span>
                                            <span className="homefav-rating">⭐ {item.imdbRating}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="homefav-no-results">
                            Try adding some series to your favorites!
                        </div>
                    )}
                </div>

            </div>
        </>
    );
}