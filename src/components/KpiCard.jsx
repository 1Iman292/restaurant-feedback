export default function KpiCard({ icon, label, value, bg = '#FFF0EB' }) {
  return (
    <div style={{
      background: 'white', borderRadius: 16, padding: 20,
      display: 'flex', alignItems: 'center', gap: 16,
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    }}>
      <div style={{
        width: 52, height: 52, borderRadius: 14, background: bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
      }}>{icon}</div>
      <div>
        <div style={{ fontSize: 13, color: '#6B7280', marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 22, fontWeight: 700 }}>{value}</div>
      </div>
    </div>
  );
}