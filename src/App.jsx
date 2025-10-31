import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Home from "./Pages/Home"
import PlanetPage from "./Pages/Planetpage"
import "./App.css"

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/planet/:name" element={<PlanetPage />} />
      </Routes>
      </BrowserRouter>
  )
}

export default App
