import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { saveManagerCall } from '../../data/mockData';

const items = [
  { name: 'Стейк рибай', price: 2400 },
  { name: 'Салат Цезарь', price: 680 },
  { name: 'Тирамису', price: 420 },
  { name: 'Лимонад', price: 280 },
];

export default function SmartCheck() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [callSent, setCallSent] = useState(false);
  const [reorderSent, setReorderSent] = useState(false);
  const total = items.reduce((s, i) => s + i.price, 0);

  const handleCallManager = () => {
    saveManagerCall('Стол 4');
    setCallSent(true);
    setTimeout(() => setCallSent(false), 4000);
  };

  const handleReorder = () => {
    setReorderSent(true);
    setTimeout(() => setReorderSent(false), 3000);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0D0D0D', paddingBottom: 60, position: 'relative' }}>

      <div style={{ position: 'fixed', top: -200, right: -100, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,140,30,0.06) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0, filter: 'blur(60px)' }} />

      {/* Уведомление о вызове менеджера */}
      {callSent && (
        <div style={{
          position: 'fixed', bottom: 30, left: '50%', transform: 'translateX(-50%)',
          zIndex: 200, background: 'rgba(15,15,15,0.97)', backdropFilter: 'blur(40px)',
          border: '1px solid rgba(255,140,30,0.3)', borderRadius: 18, padding: '16px 28px',
          maxWidth: 340, width: '90%', textAlign: 'center',
          boxShadow: '0 8px 50px rgba(0,0,0,0.9)',
        }}>
          <div style={{ fontSize: 20, marginBottom: 6 }}>👨‍💼</div>
          <p style={{ margin: 0, color: '#FF8C1E', fontSize: 13, fontWeight: 700 }}>Менеджер уже идёт к вам!</p>
          <p style={{ margin: '2px 0 0', color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>Уведомление отправлено</p>
        </div>
      )}

      {/* Уведомление о повторе заказа */}
      {reorderSent && (
        <div style={{
          position: 'fixed', bottom: 30, left: '50%', transform: 'translateX(-50%)',
          zIndex: 200, background: 'rgba(15,15,15,0.97)', backdropFilter: 'blur(40px)',
          border: '1px solid rgba(46,204,113,0.3)', borderRadius: 18, padding: '16px 28px',
          maxWidth: 340, width: '90%', textAlign: 'center',
          boxShadow: '0 8px 50px rgba(0,0,0,0.9)',
        }}>
          <div style={{ fontSize: 20, marginBottom: 6 }}>🔄</div>
          <p style={{ margin: 0, color: '#2ECC71', fontSize: 13, fontWeight: 700 }}>Заказ отправлен на кухню!</p>
          <p style={{ margin: '2px 0 0', color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>То же самое скоро принесут</p>
        </div>
      )}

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
        <div style={{ fontSize: 36, marginBottom: 8 }}>🧾</div>
        <h1 style={{ color: 'white', fontSize: 22, fontWeight: 800 }}>Ваш чек</h1>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13, marginTop: 4 }}>Стол 4 • 17 июня • 20:15</p>
      </div>

      <div style={{ padding: '0 20px', maxWidth: 480, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14, position: 'relative', zIndex: 1 }}>
        <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 20 }}>
          {items.map((item, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < items.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
              <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>{item.name}</span>
              <span style={{ fontWeight: 700, color: 'white' }}>{item.price} ₽</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <span style={{ color: 'white', fontSize: 16, fontWeight: 700 }}>Итого</span>
            <span style={{ fontSize: 18, fontWeight: 800, color: '#FF8C1E' }}>{total} ₽</span>
          </div>
        </div>

        <button onClick={() => navigate('/rating')} style={{
          background: 'linear-gradient(135deg, #FF8C1E, #E06800)', color: 'white', border: 'none', borderRadius: 16,
          padding: '16px 24px', fontSize: 15, fontWeight: 700, cursor: 'pointer',
          boxShadow: '0 8px 32px rgba(255,140,30,0.3)',
        }}>⭐ Оценить визит</button>

        <button onClick={handleReorder} disabled={reorderSent} style={{
          background: 'rgba(255,255,255,0.04)', color: 'white', border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 16, padding: '16px 24px', fontSize: 15, fontWeight: 600,
          cursor: reorderSent ? 'default' : 'pointer', opacity: reorderSent ? 0.5 : 1,
        }}>🔄 {reorderSent ? 'Заказ отправлен' : 'Повторить заказ'}</button>

        <button onClick={handleCallManager} disabled={callSent} style={{
          background: 'rgba(255,140,30,0.08)', color: '#FF8C1E', border: '1px solid rgba(255,140,30,0.2)',
          borderRadius: 16, padding: '16px 24px', fontSize: 15, fontWeight: 600,
          cursor: callSent ? 'default' : 'pointer', opacity: callSent ? 0.5 : 1,
        }}>👨‍💼 {callSent ? 'Менеджер уведомлён' : 'Пригласить менеджера'}</button>
      </div>
    </div>
  );
}