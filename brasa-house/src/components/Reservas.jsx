import React, { useState } from 'react';

const Reservas = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);

  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    personas: '2',
    hora: '',
    ocasion: '',
    mensaje: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedDate) {
      alert("Por favor selecciona una fecha");
      return;
    }
    alert(`✅ Reserva confirmada para el ${selectedDate}`);
  };

  const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

  const getDaysInMonth = () => {
    const days = [];
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    // Días vacíos al inicio
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const fullDate = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      days.push({ day, fullDate });
    }
    return days;
  };

  const days = getDaysInMonth();

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  return (
    <section className="section" style={{ backgroundColor: '#0f0f0f', paddingTop: '120px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>
        <h2 className="section-title">Reserva tu <span>Mesa</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '70px' }}>
          
          {/* Calendario */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <button onClick={prevMonth} style={{ background: 'none', border: 'none', color: '#F7B41A', fontSize: '1.8rem', cursor: 'pointer' }}>←</button>
              <h3 style={{ color: '#F7B41A' }}>{monthNames[currentMonth]} {currentYear}</h3>
              <button onClick={nextMonth} style={{ background: 'none', border: 'none', color: '#F7B41A', fontSize: '1.8rem', cursor: 'pointer' }}>→</button>
            </div>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(7, 1fr)', 
              gap: '8px',
              textAlign: 'center'
            }}>
              {['D','L','M','M','J','V','S'].map((d, i) => (
                <div key={i} style={{ color: '#666', fontSize: '0.95rem', padding: '8px 0' }}>{d}</div>
              ))}

              {days.map((date, index) => (
                date ? (
                  <div
                    key={index}
                    onClick={() => setSelectedDate(date.fullDate)}
                    style={{
                      padding: '16px 8px',
                      backgroundColor: selectedDate === date.fullDate ? '#F7B41A' : '#1f1f1f',
                      color: selectedDate === date.fullDate ? '#000' : '#fff',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      transition: '0.3s',
                      border: selectedDate === date.fullDate ? '2px solid #fff' : 'none'
                    }}
                  >
                    {date.day}
                  </div>
                ) : <div key={index}></div>
              ))}
            </div>

            {selectedDate && (
              <p style={{ marginTop: '25px', color: '#F7B41A', fontWeight: '600', fontSize: '1.1rem' }}>
                ✓ Fecha seleccionada: {new Date(selectedDate).toLocaleDateString('es-ES', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long' 
                })}
              </p>
            )}
          </div>

          {/* Formulario */}
          <div>
            <form onSubmit={handleSubmit} style={{ background: '#1a1a1a', padding: '40px', borderRadius: '16px' }}>
              <input type="text" name="nombre" placeholder="Nombre completo" required onChange={handleChange} style={inputStyle} />
              <input type="tel" name="telefono" placeholder="Teléfono / WhatsApp" required onChange={handleChange} style={inputStyle} />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <select name="personas" onChange={handleChange} style={inputStyle}>
                  <option value="2">2 personas</option>
                  <option value="3">3 personas</option>
                  <option value="4">4 personas</option>
                  <option value="5">5 personas</option>
                </select>
                <select name="hora" required onChange={handleChange} style={inputStyle}>
                  <option value="">Hora</option>
                  <option value="12:30">12:30 PM</option>
                  <option value="13:30">1:30 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="21:00">9:00 PM</option>
                </select>
              </div>

              <select name="ocasion" onChange={handleChange} style={inputStyle}>
                <option value="">Tipo de ocasión</option>
                <option value="cumpleanos">Cumpleaños</option>
                <option value="aniversario">Aniversario</option>
                <option value="negocios">Negocios</option>
              </select>

              <textarea name="mensaje" placeholder="Notas especiales..." onChange={handleChange} style={{...inputStyle, height: '110px'}} />

              <button type="submit" className="btn-primary" style={{width: '100%', padding: '18px', fontSize: '1.35rem', marginTop: '25px'}}>
                Confirmar Reserva
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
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

export default Reservas;