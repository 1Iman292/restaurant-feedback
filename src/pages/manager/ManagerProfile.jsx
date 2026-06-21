import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getManagerSession, clearManagerSession } from '../../data/mockData';

export default function ManagerProfile() {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const s = getManagerSession();
    if (!s) {
      navigate('/manager/login');
    } else {
      setSession(s);
    }
    setChecked(true);
  }, [navigate]);

  const handleLogout = () => {
    clearManagerSession();
    navigate('/');
  };

  if (!checked || !session) return null;

  return (
    <div style={{ minHeight: '100vh', background: '#0D0D0D', position: 'relative', overflowX: 'hidden', paddingBottom: 40 }}>

      <div style={{ position: 'fixed', top: -150, right: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,140,30,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ padding: '24px 16px 0', position: 'relative', zIndex: 1, maxWidth: 500, margin: '0 auto' }}>
        <button onClick={() => navigate('/manager')} style={{
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 12, padding: '8px 14px', color: 'rgba(255,255,255,0.6)',
          fontSize: 12, fontWeight: 600, cursor: 'pointer', marginBottom: 24,
        }}>← Назад</button>

        <div style={{
          background: 'linear-gradient(135deg, rgba(255,140,30,0.1), rgba(255,140,30,0.02))',
          border: '1px solid rgba(255,140,30,0.2)', borderRadius: 24, padding: 28, textAlign: 'center', marginBottom: 16,
        }}>
          <img
            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face&q=90"
            alt={session.name}
            style={{
              width: 90, height: 90, borderRadius: '50%', objectFit: 'cover',
              border: '3px solid rgba(255,140,30,0.4)', margin: '0 auto 16px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
            }}
          />
          <h2 style={{ color: 'white', fontSize: 20, fontWeight: 800, marginBottom: 4 }}>{session.name}</h2>
          <div style={{
            display: 'inline-block', background: 'rgba(255,140,30,0.15)', color: '#FF8C1E',
            borderRadius: 20, padding: '5px 14px', fontSize: 12, fontWeight: 700,
          }}>{session.role}</div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 18, marginBottom: 16 }}>
          <h3 style={{ color: 'white', fontSize: 13, fontWeight: 700, marginBottom: 14 }}>📋 Информация</h3>
          {[
            { label: 'Email', value: session.email, icon: '✉️' },
            { label: 'Ресторан', value: 'SmartServe Premium', icon: '🍽' },
            { label: 'Дата начала работы', value: '12 марта 2024', icon: '📅' },
            { label: 'Статус', value: 'Активен', icon: '🟢' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              <div>
                <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10 }}>{item.label}</div>
                <div style={{ color: 'white', fontSize: 13, fontWeight: 600 }}>{item.value}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
          <div style={{ background: 'rgba(46,204,113,0.08)', border: '1px solid rgba(46,204,113,0.2)', borderRadius: 16, padding: 16, textAlign: 'center' }}>
            <div style={{ color: 'white', fontSize: 22, fontWeight: 800 }}>156</div>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, marginTop: 4 }}>Решено инцидентов</div>
          </div>
          <div style={{ background: 'rgba(255,140,30,0.08)', border: '1px solid rgba(255,140,30,0.2)', borderRadius: 16, padding: 16, textAlign: 'center' }}>
            <div style={{ color: 'white', fontSize: 22, fontWeight: 800 }}>4.7</div>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, marginTop: 4 }}>Оценка работы</div>
          </div>
        </div>

        <button onClick={handleLogout} style={{
          width: '100%', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
          borderRadius: 16, padding: 15, color: '#EF4444', fontSize: 14, fontWeight: 700, cursor: 'pointer',
        }}>Выйти из аккаунта</button>
      </div>
    </div>
  );
}