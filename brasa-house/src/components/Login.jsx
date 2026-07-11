import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Credenciales de prueba (puedes cambiarlas)
    if (credentials.username === "admin" && credentials.password === "1234") {
      navigate('/admin');
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0a0a0a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#1a1a1a',
        padding: '50px 40px',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '420px',
        textAlign: 'center'
      }}>
        <h1 style={{ color: '#F7B41A', marginBottom: '10px' }}>Brasa House</h1>
        <p style={{ color: '#aaa', marginBottom: '40px' }}>Panel Administrativo</p>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            name="username"
            placeholder="Usuario (admin)"
            value={credentials.username}
            onChange={handleChange}
            style={inputStyle}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Contraseña (1234)"
            value={credentials.password}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          {error && <p style={{ color: 'red', margin: '10px 0' }}>{error}</p>}

          <button 
            type="submit"
            style={{
              width: '100%',
              padding: '16px',
              backgroundColor: '#F7B41A',
              color: 'black',
              border: 'none',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: '700',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            Iniciar Sesión
          </button>
        </form>

        <p style={{ marginTop: '30px', color: '#666', fontSize: '0.9rem' }}>
          Usuario: <strong>admin</strong> | Contraseña: <strong>1234</strong>
        </p>
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '16px',
  marginBottom: '18px',
  borderRadius: '10px',
  border: 'none',
  backgroundColor: '#252525',
  color: 'white',
  fontSize: '1.05rem'
};

export default Login;