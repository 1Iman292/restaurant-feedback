export const mockVisits = [
  { id: 1, date: '17 июня', table: 'Стол 4', rating: 5, waiter: 'Алина', comment: 'Всё отлично!', tags: ['быстро', 'вкусно'] },
  { id: 2, date: '15 июня', table: 'Стол 7', rating: 3, waiter: 'Максим', comment: 'Долго ждали', tags: ['медленно'] },
  { id: 3, date: '10 июня', table: 'Стол 2', rating: 4, waiter: 'Алина', comment: 'Хорошо, но шумно', tags: ['вкусно'] },
];

export const mockKpi = {
  avgRating: 4.3,
  avgWait: '12 мин',
  complaints: 3,
  occupancy: 78,
};

export const mockHourly = [
  { hour: '10:00', rating: 4.8 },
  { hour: '12:00', rating: 3.9 },
  { hour: '14:00', rating: 4.2 },
  { hour: '16:00', rating: 4.6 },
  { hour: '18:00', rating: 3.7 },
  { hour: '20:00', rating: 4.1 },
];

export const mockWaiters = [
  { name: 'Алина', rating: 4.8, reviews: 34 },
  { name: 'Максим', rating: 3.9, reviews: 28 },
  { name: 'София', rating: 4.5, reviews: 41 },
];

export const mockIncidents = [
  { id: 1, type: 'Долгое ожидание', table: 'Стол 3', time: '19:45', status: 'open' },
  { id: 2, type: 'Ошибка в заказе', table: 'Стол 8', time: '18:20', status: 'resolved' },
  { id: 3, type: 'Холодное блюдо', table: 'Стол 1', time: '17:10', status: 'open' },
];

// ✅ Функции для работы с отзывами
export const saveReview = (review) => {
  const existing = getReviews();
  const updated = [{ ...review, id: Date.now(), createdAt: new Date().toISOString() }, ...existing];
  localStorage.setItem('smartserve_reviews', JSON.stringify(updated));
};

export const getReviews = () => {
  try {
    return JSON.parse(localStorage.getItem('smartserve_reviews') || '[]');
  } catch { return []; }
};
export const mockTasks = [
  { id: 1, text: 'Проверить запасы на кухне', done: false, time: '10:00' },
  { id: 2, text: 'Собрание с официантами', done: false, time: '15:00' },
  { id: 3, text: 'Заказать новые скатерти', done: true, time: '11:30' },
  { id: 4, text: 'Обзвонить поставщика вина', done: false, time: '17:00' },
];
// ✅ Система уведомлений (вызов менеджера, и т.д.)
export const saveManagerCall = (table) => {
  const existing = getManagerCalls();
  const updated = [{ id: Date.now(), table, time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }), status: 'new', createdAt: new Date().toISOString() }, ...existing];
  localStorage.setItem('smartserve_manager_calls', JSON.stringify(updated));
};

export const getManagerCalls = () => {
  try {
    return JSON.parse(localStorage.getItem('smartserve_manager_calls') || '[]');
  } catch { return []; }
};

export const resolveManagerCall = (id) => {
  const calls = getManagerCalls().map(c => c.id === id ? { ...c, status: 'resolved' } : c);
  localStorage.setItem('smartserve_manager_calls', JSON.stringify(calls));
};

// ✅ Простой вход для гостя (по имени, без пароля)
export const saveGuestSession = (name) => {
  localStorage.setItem('smartserve_guest_name', name);
};

export const getGuestSession = () => {
  return localStorage.getItem('smartserve_guest_name') || null;
};

export const clearGuestSession = () => {
  localStorage.removeItem('smartserve_guest_name');
};

// ✅ Простой вход для менеджера
export const saveManagerSession = (data) => {
  localStorage.setItem('smartserve_manager_session', JSON.stringify(data));
};

export const getManagerSession = () => {
  try {
    return JSON.parse(localStorage.getItem('smartserve_manager_session') || 'null');
  } catch { return null; }
};

export const clearManagerSession = () => {
  localStorage.removeItem('smartserve_manager_session');
};