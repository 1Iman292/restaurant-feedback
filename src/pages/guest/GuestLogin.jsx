import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveGuestSession } from '../../data/mockData';

export default function GuestLogin() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = () => {
    if (!name.trim() || !phone.trim()) {
      setError(true);
      setTimeout(() => setError(false), 2500);
      return;
    }
    saveGuestSession(name.trim());
    navigate('/history');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0D0D0D', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, position: 'relative', overflow: 'hidden' }}>

      <div style={{ position: 'fixed', top: -150, right: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,140,30,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 380, position: 'relative', zIndex: 1 }}>

        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 60, height: 60, borderRadius: 18, margin: '0 auto 16px',
            background: 'linear-gradient(135deg, #FF8C1E, #E06800)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
            boxShadow: '0 12px 32px rgba(255,140,30,0.3)',
          }}>👤</div>
          <h2 style={{ color: 'white', fontSize: 20, fontWeight: 800 }}>Ваша история визитов</h2>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13, marginTop: 8 }}>Войдите, чтобы увидеть прошлые посещения</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, fontWeight: 600, marginBottom: 6, display: 'block' }}>Имя</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Ваше имя"
              style={{
                width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 14, padding: '14px 16px', color: 'white', fontSize: 14,
                outline: 'none', boxSizing: 'border-box', fontFamily: 'Inter, sans-serif',
              }}
            />
          </div>

          <div>
            <label style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, fontWeight: 600, marginBottom: 6, display: 'block' }}>Телефон</label>
            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="+7 (___) ___-__-__"
              style={{
                width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 14, padding: '14px 16px', color: 'white', fontSize: 14,
                outline: 'none', boxSizing: 'border-box', fontFamily: 'Inter, sans-serif',
              }}
            />
          </div>

          {error && (
            <div style={{ color: '#EF4444', fontSize: 12, textAlign: 'center', fontWeight: 600 }}>
              ⚠️ Заполните имя и телефон
            </div>
          )}

          <button onClick={handleLogin} style={{
            background: 'linear-gradient(135deg, #FF8C1E, #E06800)', border: 'none', borderRadius: 16,
            padding: '16px 24px', color: 'white', fontSize: 15, fontWeight: 700, cursor: 'pointer',
            boxShadow: '0 8px 32px rgba(255,140,30,0.3)', marginTop: 8,
          }}>Войти →</button>

          <button onClick={() => navigate('/')} style={{
            background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.3)',
            fontSize: 13, cursor: 'pointer', padding: '8px 0',
          }}>← Назад на главную</button>
        </div>
      </div>
    </div>
  );
}