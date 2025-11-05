import React from "react"
import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import TitlePage from "./pages/titlepage/TitlePage"
import Navbar from "./components/navbar/Navbar"
import SearchPage from "./pages/searchpage/searchpage"
import FavoritePage from "./pages/FavoritePage/FavoritePage"
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<>


          <Navbar /><Home /></>} />

        <Route path="/title/:imdbID" element={<TitlePage />} />
        <Route path="/search" element={<><SearchPage /></>} />
        <Route path="/favorites" element={<><FavoritePage /></>} />
      </Routes>
    </Router>
  )
}