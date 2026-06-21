import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockKpi, mockWaiters, mockHourly, mockIncidents, mockTasks, getReviews, getManagerCalls, resolveManagerCall, getManagerSession } from '../../data/mockData';

export default function ManagerPanel() {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [incidents, setIncidents] = useState(mockIncidents);
  const [tasks, setTasks] = useState(mockTasks);
  const [reviewsExpanded, setReviewsExpanded] = useState(false);
  // ✅ новое: поле добавления задачи
  const [addingTask, setAddingTask] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');

  const [calls, setCalls] = useState([]);

useEffect(() => {
    if (!getManagerSession()) {
      navigate('/manager/login');
      return;
    }
    setReviews(getReviews());
    setCalls(getManagerCalls());
    // обновляем вызовы каждые 3 секунды, чтобы видеть новые в реальном времени
    const interval = setInterval(() => setCalls(getManagerCalls()), 3000);
    return () => clearInterval(interval);
  }, []);

  const handleResolveCall = (id) => {
    resolveManagerCall(id);
    setCalls(getManagerCalls());
  };

  const newCalls = calls.filter(c => c.status === 'new');

  const lowRatingReviews = reviews.filter(r => r.avgRating && r.avgRating <= 3);
  const avgReviewRating = reviews.filter(r => r.avgRating).length > 0
    ? (reviews.filter(r => r.avgRating).reduce((s, r) => s + r.avgRating, 0) / reviews.filter(r => r.avgRating).length).toFixed(1)
    : mockKpi.avgRating;

  const stars = n => '★'.repeat(Math.round(n||0)) + '☆'.repeat(5 - Math.round(n||0));
  const resolveIncident = (id) => setIncidents(prev => prev.map(i => i.id === id ? { ...i, status: 'resolved' } : i));
  const toggleTask = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const openIncidentsCount = incidents.filter(i => i.status === 'open').length;

  // ✅ добавление новой задачи
  const addTask = () => {
    if (!newTaskText.trim()) return;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    setTasks(prev => [...prev, { id: Date.now(), text: newTaskText.trim(), done: false, time: timeStr }]);
    setNewTaskText('');
    setAddingTask(false);
  };

  const today = new Date();
  const todayStr = today.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  const visibleReviews = reviewsExpanded ? reviews : reviews.slice(0, 2);

  return (
    <div style={{ minHeight: '100vh', background: '#0D0D0D', position: 'relative', overflowX: 'hidden', paddingBottom: 50 }}>

      <div style={{ position: 'fixed', top: -200, right: -100, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,140,30,0.05) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0, filter: 'blur(60px)' }} />

      {/* ===== ШАПКА ===== */}
      <div style={{ padding: '24px 16px 0', position: 'relative', zIndex: 1, maxWidth: 900, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18, gap: 12 }}>
          <div onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
            <div style={{ width: 38, height: 38, borderRadius: 11, background: 'linear-gradient(135deg, #FF8C1E, #E06800)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, flexShrink: 0 }}>🍽</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 900, letterSpacing: 1.5, color: 'white' }}>SMARTSERVE</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{todayStr}</div>
            </div>
          </div>

          <button onClick={() => navigate('/manager/profile')} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 30, padding: '6px 14px 6px 6px', cursor: 'pointer',
          }}>
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face&q=90" alt="profile" style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }} />
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 600 }}>Профиль</span>
          </button>
        </div>

        <div style={{
          background: 'rgba(46,204,113,0.1)', border: '1px solid rgba(46,204,113,0.25)',
          borderRadius: 20, padding: '7px 14px', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 18,
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#2ECC71', boxShadow: '0 0 8px #2ECC71' }} />
          <span style={{ color: '#2ECC71', fontSize: 11, fontWeight: 700 }}>Зал онлайн</span>
        </div>
      </div>

      {/* ===== КОНТЕНТ ===== */}
      <div style={{ padding: '0 16px', position: 'relative', zIndex: 1, maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Вызовы менеджера в реальном времени */}
        {newCalls.length > 0 && (
          <div style={{
            background: 'rgba(255,140,30,0.12)', border: '1px solid rgba(255,140,30,0.35)',
            borderRadius: 18, padding: 16, display: 'flex', flexDirection: 'column', gap: 10,
            boxShadow: '0 0 30px rgba(255,140,30,0.1)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18 }}>📞</span>
              <span style={{ color: '#FF8C1E', fontWeight: 700, fontSize: 13 }}>
                {newCalls.length === 1 ? 'Гость вызывает менеджера!' : `${newCalls.length} гостя вызывают менеджера!`}
              </span>
            </div>
            {newCalls.map(call => (
              <div key={call.id} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                background: 'rgba(0,0,0,0.2)', borderRadius: 12, padding: '10px 14px',
              }}>
                <div>
                  <div style={{ color: 'white', fontWeight: 600, fontSize: 13 }}>{call.table}</div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>{call.time}</div>
                </div>
                <button onClick={() => handleResolveCall(call.id)} style={{
                  background: 'rgba(255,140,30,0.2)', border: 'none', color: '#FF8C1E',
                  borderRadius: 10, padding: '7px 14px', fontSize: 11, fontWeight: 700, cursor: 'pointer',
                }}>Иду ✓</button>
              </div>
            ))}
          </div>
        )}
        {/* Пуш-уведомление */}
        {lowRatingReviews.length > 0 && (
          <div style={{
            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
            borderRadius: 16, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{ fontSize: 20 }}>🔔</div>
            <div style={{ flex: 1 }}>
              <div style={{ color: '#EF4444', fontWeight: 700, fontSize: 13 }}>Требует внимания</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, marginTop: 2 }}>
                {lowRatingReviews.length} {lowRatingReviews.length === 1 ? 'отзыв с низкой оценкой' : 'отзыва с низкой оценкой'} за сегодня
              </div>
            </div>
          </div>
        )}

        {/* Задачи дня — С ДОБАВЛЕНИЕМ */}
        <div style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ color: 'white', fontSize: 13, fontWeight: 700, margin: 0 }}>✅ Задачи на сегодня</h3>
            {!addingTask && (
              <button onClick={() => setAddingTask(true)} style={{
                background: 'rgba(255,140,30,0.12)', border: '1px solid rgba(255,140,30,0.25)',
                color: '#FF8C1E', borderRadius: 10, padding: '5px 11px', fontSize: 11, fontWeight: 700, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 4,
              }}>+ Добавить</button>
            )}
          </div>

          {/* Поле ввода новой задачи */}
          {addingTask && (
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <input
                autoFocus
                type="text"
                value={newTaskText}
                onChange={e => setNewTaskText(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') addTask(); if (e.key === 'Escape') { setAddingTask(false); setNewTaskText(''); } }}
                placeholder="Новая задача..."
                style={{
                  flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,140,30,0.25)',
                  borderRadius: 10, padding: '9px 12px', color: 'white', fontSize: 12,
                  outline: 'none', fontFamily: 'Inter, sans-serif',
                }}
              />
              <button onClick={addTask} style={{
                background: 'linear-gradient(135deg, #FF8C1E, #E06800)', border: 'none',
                borderRadius: 10, padding: '0 16px', color: 'white', fontSize: 12, fontWeight: 700, cursor: 'pointer',
              }}>OK</button>
              <button onClick={() => { setAddingTask(false); setNewTaskText(''); }} style={{
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 10, padding: '0 12px', color: 'rgba(255,255,255,0.5)', fontSize: 12, cursor: 'pointer',
              }}>✕</button>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {tasks.length === 0 ? (
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, textAlign: 'center', padding: '12px 0' }}>Нет задач на сегодня</div>
            ) : tasks.map(task => (
              <div key={task.id} onClick={() => toggleTask(task.id)} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 12px', borderRadius: 12, cursor: 'pointer',
                background: task.done ? 'rgba(46,204,113,0.06)' : 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}>
                <div style={{
                  width: 18, height: 18, borderRadius: 6, flexShrink: 0,
                  border: `2px solid ${task.done ? '#2ECC71' : 'rgba(255,255,255,0.2)'}`,
                  background: task.done ? '#2ECC71' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, color: 'white',
                }}>{task.done ? '✓' : ''}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    color: task.done ? 'rgba(255,255,255,0.3)' : 'white',
                    fontSize: 12, fontWeight: 600,
                    textDecoration: task.done ? 'line-through' : 'none',
                  }}>{task.text}</div>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: 10, flexShrink: 0 }}>{task.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* KPI сетка */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { icon: '⭐', label: 'Средняя оценка', value: avgReviewRating, color: 'rgba(255,140,30,0.1)', border: 'rgba(255,140,30,0.2)' },
            { icon: '⏱️', label: 'Время ожидания', value: mockKpi.avgWait, color: 'rgba(46,204,113,0.1)', border: 'rgba(46,204,113,0.2)' },
            { icon: '💬', label: 'Всего отзывов', value: reviews.length, color: 'rgba(100,180,255,0.1)', border: 'rgba(100,180,255,0.2)' },
            { icon: '👥', label: 'Загрузка зала', value: `${mockKpi.occupancy}%`, color: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.2)' },
          ].map((kpi, i) => (
            <div key={i} style={{ background: kpi.color, backdropFilter: 'blur(30px)', border: `1px solid ${kpi.border}`, borderRadius: 16, padding: 14 }}>
              <div style={{ fontSize: 18, marginBottom: 6 }}>{kpi.icon}</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, marginBottom: 2 }}>{kpi.label}</div>
              <div style={{ color: 'white', fontSize: 18, fontWeight: 800 }}>{kpi.value}</div>
            </div>
          ))}
        </div>

        {/* График по часам */}
        <div style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 16 }}>
          <h3 style={{ color: 'white', fontSize: 13, fontWeight: 700, marginBottom: 14 }}>📊 Оценки по часам</h3>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={mockHourly}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} />
              <YAxis domain={[1,5]} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} width={24} />
              <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid rgba(255,140,30,0.2)', borderRadius: 12, color: 'white', fontSize: 12 }} />
              <Line type="monotone" dataKey="rating" stroke="#FF8C1E" strokeWidth={3} dot={{ fill: '#FF8C1E', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Официанты + Лояльность */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }} className="two-col-stack">
          <div style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 16 }}>
            <h3 style={{ color: 'white', fontSize: 13, fontWeight: 700, marginBottom: 12 }}>👨‍🍳 Официанты</h3>
            {mockWaiters.map((w, i) => (
              <div key={w.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0', borderBottom: i < mockWaiters.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'rgba(255,140,30,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#FF8C1E', fontSize: 11, flexShrink: 0 }}>{i+1}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ color: 'white', fontWeight: 600, fontSize: 12 }}>{w.name}</div>
                  <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10 }}>{w.reviews} отзывов</div>
                </div>
                <div style={{ fontWeight: 700, fontSize: 12, color: w.rating >= 4.5 ? '#2ECC71' : w.rating >= 4 ? '#F59E0B' : '#EF4444', flexShrink: 0 }}>{w.rating} ★</div>
              </div>
            ))}
          </div>

          <div style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 16 }}>
            <h3 style={{ color: 'white', fontSize: 13, fontWeight: 700, marginBottom: 2 }}>💛 Лояльность</h3>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10, marginBottom: 12 }}>Повторные визиты за месяц</p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 60 }}>
              {[38,42,45,51,58,64].map((v, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: '100%', height: `${v}%`, background: 'linear-gradient(180deg, #FF8C1E, #E06800)', borderRadius: '4px 4px 0 0' }} />
                  <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 8 }}>{['Я','Ф','М','А','М','И'][i]}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10 }}>Рост</span>
              <span style={{ color: '#2ECC71', fontSize: 12, fontWeight: 800 }}>+26%</span>
            </div>
          </div>
        </div>

        {/* Проблемные зоны */}
        <div style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 16 }}>
          <h3 style={{ color: 'white', fontSize: 13, fontWeight: 700, marginBottom: 12 }}>🔥 Проблемные зоны</h3>
          {[
            { zone: 'Зона у бара', issue: 'Долгое ожидание', level: 'high' },
            { zone: 'Летняя терраса', issue: 'Шум', level: 'medium' },
            { zone: 'VIP зал', issue: 'Всё отлично', level: 'low' },
          ].map(z => (
            <div key={z.zone} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div>
                <div style={{ color: 'white', fontWeight: 600, fontSize: 12 }}>{z.zone}</div>
                <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10 }}>{z.issue}</div>
              </div>
              <div style={{
                background: z.level === 'high' ? 'rgba(239,68,68,0.15)' : z.level === 'medium' ? 'rgba(245,158,11,0.15)' : 'rgba(46,204,113,0.15)',
                color: z.level === 'high' ? '#EF4444' : z.level === 'medium' ? '#F59E0B' : '#2ECC71',
                borderRadius: 8, padding: '4px 10px', fontSize: 10, fontWeight: 700, whiteSpace: 'nowrap',
              }}>{z.level === 'high' ? '🔴 Высокий' : z.level === 'medium' ? '🟡 Средний' : '🟢 Норма'}</div>
            </div>
          ))}
        </div>

        {/* Инциденты */}
        <div style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ color: 'white', fontSize: 13, fontWeight: 700, margin: 0 }}>⚠️ Инциденты</h3>
            {openIncidentsCount > 0 && (
              <span style={{ background: 'rgba(239,68,68,0.15)', color: '#EF4444', borderRadius: 20, padding: '2px 9px', fontSize: 10, fontWeight: 700 }}>{openIncidentsCount} активных</span>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {incidents.map(inc => (
              <div key={inc.id} style={{
                background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 12,
                borderLeft: `3px solid ${inc.status === 'open' ? '#EF4444' : '#2ECC71'}`,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ color: 'white', fontWeight: 600, fontSize: 12 }}>{inc.type}</div>
                    <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10, marginTop: 1 }}>{inc.table} • {inc.time}</div>
                  </div>
                  {inc.status === 'open' ? (
                    <button onClick={() => resolveIncident(inc.id)} style={{
                      background: 'rgba(255,140,30,0.15)', color: '#FF8C1E', border: 'none',
                      borderRadius: 8, padding: '5px 12px', fontSize: 10, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap',
                    }}>Решить</button>
                  ) : (
                    <span style={{ color: '#2ECC71', fontSize: 10, fontWeight: 700 }}>✓ Решён</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Отзывы гостей */}
        <div style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 16 }}>
          <h3 style={{ color: 'white', fontSize: 13, fontWeight: 700, marginBottom: 12 }}>💬 Отзывы гостей</h3>
          {reviews.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: 26, marginBottom: 8 }}>📭</div>
              <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12 }}>Пока нет отзывов от гостей</div>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {visibleReviews.map(r => (
                  <div key={r.id} style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: r.avgRating && r.avgRating <= 3 ? '1px solid rgba(239,68,68,0.2)' : '1px solid rgba(255,255,255,0.05)',
                    borderRadius: 12, padding: 12,
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <div style={{ color: 'white', fontWeight: 600, fontSize: 12 }}>{r.table} <span style={{ color: 'rgba(255,255,255,0.3)', fontWeight: 400 }}>• {r.date}</span></div>
                      {r.avgRating && <div style={{ color: r.avgRating >= 4 ? '#2ECC71' : r.avgRating >= 3 ? '#F59E0B' : '#EF4444', fontSize: 12, fontWeight: 700 }}>{stars(r.avgRating)}</div>}
                    </div>
                    {r.comment && <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12, lineHeight: 1.5, margin: 0 }}>"{r.comment}"</p>}
                  </div>
                ))}
              </div>
              {reviews.length > 2 && (
                <button onClick={() => setReviewsExpanded(!reviewsExpanded)} style={{
                  width: '100%', marginTop: 10, background: 'transparent', border: 'none',
                  color: '#FF8C1E', fontSize: 12, fontWeight: 600, cursor: 'pointer', padding: '8px 0',
                }}>{reviewsExpanded ? 'Скрыть ↑' : `Показать все (${reviews.length}) ↓`}</button>
              )}
            </>
          )}
        </div>

        {/* Экспорт PDF */}
        <button onClick={() => window.print()} style={{
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 14, padding: 14, color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: 600,
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>📄 Экспортировать отчёт (PDF)</button>

        <button onClick={() => navigate('/')} style={{
          background: 'transparent', border: 'none',
          color: 'rgba(255,255,255,0.25)', fontSize: 12, cursor: 'pointer', padding: '8px 0', textAlign: 'center',
        }}>← Выйти к гостю</button>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .two-col-stack { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}