import React, { useState } from 'react';

const Admin = () => {
  const [reservas, setReservas] = useState([
    { id: 1, nombre: "Juan Pérez", fecha: "2026-07-10", hora: "20:00", personas: 4, estado: "Confirmada" },
    { id: 2, nombre: "María López", fecha: "2026-07-12", hora: "13:30", personas: 2, estado: "Pendiente" },
    { id: 3, nombre: "Carlos Ruiz", fecha: "2026-07-15", hora: "21:00", personas: 6, estado: "Confirmada" },
    { id: 4, nombre: "Ana García", fecha: "2026-07-18", hora: "19:30", personas: 3, estado: "Pendiente" },
  ]);

  const [mesas, setMesas] = useState([
    { id: 1, numero: "Mesa 1", capacidad: 4, estado: "Disponible" },
    { id: 2, numero: "Mesa 2", capacidad: 6, estado: "Ocupada" },
    { id: 3, numero: "Mesa 3", capacidad: 2, estado: "Disponible" },
    { id: 4, numero: "Mesa 4", capacidad: 4, estado: "Disponible" },
  ]);

  const cambiarEstadoReserva = (id) => {
    setReservas(reservas.map(res => 
      res.id === id ? { ...res, estado: res.estado === 'Confirmada' ? 'Pendiente' : 'Confirmada' } : res
    ));
  };

  const cambiarEstadoMesa = (id) => {
    setMesas(mesas.map(mesa => 
      mesa.id === id ? { ...mesa, estado: mesa.estado === 'Disponible' ? 'Ocupada' : 'Disponible' } : mesa
    ));
  };

  return (
    <div style={{ padding: '30px', backgroundColor: '#0a0a0a', minHeight: '100vh', color: '#fff' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <h1 style={{ color: '#F7B41A', marginBottom: '10px' }}>Panel Administrativo</h1>
        <p style={{ color: '#aaa', marginBottom: '40px' }}>Brasa House - Gestión de Reservas</p>

        {/* Tarjetas de Resumen */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '50px' }}>
          <div style={{ background: '#1f1f1f', padding: '25px', borderRadius: '12px', textAlign: 'center' }}>
            <h3>Reservas Hoy</h3>
            <h2 style={{ color: '#F7B41A', fontSize: '3rem' }}>12</h2>
          </div>
          <div style={{ background: '#1f1f1f', padding: '25px', borderRadius: '12px', textAlign: 'center' }}>
            <h3>Mesas Ocupadas</h3>
            <h2 style={{ color: '#F7B41A', fontSize: '3rem' }}>18 / 30</h2>
          </div>
          <div style={{ background: '#1f1f1f', padding: '25px', borderRadius: '12px', textAlign: 'center' }}>
            <h3>Clientes Esta Semana</h3>
            <h2 style={{ color: '#F7B41A', fontSize: '3rem' }}>87</h2>
          </div>
        </div>

        {/* Gestión de Reservas */}
        <h2 style={{ marginBottom: '20px', color: '#F7B41A' }}>Gestión de Reservas</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#1a1a1a', marginBottom: '60px', borderRadius: '12px', overflow: 'hidden' }}>
          <thead>
            <tr style={{ background: '#222' }}>
              <th style={{ padding: '18px', textAlign: 'left' }}>Cliente</th>
              <th style={{ padding: '18px', textAlign: 'left' }}>Fecha</th>
              <th style={{ padding: '18px', textAlign: 'left' }}>Hora</th>
              <th style={{ padding: '18px', textAlign: 'left' }}>Personas</th>
              <th style={{ padding: '18px', textAlign: 'left' }}>Estado</th>
              <th style={{ padding: '18px', textAlign: 'center' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {reservas.map(res => (
              <tr key={res.id} style={{ borderBottom: '1px solid #333' }}>
                <td style={{ padding: '18px' }}>{res.nombre}</td>
                <td style={{ padding: '18px' }}>{res.fecha}</td>
                <td style={{ padding: '18px' }}>{res.hora}</td>
                <td style={{ padding: '18px' }}>{res.personas}</td>
                <td style={{ padding: '18px' }}>
                  <span style={{ 
                    padding: '8px 18px', 
                    borderRadius: '20px', 
                    background: res.estado === 'Confirmada' ? '#4ade80' : '#fbbf24',
                    color: 'black',
                    fontWeight: 'bold'
                  }}>
                    {res.estado}
                  </span>
                </td>
                <td style={{ padding: '18px', textAlign: 'center' }}>
                  <button 
                    onClick={() => cambiarEstadoReserva(res.id)}
                    style={{ 
                      background: '#F7B41A', 
                      color: 'black', 
                      border: 'none', 
                      padding: '10px 20px', 
                      borderRadius: '8px', 
                      cursor: 'pointer',
                      fontWeight: '700',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => { e.target.style.background = '#fff'; e.target.style.transform = 'scale(1.08)'; }}
                    onMouseOut={(e) => { e.target.style.background = '#F7B41A'; e.target.style.transform = 'scale(1)'; }}
                  >
                    Cambiar Estado
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Gestión de Mesas */}
        <h2 style={{ marginBottom: '20px', color: '#F7B41A' }}>Gestión de Mesas</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#1a1a1a', borderRadius: '12px', overflow: 'hidden' }}>
          <thead>
            <tr style={{ background: '#222' }}>
              <th style={{ padding: '18px', textAlign: 'left' }}>Mesa</th>
              <th style={{ padding: '18px', textAlign: 'left' }}>Capacidad</th>
              <th style={{ padding: '18px', textAlign: 'left' }}>Estado</th>
              <th style={{ padding: '18px', textAlign: 'center' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {mesas.map(mesa => (
              <tr key={mesa.id} style={{ borderBottom: '1px solid #333' }}>
                <td style={{ padding: '18px' }}>{mesa.numero}</td>
                <td style={{ padding: '18px' }}>{mesa.capacidad} personas</td>
                <td style={{ padding: '18px' }}>
                  <span style={{ 
                    padding: '8px 18px', 
                    borderRadius: '20px', 
                    background: mesa.estado === 'Disponible' ? '#4ade80' : '#ef4444',
                    color: 'black',
                    fontWeight: 'bold'
                  }}>
                    {mesa.estado}
                  </span>
                </td>
                <td style={{ padding: '18px', textAlign: 'center' }}>
                  <button 
                    onClick={() => cambiarEstadoMesa(mesa.id)}
                    style={{ 
                      background: '#F7B41A', 
                      color: 'black', 
                      border: 'none', 
                      padding: '10px 20px', 
                      borderRadius: '8px', 
                      cursor: 'pointer',
                      fontWeight: '700',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => { e.target.style.background = '#fff'; e.target.style.transform = 'scale(1.08)'; }}
                    onMouseOut={(e) => { e.target.style.background = '#F7B41A'; e.target.style.transform = 'scale(1)'; }}
                  >
                    Cambiar Estado
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;