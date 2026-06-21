import { useState } from 'react';

export default function StarRating({ value, onChange, size = 36 }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {[1,2,3,4,5].map(star => (
        <span key={star}
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          style={{
            fontSize: size, cursor: 'pointer',
            color: star <= (hovered || value) ? '#FF6B35' : '#E8EAED',
            transition: 'all 0.15s',
            transform: star <= (hovered || value) ? 'scale(1.15)' : 'scale(1)',
            display: 'inline-block',
          }}>★</span>
      ))}
    </div>
  );
}