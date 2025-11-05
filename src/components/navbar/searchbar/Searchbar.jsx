//search bar
import React, { useState, useEffect, useRef } from "react";
import { useSearch } from "../../../utils/useSearch";
import Suggestedresults from "./suggestedresults/Suggestedresults";
import './Searchbar.css';
const Searchbar = ({ onSearch }) => {
    const [query, setQuery] = useState('');
    const [typeshow, setTypeShow] = useState(false);
    const [type, setType] = useState(""); // default = All
    const results = useSearch({ s: query, type });

    const wrapperRef = useRef(null);

    console.log((results));




    const handleInputChange = (e) => {
        setQuery(e.target.value);
    };
    const handleSearch = () => {
        onSearch(query);
    };
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };



    const options = [
        { label: "All", value: "" },
        { label: "Movie", value: "Movie" },
        { label: "Series", value: "Series" },
        { label: "Episode", value: "Episode" },
    ];

    const handleClick = (value) => {
        setType(value);
        setTypeShow(false); // close menu after selecting
    };

    // Close menu if clicked outside
    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setTypeShow(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);






    return (
        <>
            <div className='search-bar-container'>
                <div className='search-type' onClick={() => setTypeShow(!typeshow)} ref={wrapperRef}>
                    {(type || "All") + " "}{typeshow ? "▲" : "▼"}

                    {/* Dropdown overlay */}
                    <div className="type-selector-wrapper" >
                        <div className={`type-selector${typeshow ? true : false}`}>
                            {options.map((opt) => (
                                <div
                                    key={opt.value}
                                    className="type-btn"
                                    onClick={() => handleClick(opt.value)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyPress={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            handleClick(opt.value);
                                        }
                                    }}
                                >
                                    {opt.label}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <input
                    className='navbar-search-input'
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    onKeyPress={handleKeyPress}
                    placeholder="Search movies..."
                />

                <div className='search-icon' onClick={handleSearch}>🔍</div>
            </div>
            <Suggestedresults results={results} query={query} type={type} />

        </>
    );
}
export default Searchbar;