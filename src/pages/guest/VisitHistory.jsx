import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { mockVisits, getGuestSession, clearGuestSession } from '../../data/mockData';

const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);

export default function VisitHistory() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [guestName, setGuestName] = useState(null);

  useEffect(() => {
    const name = getGuestSession();
    if (!name) {
      navigate('/login');
    } else {
      setGuestName(name);
    }
  }, [navigate]);

  const handleLogout = () => {
    clearGuestSession();
    navigate('/');
  };

  if (!guestName) return null;

  return (
    <div style={{ minHeight: '100vh', background: '#0D0D0D', paddingBottom: 60, position: 'relative' }}>

      <div style={{ position: 'fixed', top: -200, right: -100, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,140,30,0.06) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0, filter: 'blur(60px)' }} />

      <div style={{ position: 'fixed', top: 20, left: 20, zIndex: 100 }}>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} style={{
          width: 44, height: 44, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4,
        }}>
          <span style={{ display: 'block', width: 20, height: 2, background: 'white', borderRadius: 2, transition: 'transform 0.3s', transform: isMenuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none' }} />
          <span style={{ display: 'block', width: 20, height: 2, background: 'white', borderRadius: 2, transition: 'opacity 0.3s', opacity: isMenuOpen ? 0 : 1 }} />
          <span style={{ display: 'block', width: 20, height: 2, background: 'white', borderRadius: 2, transition: 'transform 0.3s', transform: isMenuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }} />
        </button>
        {isMenuOpen && (
          <div style={{
            position: 'absolute', top: 56, left: 0, minWidth: 180,
            background: 'rgba(20,20,20,0.97)', backdropFilter: 'blur(30px)',
            border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 6,
            boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
          }}>
            {[{label:'Главная',path:'/'},{label:'Оценка',path:'/rating'},{label:'Чек',path:'/check'},{label:'История',path:'/history'}].map(item => (
              <button key={item.path} onClick={() => { navigate(item.path); setIsMenuOpen(false); }} style={{
                display: 'block', width: '100%', padding: '12px 16px',
                background: 'transparent', border: 'none',
                color: 'rgba(255,255,255,0.6)', fontSize: 14,
                textAlign: 'left', cursor: 'pointer', borderRadius: 10,
              }}>{item.label}</button>
            ))}
          </div>
        )}
      </div>

      <div style={{ padding: '80px 24px 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{
          width: 56, height: 56, borderRadius: '50%', margin: '0 auto 12px',
          background: 'linear-gradient(135deg, rgba(255,140,30,0.2), rgba(255,140,30,0.05))',
          border: '1px solid rgba(255,140,30,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
        }}>👤</div>
        <h1 style={{ color: 'white', fontSize: 20, fontWeight: 800 }}>Привет, {guestName}!</h1>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13, marginTop: 4 }}>Ваши прошлые посещения</p>
      </div>

      <div style={{ padding: '0 20px', maxWidth: 480, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14, position: 'relative', zIndex: 1 }}>
        {mockVisits.map(visit => (
          <div key={visit.id} style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div>
                <div style={{ color: 'white', fontWeight: 700, fontSize: 15 }}>{visit.date}</div>
                <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, marginTop: 2 }}>{visit.table} • Официант: {visit.waiter}</div>
              </div>
              <div style={{ color: '#FF8C1E', fontSize: 18, fontWeight: 700 }}>{stars(visit.rating)}</div>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginBottom: 12 }}>{visit.comment}</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {visit.tags.map(tag => (
                <span key={tag} style={{ background: 'rgba(255,140,30,0.1)', color: '#FF8C1E', borderRadius: 20, padding: '4px 12px', fontSize: 11, fontWeight: 600 }}>{tag}</span>
              ))}
            </div>
          </div>
        ))}

        <button onClick={handleLogout} style={{
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 16, padding: 14, color: 'rgba(255,255,255,0.4)', fontSize: 13, fontWeight: 600, cursor: 'pointer', marginTop: 8,
        }}>Выйти</button>
      </div>
    </div>
  );
}