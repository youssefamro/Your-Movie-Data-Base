import React from "react";
import "./rotatingBanner.css";
import { getFirstNSeries } from "../../utils/cache";
import { useNavigate } from "react-router-dom";

export default function App() {
    const navigate = useNavigate();
    const seriesList = getFirstNSeries(10);
    const boxes = seriesList.map(series => series.value);

    console.log("Boxes for banner:", boxes.length);
    let extendedBoxes = [];
    // If less than 10, duplicate the list enough times to reach at least 10 items
    const factor = boxes.length < 13 ? Math.ceil(13 / boxes.length) : 1;
    if (boxes.length > 0) {
        extendedBoxes = Array(factor).fill(boxes).flat();
    }
    return (
        <div className="rotating-banner">
            <div className="loop-container">
                <div className="loop-track">

                    {boxes.length > 0 ?

                        extendedBoxes.concat(extendedBoxes).map((item, i) => (
                            <div
                                key={i}
                                className="single-item-loop"
                                onClick={() => navigate(`/title/${item.imdbID}`)}
                            >
                                <img
                                    src={item.Poster}
                                    alt={item.Title}
                                    className="banner-image"
                                />
                            </div>
                        ))

                        :
                        <>
                            <div className="no-series-message">
                                No Recently Viewed Series
                            </div>
                            <div className="no-series-message">
                                No Recently Viewed Series
                            </div>
                            <div className="no-series-message">
                                No Recently Viewed Series
                            </div>
                            <div className="no-series-message">
                                No Recently Viewed Series
                            </div>
                            <div className="no-series-message">
                                No Recently Viewed Series
                            </div>

                        </>
                    }
                </div>
            </div>
        </div>
    );
}
