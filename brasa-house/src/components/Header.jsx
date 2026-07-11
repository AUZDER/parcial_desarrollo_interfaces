import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const irASeccion = (id) => {
  if (window.location.pathname !== "/") {
    window.location.href = `/#${id}`;
    return;
  }

  const seccion = document.getElementById(id);

  if (seccion) {
    seccion.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <header>
      <div className="nav-container">
        <div className="logo">
          <span>Brasa</span> House
        </div>

        <div className="nav-links">
          <Link to="/" onClick={scrollToTop}>Inicio</Link>
          <Link to="/menu">Menú</Link>
          <a href="#promociones" onClick={(e) => { 
            e.preventDefault(); 
            if (window.location.pathname !== '/') {
              window.location.href = '/#promociones';
            } else {
              document.getElementById('promociones').scrollIntoView({ behavior: 'smooth' });
            }
          }}>Promociones</a>
          <a href="#menu" onClick={(e) => { 
            e.preventDefault(); 
            if (window.location.pathname !== '/') {
              window.location.href = '/#menu';
            } else {
              document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
            }
          }}>Platos Destacados</a>
          <a
  href="#contacto"
  onClick={(e) => {
    e.preventDefault();
    irASeccion("contacto");
  }}
>
  Contacto
</a>
          <Link to="/login" className="btn-login">Login</Link>
          <Link to="/reservas" className="btn-reserve">
           Reservar Mesa 
           <span style={{ fontSize: '1.3rem' }}>𓌉◯𓇋</span>
           </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;