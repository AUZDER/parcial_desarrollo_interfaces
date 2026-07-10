import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import PlatosDestacados from './components/PlatosDestacados';
import Promociones from './components/Promociones';
import Reservas from './components/Reservas';
import Admin from './components/Admin';
import Login from './components/Login';        // ← Agrega esta línea
import Footer from './components/Footer';
import Menu from './components/Menu';     // ← Agrega esta línea
import './index.css';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/reservas" element={<Reservas />} />
        <Route path="/" element={
          <>
            <Hero />
            <PlatosDestacados />
            <Promociones />
          </>
        } />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;