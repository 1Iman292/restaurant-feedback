import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function GuestHome() {
  const navigate = useNavigate();
  const [bonusVisible, setBonusVisible] = useState(false);

  // СУПЕР-СТЕКЛО С ЗЕРКАЛЬНЫМ ЭФФЕКТОМ (усиленный вариант)
  const glassMirror = {
    background: 'rgba(255, 255, 255, 0.06)',
    backdropFilter: 'blur(40px) saturate(180%)',
    WebkitBackdropFilter: 'blur(40px) saturate(180%)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    boxShadow: `
      0 8px 32px rgba(0, 0, 0, 0.7),
      0 0 60px rgba(255, 140, 30, 0.06),
      inset 0 1px 0 rgba(255, 255, 255, 0.30),
      inset 0 -1px 0 rgba(255, 255, 255, 0.05),
      inset 0 0 50px rgba(255, 255, 255, 0.03)
    `,
    borderRadius: 60,
    transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  };

  // ГЛАВНАЯ КНОПКА С УСИЛЕННЫМ ЗЕРКАЛОМ
  const glassHeroMirror = {
    background: 'rgba(255, 255, 255, 0.07)',
    backdropFilter: 'blur(50px) saturate(200%)',
    WebkitBackdropFilter: 'blur(50px) saturate(200%)',
    border: '1px solid rgba(255, 255, 255, 0.20)',
    boxShadow: `
      0 12px 48px rgba(0, 0, 0, 0.8),
      0 0 150px rgba(255, 140, 30, 0.12),
      inset 0 1px 0 rgba(255, 255, 255, 0.45),
      inset 0 -1px 0 rgba(255, 255, 255, 0.08),
      inset 0 0 80px rgba(255, 255, 255, 0.05)
    `,
    borderRadius: 60,
    transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  };

  // СТИЛЬ ДЛЯ НИЖНИХ КНОПОК — ЯРЧЕ, ЧТОБЫ НЕ СЛИВАЛИСЬ
  const glassBottom = {
    background: 'rgba(255, 255, 255, 0.08)',
    backdropFilter: 'blur(45px) saturate(200%)',
    WebkitBackdropFilter: 'blur(45px) saturate(200%)',
    border: '1px solid rgba(255, 255, 255, 0.20)',
    boxShadow: `
      0 8px 32px rgba(0, 0, 0, 0.6),
      0 0 80px rgba(255, 140, 30, 0.08),
      inset 0 1px 0 rgba(255, 255, 255, 0.35),
      inset 0 -1px 0 rgba(255, 255, 255, 0.05),
      inset 0 0 60px rgba(255, 255, 255, 0.04)
    `,
    borderRadius: 60,
    transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#000000',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* ============================================
         КАРТИНКА ВО ВЕСЬ ФОН 
         ============================================ */}
      <div style={{
        position: 'fixed',
        inset: 0,
        backgroundImage: 'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center 30%',
        zIndex: 0,
      }} />

      {/* ============================================
         ЗАТЕМНЕНИЕ: сверху ЧУТЬ ОСВЕТЛЕНО, снизу СИЛЬНО
         ============================================ */}
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        background: `
          linear-gradient(180deg, 
            rgba(0,0,0,0.35) 0%,     /* сверху светлее */
            rgba(0,0,0,0.50) 25%, 
            rgba(0,0,0,0.70) 50%, 
            rgba(0,0,0,0.92) 72%, 
            #000000 88%,
            #000000 100%
          )
        `,
      }} />

      {/* ============================================
         ГЛОУ-ПЯТНА ДЛЯ ПОДСВЕТКИ КНОПОК
         ============================================ */}
      <div style={{ 
        position: 'fixed', 
        bottom: 100, 
        left: '50%', 
        transform: 'translateX(-50%)',
        width: 600, 
        height: 400, 
        borderRadius: '50%', 
        background: 'radial-gradient(ellipse, rgba(255,140,30,0.10) 0%, transparent 70%)',
        pointerEvents: 'none', 
        zIndex: 1,
        filter: 'blur(80px)',
      }} />

      <div style={{ 
        position: 'fixed', 
        bottom: 200, 
        right: -100, 
        width: 400, 
        height: 400, 
        borderRadius: '50%', 
        background: 'radial-gradient(circle, rgba(255,80,20,0.06) 0%, transparent 70%)',
        pointerEvents: 'none', 
        zIndex: 1,
        filter: 'blur(60px)',
      }} />

      {/* ============================================
         КОНТЕНТ ПОВЕРХ ЗАТЕМНЕНИЯ
         ============================================ */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        padding: '20px 20px 40px',
      }}>

        {/* Бейдж сверху */}
        <div style={{ 
          textAlign: 'center',
          paddingTop: 20,
          marginBottom: 20,
        }}>
          <div style={{
            display: 'inline-block',
            padding: '8px 28px',
            background: 'rgba(255,255,255,0.03)',
            backdropFilter: 'blur(30px) saturate(180%)',
            WebkitBackdropFilter: 'blur(30px) saturate(180%)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 30,
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
          }}>
            <span style={{ 
              fontSize: 12, 
              fontWeight: 700, 
              letterSpacing: 6,
              textTransform: 'uppercase',
              background: 'linear-gradient(90deg, #FFD080, #FF8C1E, #FFD080)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundSize: '200%',
            }}>
              Рестораны премиум-класса
            </span>
          </div>
        </div>

        {/* Центральный блок с заголовком */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          paddingBottom: 20,
        }}>
          <h1 style={{
            fontSize: 90,
            fontWeight: 900,
            lineHeight: 1.1,
            margin: 0,
            letterSpacing: -1,
            color: 'white',
            textShadow: '0 4px 50px rgba(0,0,0,0.9)',
            textAlign: 'center',
          }}>
            Smart
            <br />
            <span style={{
              background: 'linear-gradient(90deg, #FF8C1E, #FFD080, #FF8C1E)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundSize: '200%',
            }}>
              Serve
            </span>
          </h1>
        </div>

        {/* ============================================
           КНОПКИ ВНИЗУ
           ============================================ */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          paddingBottom: 10,
        }}>

          {/* КНОПКА "Гость" */}
          <button 
            onClick={() => navigate('/rating')} 
            style={{
              ...glassHeroMirror,
              width: '100%',
              maxWidth: 380,
              padding: '20px 28px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(50px) saturate(200%)',
              WebkitBackdropFilter: 'blur(50px) saturate(200%)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              boxShadow: `
                0 12px 48px rgba(0, 0, 0, 0.9),
                0 0 180px rgba(255, 140, 30, 0.15),
                inset 0 1px 0 rgba(255, 255, 255, 0.50),
                inset 0 -1px 0 rgba(255, 255, 255, 0.08),
                inset 0 0 100px rgba(255, 255, 255, 0.06)
              `,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.14)';
              e.currentTarget.style.borderColor = 'rgba(255, 139, 30, 0.44)';
              e.currentTarget.style.boxShadow = `
                0 16px 60px rgba(0, 0, 0, 1),
                0 0 250px rgba(255, 140, 30, 0.25),
                inset 0 1px 0 rgba(255, 255, 255, 0.60),
                inset 0 -1px 0 rgba(255, 255, 255, 0.10),
                inset 0 0 120px rgba(255, 255, 255, 0.08)
              `;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.22)';
              e.currentTarget.style.boxShadow = `
                0 12px 48px rgba(0, 0, 0, 0.9),
                0 0 180px rgba(255, 140, 30, 0.15),
                inset 0 1px 0 rgba(255, 255, 255, 0.50),
                inset 0 -1px 0 rgba(255, 255, 255, 0.08),
                inset 0 0 100px rgba(255, 255, 255, 0.06)
              `;
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: 'rgba(255, 140, 30, 0.20)',
                border: '1px solid rgba(255, 140, 30, 0.30)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                color: '#FF8C1E',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 0 30px rgba(255,140,30,0.10)',
              }}>
                ✦
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ 
                  color: 'white', 
                  fontWeight: 700, 
                  fontSize: 18,
                  letterSpacing: -0.3,
                  textShadow: '0 2px 20px rgba(0,0,0,0.8)',
                }}>
                  Я гость
                </div>
                <div style={{ 
                  color: 'rgba(255,255,255,0.5)', 
                  fontSize: 13,
                  marginTop: 1,
                }}>
                  Перейти к оценке
                </div>
              </div>
            </div>
            <div style={{
              color: 'rgba(255,255,255,0.4)',
              fontSize: 20,
              fontWeight: 300,
              transition: 'all 0.6s ease',
            }}>
              →
            </div>
          </button>

          {/* КНОПКА "Менеджер" */}
          <button 
            onClick={() => navigate(localStorage.getItem('smartserve_manager_session') ? '/manager' : '/manager/login')} 
            style={{
              ...glassMirror,
              width: '100%',
              maxWidth: 380,
              padding: '18px 28px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(40px) saturate(180%)',
              WebkitBackdropFilter: 'blur(40px) saturate(180%)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              boxShadow: `
                0 8px 32px rgba(0, 0, 0, 0.7),
                0 0 100px rgba(255, 140, 30, 0.06),
                inset 0 1px 0 rgba(255, 255, 255, 0.30),
                inset 0 -1px 0 rgba(255, 255, 255, 0.04),
                inset 0 0 60px rgba(255, 255, 255, 0.03)
              `,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.10)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.20)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
              }}>
                📊
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ 
                  color: 'white', 
                  fontWeight: 600, 
                  fontSize: 17,
                  letterSpacing: -0.3,
                  textShadow: '0 2px 20px rgba(0,0,0,0.8)',
                }}>
                  Менеджер
                </div>
                <div style={{ 
                  color: 'rgba(255,255,255,0.3)', 
                  fontSize: 12,
                  marginTop: 1,
                }}>
                  Аналитика и KPI
                </div>
              </div>
            </div>
            <div style={{
              color: 'rgba(255,255,255,0.2)',
              fontSize: 18,
              fontWeight: 300,
            }}>
              →
            </div>
          </button>

          {/* ============================================
             НИЖНИЕ КНОПКИ — ЯРЧЕ, ЧТОБЫ НЕ СЛИВАЛИСЬ
             ============================================ */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: 12, 
            width: '100%', 
            maxWidth: 380,
            marginTop: 6,
          }}>
            {[
              { title: 'Ваш чек', sub: 'Состав заказа', path: '/check' },
              { title: 'История', sub: 'Прошлые визиты', path: '/history' },
            ].map(card => (
              <button 
                key={card.path} 
                onClick={() => navigate(card.path)} 
                style={{
                  ...glassBottom,
                  padding: '22px 16px',
                  cursor: 'pointer',
                  textAlign: 'center',
                  background: 'rgba(255, 255, 255, 0.13)',
                  backdropFilter: 'blur(45px) saturate(200%)',
                  WebkitBackdropFilter: 'blur(45px) saturate(200%)',
                  border: '1px solid rgba(255, 255, 255, 0.28)',
                  borderRadius: 28,
                  boxShadow: `
                    0 8px 32px rgba(0, 0, 0, 0.7),
                    0 0 80px rgba(255, 140, 30, 0.08),
                    inset 0 1px 0 rgba(255, 255, 255, 0.35),
                    inset 0 -1px 0 rgba(255, 255, 255, 0.05),
                    inset 0 0 60px rgba(255, 255, 255, 0.04)
                  `,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.16)';
                  e.currentTarget.style.borderColor = 'rgba(255, 140, 30, 0.25)';
                  e.currentTarget.style.boxShadow = `
                    0 8px 40px rgba(0, 0, 0, 0.8),
                    0 0 120px rgba(255, 140, 30, 0.15),
                    inset 0 1px 0 rgba(255, 255, 255, 0.45),
                    inset 0 -1px 0 rgba(255, 255, 255, 0.06),
                    inset 0 0 80px rgba(255, 255, 255, 0.06)
                  `;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.09)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.18)';
                  e.currentTarget.style.boxShadow = `
                    0 8px 32px rgba(0, 0, 0, 0.7),
                    0 0 80px rgba(255, 140, 30, 0.08),
                    inset 0 1px 0 rgba(255, 255, 255, 0.35),
                    inset 0 -1px 0 rgba(255, 255, 255, 0.05),
                    inset 0 0 60px rgba(255, 255, 255, 0.04)
                  `;
                }}
              >
                <div style={{ 
                  fontSize: 15, 
                  color: 'rgba(255,255,255,0.85)',
                  fontWeight: 600,
                  letterSpacing: 0.3,
                  textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                }}>
                  {card.title}
                </div>
                <div style={{ 
                  color: 'rgba(255,255,255,0.35)', 
                  fontSize: 12,
                  marginTop: 4,
                }}>
                  {card.sub}
                </div>
              </button>
            ))}
          </div>

          {/* БОНУС — тоже ярче */}
          <button 
            onClick={() => setBonusVisible(!bonusVisible)} 
            style={{
              ...glassBottom,
              width: '100%',
              maxWidth: 380,
              padding: '18px 24px',
              cursor: 'pointer',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              background: bonusVisible 
                ? 'rgba(255, 140, 30, 0.12)' 
                : 'rgba(255, 255, 255, 0.07)',
              backdropFilter: 'blur(45px) saturate(200%)',
              WebkitBackdropFilter: 'blur(45px) saturate(200%)',
              border: `1px solid ${bonusVisible 
                ? 'rgba(255, 139, 30, 0.11)' 
                : 'rgba(255, 255, 255, 0.15)'}`,
              borderRadius: 60,
              boxShadow: bonusVisible
                ? '0 0 80px rgba(255, 139, 30, 0.12), inset 0 1px 0 rgba(255,255,255,0.20)'
                : '0 8px 32px rgba(0, 0, 0, 0.16), inset 0 1px 0 rgba(255,255,255,0.15)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ 
                fontSize: 14, 
                color: '#FF8C1E',
                opacity: bonusVisible ? 1 : 0.5,
              }}>
                ✦
              </span>
              <span style={{ 
                color: 'white', 
                fontWeight: 500, 
                fontSize: 14,
                opacity: bonusVisible ? 1 : 0.7,
                textShadow: '0 2px 10px rgba(0,0,0,0.5)',
              }}>
                Бонус за отзыв
              </span>
            </div>
            <span style={{ 
              color: bonusVisible ? '#FF8C1E' : 'rgba(255,255,255,0.3)', 
              fontSize: 13,
              fontWeight: 500,
              transition: 'all 0.3s ease',
            }}>
              {bonusVisible ? 'Скидка 10%' : 'Подробнее'}
            </span>
          </button>

        </div>
      </div>
    </div>
  );
}