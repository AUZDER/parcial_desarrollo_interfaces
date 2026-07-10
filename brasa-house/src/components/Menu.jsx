import React from 'react';

const Menu = () => {
  return (
    <div style={{ padding: '100px 40px 80px', backgroundColor: '#0a0a0a', color: '#fff' }}>
      <h1 style={{ textAlign: 'center', color: '#F7B41A', marginBottom: '80px', fontSize: '3.2rem' }}>Nuestro Menú</h1>

      {/* Combos en Parrilla */}
      <div style={{ marginBottom: '90px' }}>
        <h2 style={{ color: '#F7B41A', marginBottom: '40px', textAlign: 'left', fontSize: '2.4rem' }}>Combos en Parrilla</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
          {[
            { nombre: "Parrillada Mixta para 2", desc: "Mejores cortes, chorizo y vegetales a la brasa", precio: "119.90", img: "https://picsum.photos/id/1080/600/400" },
            { nombre: "Bife de Chorizo 300g", desc: "Jugoso y tierno, con marcado perfecto", precio: "49.90", img: "https://picsum.photos/id/201/600/400" },
            { nombre: "Tomahawk Steak 950g", desc: "Corte premium con hueso, intenso sabor ahumado", precio: "89.90", img: "https://picsum.photos/id/292/600/400" },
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
            { nombre: "Costillas BBQ + Chorizo", desc: "Tiernas costillas glaseadas con chorizo y papas fritas", precio: "32.90", img: "https://picsum.photos/id/870/600/400" },
            { nombre: "Bife a la Parrilla", desc: "Jugoso corte grillado con papitas doradas y salsa criolla", precio: "28.90", img: "https://picsum.photos/id/201/600/400" },
            { nombre: "Parrilla Clásica", desc: "Mix de carnes, chorizos y vegetales grillados con salsas", precio: "29.90", img: "https://picsum.photos/id/1080/600/400" },
            { nombre: "Pollo a la Parrilla", desc: "Pechuga jugosa con hierbas", precio: "26.90", img: "https://picsum.photos/id/133/600/400" },
            { nombre: "Churrasco de Res", desc: "Corte fino y tierno", precio: "24.90", img: "https://picsum.photos/id/292/600/400" },
            { nombre: "Bife de Cerdo", desc: "Con salsa criolla", precio: "27.90", img: "https://picsum.photos/id/669/600/400" },
            { nombre: "Anticuchos de Res", desc: "3 unidades con papas", precio: "22.90", img: "https://picsum.photos/id/106/600/400" },
            { nombre: "Chorizo Parrillero", desc: "Con chimichurri", precio: "23.90", img: "https://picsum.photos/id/201/600/400" },
            { nombre: "Filete de Pescado a la Parrilla", desc: "Con limón y hierbas", precio: "28.90", img: "https://picsum.photos/id/431/600/400" },
            { nombre: "Brochetas Mixtas", desc: "Res, pollo y vegetales", precio: "25.90", img: "https://picsum.photos/id/1080/600/400" },
            { nombre: "Alitas BBQ", desc: "10 unidades", precio: "24.90", img: "https://picsum.photos/id/870/600/400" },
            { nombre: "Salchicha Parrillera", desc: "Kilométrica", precio: "22.90", img: "https://picsum.photos/id/292/600/400" },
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