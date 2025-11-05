
import React from 'react';
import { useState } from 'react';

import './About.css';
const About = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className='about-container' onClick={() => setIsOpen(true)}>
                <h2>About</h2>

            </div>
            <aside className={`about-Menu ${isOpen ? "show" : ""}`}>
                <div className='about-close-box' onClick={() => setIsOpen(false)}>Close</div>
                <p className='about-text'>
                    This is a simple movie database application built with React. It
                    allows users to browse and search for movies, view details about each
                    movie, and manage a list of favorite movies.
                </p>
            </aside>
        </>
    );
}
export default About; 