import React from 'react';
import parrilladaMixta from '../assets/img/parrillada_mixta_para_2.jpg';
import bifeChorizo from '../assets/img/bife_de_chorizo_300g.jpg';
import tomahawk from '../assets/img/tomahawk_steak_950g.jpg';

import costillas from '../assets/img/costillas_bbq_+_chorizo.png';
import bifeParrilla from '../assets/img/bife_a_la_parrilla.png';
import parrillaClasica from '../assets/img/parrilla_clasica.png';

import polloParrilla from '../assets/img/pollo_a_la_parrilla.png';
import churrascoRes from '../assets/img/churrasco_de_res.png';
import bifeCerdo from '../assets/img/bife_de_cerdo.png';
import anticuchosRes from '../assets/img/anticuchos_de_res.png';
import chorizoParrillero from '../assets/img/chorizo_parrillero.png';
import filetePescado from '../assets/img/filete_de_pescado_a_la_parrilla.png';
import brochetasMixtas from '../assets/img/brochetas_mixtas.png';
import alitasBBQ from '../assets/img/alitas_bbq.png';
import salchichaParrillera from '../assets/img/salchicha_parrillera.png';

const Menu = () => {
  return (
    <div style={{ padding: '100px 40px 80px', backgroundColor: '#0a0a0a', color: '#fff' }}>
      <h1 style={{ textAlign: 'center', color: '#F7B41A', marginBottom: '80px', fontSize: '3.2rem' }}>Nuestro Menú</h1>

      {/* Combos en Parrilla */}
      <div style={{ marginBottom: '90px' }}>
        <h2 style={{ color: '#F7B41A', marginBottom: '40px', textAlign: 'left', fontSize: '2.4rem' }}>Combos en Parrilla</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
          {[
  {
    nombre: "Parrillada Mixta para 2",
    desc: "Mejores cortes, chorizo y vegetales a la brasa",
    precio: "119.90",
    img: parrilladaMixta,
  },
  {
    nombre: "Bife de Chorizo 300g",
    desc: "Jugoso y tierno, con marcado perfecto",
    precio: "49.90",
    img: bifeChorizo,
  },
  {
    nombre: "Tomahawk Steak 950g",
    desc: "Corte premium con hueso, intenso sabor ahumado",
    precio: "89.90",
    img: tomahawk,
  },
].map((plato, index) => (
            <div key={index} style={{ background: '#1a1a1a', borderRadius: '12px', overflow: 'hidden' }}>
              <img 
                src={plato.img} 
                alt={plato.nombre} 
                style={{ width: '100%', height: '280px', objectFit: 'cover' }} 
              />
              <div style={{ padding: '20px' }}>
                <h3 style={{ marginBottom: '8px' }}>{plato.nombre}</h3>
                <p style={{ color: '#aaa', marginBottom: '15px' }}>{plato.desc}</p>
                <span style={{ color: '#F7B41A', fontSize: '1.6rem', fontWeight: '700' }}>S/ {plato.precio}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Platos Principales */}
      <div>
        <h2 style={{ color: '#F7B41A', marginBottom: '40px', textAlign: 'left', fontSize: '2.4rem' }}>Platos Principales</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
          {[
  {
    nombre: "Costillas BBQ + Chorizo",
    desc: "Tiernas costillas glaseadas con chorizo y papas fritas",
    precio: "32.90",
    img: costillas,
  },
  {
    nombre: "Bife a la Parrilla",
    desc: "Jugoso corte grillado con papitas doradas y salsa criolla",
    precio: "28.90",
    img: bifeParrilla,
  },
  {
    nombre: "Parrilla Clásica",
    desc: "Mix de carnes, chorizos y vegetales grillados con salsas",
    precio: "29.90",
    img: parrillaClasica,
  },
  {
    nombre: "Pollo a la Parrilla",
    desc: "Pechuga jugosa con hierbas",
    precio: "26.90",
    img: polloParrilla,
  },
  {
    nombre: "Churrasco de Res",
    desc: "Corte fino y tierno",
    precio: "24.90",
    img: churrascoRes,
  },
  {
    nombre: "Bife de Cerdo",
    desc: "Con salsa criolla",
    precio: "27.90",
    img: bifeCerdo,
  },
  {
    nombre: "Anticuchos de Res",
    desc: "3 unidades con papas",
    precio: "22.90",
    img: anticuchosRes,
  },
  {
    nombre: "Chorizo Parrillero",
    desc: "Con chimichurri",
    precio: "23.90",
    img: chorizoParrillero,
  },
  {
    nombre: "Filete de Pescado a la Parrilla",
    desc: "Con limón y hierbas",
    precio: "28.90",
    img: filetePescado,
  },
  {
    nombre: "Brochetas Mixtas",
    desc: "Res, pollo y vegetales",
    precio: "25.90",
    img: brochetasMixtas,
  },
  {
    nombre: "Alitas BBQ",
    desc: "10 unidades",
    precio: "24.90",
    img: alitasBBQ,
  },
  {
    nombre: "Salchicha Parrillera",
    desc: "Kilométrica",
    precio: "22.90",
    img: salchichaParrillera,
  },
].map((plato, index) => (
            <div key={index} style={{ background: '#1a1a1a', borderRadius: '12px', overflow: 'hidden' }}>
              <img 
                src={plato.img} 
                alt={plato.nombre} 
                style={{ width: '100%', height: '280px', objectFit: 'cover' }} 
              />
              <div style={{ padding: '20px' }}>
                <h3 style={{ marginBottom: '8px' }}>{plato.nombre}</h3>
                <p style={{ color: '#aaa', marginBottom: '15px' }}>{plato.desc}</p>
                <span style={{ color: '#F7B41A', fontSize: '1.6rem', fontWeight: '700' }}>S/ {plato.precio}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;