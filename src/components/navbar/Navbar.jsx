//make a naviagation bar
import React from 'react';
import { Link } from 'react-router-dom';
import About from './about/About';
import Searchbar from './searchbar/searchbar';

import './Navbar.css';
import { useNavigate } from 'react-router-dom';
const Navbar = () => {

    const navigate = useNavigate();

    return (
        <nav className='navbar'>
            <div className="nav-bar-logo-container" onClick={() => {
                navigate('/');
            }}>
                <div className="nav-bar-logo" >
                    <p>YMDB</p>
                </div>
            </div>
            {/* div about container that will have about section in seperate file */}

            <div className="nav-bar-search-container">
                <Searchbar />
            </div>
            <div className="nav-bar-favorites-container" onClick={() => {
                navigate('/favorites');
            }}>
                <h2>
                    Favorites
                </h2>
            </div>
            {/* signup */}

            <div className="nav-bar-about-container">
                <About />
            </div>

        </nav >
    );
}
export default Navbar;