import React from "react";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Favourites from "./pages/Favourites";
import Details from "./pages/Details";

const App = () => {
  return (
    <div className="min-h-screen p-8 bg-white text-gray-600 text-lg">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/recipe-items/:id" element={<Details />} />
      </Routes>
    </div>
  );
};

export default App;
