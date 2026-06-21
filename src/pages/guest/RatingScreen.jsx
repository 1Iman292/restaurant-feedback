import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveReview } from '../../data/mockData';

const categories = [
  { key: 'speed', label: 'Скорость обслуживания', photo: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop&q=90' },
  { key: 'food', label: 'Качество еды', photo: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=500&fit=crop&q=90' },
  { key: 'kindness', label: 'Вежливость персонала', photo: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&h=500&fit=crop&q=90' },
  { key: 'clean', label: 'Чистота и комфорт', photo: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=800&h=500&fit=crop&q=90' },
  { key: 'comfort', label: 'Атмосфера зала', photo: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=500&fit=crop&q=90' },
];

const staff = [
  { id: 1, name: 'Анна', role: 'Официант', photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face&q=90' },
  { id: 2, name: 'Михаил', role: 'Шеф-повар', photo: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&h=150&fit=crop&crop=face&q=90' },
  { id: 3, name: 'Екатерина', role: 'Менеджер', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face&q=90' },
  { id: 4, name: 'Дмитрий', role: 'Повар', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&q=90' },
  { id: 5, name: 'Ольга', role: 'Официант', photo: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150&h=150&fit=crop&crop=face&q=90' },
];

const tables = ['Стол 1','Стол 2','Стол 3','Стол 4','Стол 5','Стол 6','Стол 7','Стол 8','Стол 9','Стол 10','VIP зал','Терраса'];

const getTodayDate = () => {
  const now = new Date();
  const months = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
  return `${now.getDate()} ${months[now.getMonth()]}`;
};

export default function RatingScreen() {
  const navigate = useNavigate();
  const [catIndex, setCatIndex] = useState(0);
  const [staffIndex, setStaffIndex] = useState(0);
  const [ratings, setRatings] = useState({ speed: 0, food: 0, kindness: 0, clean: 0, comfort: 0 });
  const [staffRatings, setStaffRatings] = useState({});
  const [comment, setComment] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [selectedTable, setSelectedTable] = useState('Стол 4');
  const [tableMenuOpen, setTableMenuOpen] = useState(false);
  // ✅ ИСПРАВЛЕНИЕ 2: ошибка пустого комментария
  const [commentError, setCommentError] = useState(false);

  const currentCat = categories[catIndex];
  const visibleStaff = staff.slice(staffIndex, staffIndex + 3);
  const canGoForward = staffIndex + 3 < staff.length;
  const canGoBack = staffIndex > 0;
  const todayDate = getTodayDate();

  // ✅ ИСПРАВЛЕНИЕ 3: расчёт прогресса заполнения
  const carouselRated = Object.values(ratings).filter(v => v > 0).length;
  const carouselProgress = (carouselRated / categories.length) * 50; // 0-50%

  const staffRatedCount = Object.values(staffRatings).filter(v => v > 0).length;
  const staffProgress = staff.length > 0 ? (staffRatedCount / staff.length) * 20 : 0; // 50-70% (20% диапазон)

  const commentProgress = comment.trim().length > 0 ? 30 : 0; // 70-100%

  const totalProgress = Math.min(100, carouselProgress + staffProgress + commentProgress);

  const handleSubmit = () => {
    // ✅ ИСПРАВЛЕНИЕ 2: проверка на пустой комментарий
    if (!comment.trim()) {
      setCommentError(true);
      setTimeout(() => setCommentError(false), 2500);
      return;
    }

    const avgRating = carouselRated > 0
      ? (Object.values(ratings).reduce((a,b) => a+b, 0) / carouselRated).toFixed(1)
      : null;

    saveReview({
      table: selectedTable,
      date: todayDate,
      ratings,
      staffRatings,
      comment,
      avgRating: avgRating ? parseFloat(avgRating) : null,
    });

    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3500);
    setComment('');
    setRatings({ speed: 0, food: 0, kindness: 0, clean: 0, comfort: 0 });
    setStaffRatings({});
  };

  const nextCategory = () => setCatIndex(p => (p + 1) % categories.length);
  const prevCategory = () => setCatIndex(p => (p - 1 + categories.length) % categories.length);

  const Stars = ({ value, onChange, size = 32 }) => (
    <div style={{ display: 'flex', gap: size === 32 ? 8 : 3, justifyContent: 'center' }}>
      {[1,2,3,4,5].map(star => (
        <button key={star} onClick={() => onChange(star)} style={{
          background: 'transparent', border: 'none',
          fontSize: size, cursor: 'pointer', padding: 0,
          color: star <= value ? '#FF8C1E' : 'rgba(255,255,255,0.12)',
          transition: 'color 0.6s ease, text-shadow 0.6s ease, transform 0.3s ease',
          textShadow: star <= value ? '0 0 20px rgba(255,140,30,0.9), 0 0 40px rgba(255,140,30,0.5)' : 'none',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.25)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >★</button>
      ))}
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#0D0D0D', paddingBottom: 60, position: 'relative', overflowX: 'hidden' }}>

      <div style={{ position: 'fixed', top: -200, right: -100, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,140,30,0.06) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0, filter: 'blur(60px)' }} />

      {/* Уведомление успеха */}
      {showNotification && (
        <div style={{
          position: 'fixed', bottom: 40, left: '50%', transform: 'translateX(-50%)',
          zIndex: 200, background: 'rgba(15,15,15,0.97)', backdropFilter: 'blur(40px)',
          border: '1px solid rgba(255,140,30,0.3)', borderRadius: 18, padding: '16px 28px',
          maxWidth: 360, width: '90%', textAlign: 'center',
          boxShadow: '0 8px 50px rgba(0,0,0,0.9), 0 0 40px rgba(255,140,30,0.08)',
          animation: 'slideUp 0.4s ease',
        }}>
          <div style={{ fontSize: 22, marginBottom: 8 }}>🙏</div>
          <p style={{ margin: 0, lineHeight: 1.6 }}>
            <span style={{ color: '#FF8C1E', fontWeight: 700, fontSize: 14 }}>Благодарим за ваш отзыв!</span><br />
            <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>Ваша оценка помогает нам стать лучше</span>
          </p>
        </div>
      )}

      {/* ✅ ИСПРАВЛЕНИЕ 2: уведомление об ошибке пустого комментария */}
      {commentError && (
        <div style={{
          position: 'fixed', bottom: 40, left: '50%', transform: 'translateX(-50%)',
          zIndex: 200, background: 'rgba(40,15,15,0.97)', backdropFilter: 'blur(40px)',
          border: '1px solid rgba(239,68,68,0.35)', borderRadius: 18, padding: '14px 24px',
          maxWidth: 340, width: '90%', textAlign: 'center',
          boxShadow: '0 8px 50px rgba(0,0,0,0.9)',
          animation: 'slideUp 0.3s ease',
        }}>
          <p style={{ margin: 0, color: '#EF4444', fontSize: 13, fontWeight: 600 }}>
            ⚠️ Пожалуйста, напишите комментарий перед отправкой
          </p>
        </div>
      )}

      {/* Гамбургер */}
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
        {/* SmartServe + дата + выбор стола */}
      <div style={{ padding: '72px 24px 16px', textAlign: 'center', position: 'relative', zIndex: 100 }}>
        <div style={{
          fontSize: 28, fontWeight: 900, letterSpacing: 6,
          background: 'linear-gradient(90deg, #FF8C1E, #FFD080, #FF8C1E)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          textTransform: 'uppercase', marginBottom: 12,
        }}>SmartServe</div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, flexWrap: 'wrap', position: 'relative' }}>

          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setTableMenuOpen(prev => !prev);
              }}
              style={{
                background: 'rgba(255,140,30,0.1)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,140,30,0.25)',
                borderRadius: 20, padding: '8px 16px',
                color: '#FF8C1E', fontSize: 13, fontWeight: 700,
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
                position: 'relative', zIndex: 101,
                pointerEvents: 'auto',
              }}
            >
              📍 {selectedTable} <span style={{ fontSize: 10, opacity: 0.7, display: 'inline-block', transition: 'transform 0.3s', transform: tableMenuOpen ? 'rotate(180deg)' : 'none' }}>▼</span>
            </button>

            {tableMenuOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  position: 'absolute', top: 44, left: '50%', transform: 'translateX(-50%)',
                  background: 'linear-gradient(160deg, rgba(60,30,10,0.98), rgba(20,15,10,0.99))',
                  backdropFilter: 'blur(30px)',
                  border: '1px solid rgba(255,140,30,0.3)', borderRadius: 16,
                  padding: 6, zIndex: 102, minWidth: 170,
                  boxShadow: '0 20px 60px rgba(0,0,0,0.95), 0 0 30px rgba(255,140,30,0.15)',
                  maxHeight: 280, overflowY: 'auto',
                }}
              >
                {tables.map(t => (
                  <button
                    key={t}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedTable(t);
                      setTableMenuOpen(false);
                    }}
                    style={{
                      display: 'block', width: '100%', padding: '11px 16px',
                      background: selectedTable === t ? 'rgba(255,140,30,0.2)' : 'transparent',
                      border: 'none',
                      color: selectedTable === t ? '#FFA94D' : 'rgba(255,255,255,0.65)',
                      fontSize: 13, textAlign: 'left', cursor: 'pointer', borderRadius: 10,
                      fontWeight: selectedTable === t ? 700 : 400,
                      pointerEvents: 'auto',
                    }}
                  >{t}</button>
                ))}
              </div>
            )}
          </div>

          <span style={{ color: 'rgba(255,255,255,0.15)', fontSize: 14 }}>•</span>
          <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>{todayDate}</span>
        </div>
      </div>

      {tableMenuOpen && (
        <div
          onClick={() => setTableMenuOpen(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 90 }}
        />
      )}

      {/* Затемняющий клик-фон для закрытия меню стола */}
      {tableMenuOpen && (
        <div onClick={() => setTableMenuOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 55 }} />
      )}

      {/* Карусель — z-index ниже выпадающего меню */}
      <div style={{ position: 'relative', zIndex: 1, padding: '0 16px', maxWidth: 500, margin: '0 auto' }}>
        <div style={{
          background: 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(80px) saturate(250%) brightness(1.15)',
          WebkitBackdropFilter: 'blur(80px) saturate(250%) brightness(1.15)',
          border: '1px solid rgba(255,255,255,0.18)',
          borderRadius: 32, overflow: 'hidden',
          boxShadow: '0 20px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.15)',
          position: 'relative',
        }}>
          <div style={{ width: '100%', height: 220, position: 'relative', overflow: 'hidden' }}>
            <img
              key={currentCat.photo}
              src={currentCat.photo}
              alt={currentCat.label}
              style={{
                position: 'absolute', inset: 0, width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: 'center',
                transition: 'opacity 0.5s ease',
              }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, transparent 40%, rgba(13,13,13,0.5) 75%, rgba(13,13,13,0.95) 95%, #0D0D0D 100%)',
            }} />
            <div style={{ position: 'absolute', bottom: 14, left: 0, right: 0, textAlign: 'center', zIndex: 2 }}>
              <span style={{
                color: 'white', fontSize: 18, fontWeight: 700,
                background: 'rgba(0,0,0,0.35)', borderRadius: 20, padding: '5px 20px',
                backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)',
              }}>{currentCat.label}</span>
            </div>
          </div>

          <div style={{ padding: '20px 20px 16px', background: 'rgba(13,13,13,0.7)', backdropFilter: 'blur(20px)' }}>
            <Stars value={ratings[currentCat.key]} onChange={val => setRatings(p => ({ ...p, [currentCat.key]: val }))} />
            <div style={{ marginTop: 10, textAlign: 'center', color: 'rgba(255,255,255,0.18)', fontSize: 12 }}>
              {ratings[currentCat.key] > 0 ? `${ratings[currentCat.key]} из 5` : 'Нажмите на звезду'}
            </div>
          </div>

          {['prev','next'].map(dir => (
            <button key={dir} onClick={dir === 'prev' ? prevCategory : nextCategory} style={{
              position: 'absolute', [dir === 'prev' ? 'left' : 'right']: 10,
              top: 100, transform: 'translateY(-50%)',
              width: 36, height: 36, borderRadius: '50%',
              background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'white', fontSize: 20, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3,
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,140,30,0.4)'; e.currentTarget.style.borderColor = 'rgba(255,140,30,0.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
            >{dir === 'prev' ? '‹' : '›'}</button>
          ))}

          <div style={{ display: 'flex', justifyContent: 'center', gap: 6, padding: '0 20px 18px', background: 'rgba(13,13,13,0.7)' }}>
            {categories.map((_, idx) => (
              <div key={idx} style={{
                width: idx === catIndex ? 22 : 5, height: 3, borderRadius: 2,
                background: idx === catIndex ? '#FF8C1E' : 'rgba(255,255,255,0.08)',
                transition: 'width 0.4s ease, background 0.4s ease',
              }} />
            ))}
          </div>
        </div>
      </div>

      {/* Персонал */}
      <div style={{ position: 'relative', zIndex: 1, padding: '24px 16px 12px', maxWidth: 500, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <h3 style={{
            fontSize: 20, fontWeight: 800, letterSpacing: 2,
            textTransform: 'uppercase',
            background: 'linear-gradient(90deg, rgba(255,255,255,0.9), rgba(255,255,255,0.5))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            margin: '0 0 6px',
          }}>Оцените персонал</h3>
          <div style={{ width: 40, height: 2, background: 'linear-gradient(90deg, #FF8C1E, transparent)', margin: '0 auto', borderRadius: 2 }} />
        </div>

        <div style={{ position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${visibleStaff.length}, 1fr)`, gap: 10 }}>
            {visibleStaff.map(person => (
              <div key={person.id} style={{
                background: 'rgba(255,255,255,0.09)',
                backdropFilter: 'blur(60px) saturate(220%)',
                WebkitBackdropFilter: 'blur(60px) saturate(220%)',
                border: '1px solid rgba(255,255,255,0.16)',
                borderRadius: 20, padding: '16px 8px', textAlign: 'center',
                boxShadow: '0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12)',
                transition: 'transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease',
                cursor: 'default',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'scale(1.06) translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 16px 50px rgba(0,0,0,0.6), 0 0 20px rgba(255,140,30,0.1)';
                e.currentTarget.style.borderColor = 'rgba(255,140,30,0.3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.16)';
              }}
              >
                <img src={person.photo} alt={person.name} style={{
                  width: 58, height: 58, borderRadius: '50%', objectFit: 'cover',
                  border: '2px solid rgba(255,140,30,0.25)',
                  display: 'block', margin: '0 auto 10px',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
                }} />
                <div style={{ color: 'white', fontSize: 13, fontWeight: 700, marginBottom: 3 }}>{person.name}</div>
                <div style={{ color: 'rgba(255,255,255,0.28)', fontSize: 10, marginBottom: 10 }}>{person.role}</div>
                <Stars value={staffRatings[person.id] || 0} onChange={val => setStaffRatings(p => ({ ...p, [person.id]: val }))} size={15} />
              </div>
            ))}
          </div>

          {canGoBack && (
            <button onClick={() => setStaffIndex(staffIndex - 1)} style={{
              position: 'absolute', left: -14, top: '50%', transform: 'translateY(-50%)',
              width: 30, height: 30, borderRadius: '50%',
              background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'white', fontSize: 16, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2,
            }}>‹</button>
          )}
          {canGoForward && (
            <button onClick={() => setStaffIndex(staffIndex + 1)} style={{
              position: 'absolute', right: -14, top: '50%', transform: 'translateY(-50%)',
              width: 30, height: 30, borderRadius: '50%',
              background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'white', fontSize: 16, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2,
            }}>›</button>
          )}
        </div>
      </div>

      {/* Комментарий + кнопка с прогрессом */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 500, margin: '8px auto 0', padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <textarea value={comment} onChange={e => setComment(e.target.value)}
          placeholder="Что понравилось или что можно улучшить?"
          style={{
            width: '100%',
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(30px)',
            border: commentError ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(255,255,255,0.08)',
            borderRadius: 16, padding: '14px 16px', fontSize: 14,
            resize: 'none', height: 80, fontFamily: 'Inter, sans-serif',
            outline: 'none', color: 'rgba(255,255,255,0.85)',
            transition: 'border-color 0.3s ease', boxSizing: 'border-box',
          }}
          onFocus={e => { if (!commentError) e.currentTarget.style.borderColor = 'rgba(255,140,30,0.35)'; }}
          onBlur={e => { if (!commentError) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
        />

        {/* ✅ ИСПРАВЛЕНИЕ 3: кнопка-прогресс бар */}
        <button onClick={handleSubmit} style={{
          width: '100%', padding: '17px 24px',
          position: 'relative',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,140,30,0.25)',
          borderRadius: 16, fontSize: 15, fontWeight: 700,
          cursor: 'pointer', color: 'white',
          overflow: 'hidden',
          transition: 'transform 0.2s ease',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
        >
          {/* Заливка прогресса */}
          <div style={{
            position: 'absolute', top: 0, left: 0, bottom: 0,
            width: `${totalProgress}%`,
            background: 'linear-gradient(135deg, #FF8C1E 0%, #E06800 100%)',
            transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: totalProgress > 0 ? '0 0 20px rgba(255,140,30,0.4)' : 'none',
          }} />
          <span style={{ position: 'relative', zIndex: 1 }}>
            Отправить отзыв → <span style={{ opacity: 0.7, fontSize: 13 }}>({Math.round(totalProgress)}%)</span>
          </span>
        </button>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateX(-50%) translateY(20px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  );
}