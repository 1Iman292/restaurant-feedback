import { useNavigate, useLocation } from 'react-router-dom';

const guestLinks = [
  //{ path: '/', icon: '🏠', label: 'Главная' },
  //{ path: '/rating', icon: '⭐', label: 'Оценка' },
  //{ path: '/check', icon: '🧾', label: 'Чек' },
  //{ path: '/history', icon: '📋', label: 'История' },
];

const managerLinks = [
  { path: '/manager', icon: '📊', label: 'Дашборд' },
  { path: '/analytics', icon: '📈', label: 'Аналитика' },
  { path: '/incidents', icon: '⚠️', label: 'Инциденты' },
];

export default function NavBar({ role }) {
  const navigate = useNavigate();
  const location = useLocation();
  const links = role === 'manager' ? managerLinks : guestLinks;

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      background: 'white', borderTop: '1px solid #E8EAED',
      display: 'flex', justifyContent: 'space-around',
      padding: '10px 0 20px', zIndex: 100,
      boxShadow: '0 -4px 20px rgba(0,0,0,0.08)',
    }}>
      {links.map(link => {
        const active = location.pathname === link.path;
        return (
          <button key={link.path} onClick={() => navigate(link.path)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            padding: '4px 16px',
            color: active ? '#FF6B35' : '#6B7280',
            fontWeight: active ? 700 : 400, fontSize: 11,
          }}>
            <span style={{ fontSize: 22 }}>{link.icon}</span>
            {link.label}
          </button>
        );
      })}
    </nav>
  );
}