
import React from 'react'

import { Routes, Route, Link } from "react-router-dom";
import Navbar from './components/Navbar';
import Home from './components/Home';
import Hiddenplaces from './components/Hiddenplaces';
import Aboutus from './components/Aboutus';
import Footer from './components/Footer';





function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aboutus" element={<Aboutus />} />
        <Route path="/hiddenplaces" element={<Hiddenplaces />} />
        
      </Routes>
      <Footer/>
    </>
  );
}
export default App;