// 🟡 search page component
import React from 'react';
import { useParams } from 'react-router-dom';
import './searchPage.css';
import Navbar from '../../components/navbar/Navbar';
import { useSearch } from '../../utils/useSearch';
import { useSearchParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
export default function SearchPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const query = searchParams.get('s');
    const type = searchParams.get('type');
    const page = searchParams.get('page');

    const results = useSearch({ s: query, type: type, page: page });


    const p = Number(page);
    const max = 100;
    const changePage = (newPage) => {
        // Logic to change page
        navigate(`/search?s=${query}${type ? `&type=${type}` : ''}&page=${newPage}`)
    }

    console.log(results.length);
    return (
        <>
            <Navbar />
            <div className='search-page-body'>
                <h1 className='search-page-title'>Search Page</h1>

                {results.length ? <div className='search-results'>
                    {results.map((item, i) => (
                        <div key={i} className='result-row' onClick={() => navigate(`/title/${item.imdbID}`)}>
                            <img src={item.Poster} alt={item.Title} className='result-poster' />
                            <div className='result-info'>
                                <h2 className='result-title'>{item.Title}</h2>
                                <p className='result-year'>Year: {item.Year}</p>
                                <p className='result-type'>Type: {item.Type}</p>
                            </div>
                        </div>
                    ))}
                </div> :

                    <div>
                        No results found for "{query}"
                    </div>

                }

                <div className="pagination-controls">
                    {/* Back button */}
                    <button
                        className={`pagination-btn ${p === 1 ? 'disabled' : ''}`}
                        onClick={() => p > 1 && changePage(p - 1)}
                    >
                        Back
                    </button>

                    {/* First page + leading dots */}
                    {p > 3 && (
                        <>
                            <button onClick={() => changePage(1)} className="pagination-btn">1</button>
                            <div className="dots">...</div>
                        </>
                    )}

                    {/* Page - 2 */}
                    {p - 2 > 0 && (
                        <button onClick={() => changePage(p - 2)} className="pagination-btn">
                            {p - 2}
                        </button>
                    )}

                    {/* Page - 1 */}
                    {p - 1 > 0 && (
                        <button onClick={() => changePage(p - 1)} className="pagination-btn">
                            {p - 1}
                        </button>
                    )}

                    {/* Current Page */}
                    <button className="pagination-btn active">{p}</button>

                    {/* Page + 1 */}
                    {p + 1 <= max && (
                        <button onClick={() => changePage(p + 1)} className="pagination-btn">
                            {p + 1}
                        </button>
                    )}

                    {/* Page + 2 */}
                    {p + 2 <= max && (
                        <button onClick={() => changePage(p + 2)} className="pagination-btn">
                            {p + 2}
                        </button>
                    )}

                    {/* Trailing dots + last page */}
                    {p < max - 3 && (
                        <>
                            <div className="dots">...</div>
                            <button onClick={() => changePage(max)} className="pagination-btn">{max}</button>
                        </>
                    )}

                    {/* Next button */}
                    <button
                        className={`pagination-btn ${p === max ? 'disabled' : ''}`}
                        onClick={() => changePage(p + 1)}
                    >
                        Next
                    </button>
                </div>


            </div>


        </>
    );
}
