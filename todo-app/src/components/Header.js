import React from 'react';

function Header() {
  const now = new Date();
  const day = now.toLocaleDateString('en-US', { weekday: 'long' });
  const date = now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div style={styles.header}>
      <div>
        <p style={styles.day}>{day}</p>
        <h1 style={styles.title}>My Tasks</h1>
        <p style={styles.date}>{date}</p>
      </div>
      <div style={styles.icon}>✓</div>
    </div>
  );
}

const styles = {
  header: {
    background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)',
    borderRadius: '16px', padding: '1.5rem', color: '#fff',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    border: '1px solid rgba(255,255,255,0.2)'
  },
  day: { fontSize: '0.8rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' },
  title: { fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' },
  date: { fontSize: '0.85rem', opacity: 0.75 },
  icon: {
    width: '52px', height: '52px', borderRadius: '50%',
    background: 'rgba(255,255,255,0.2)', display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    fontSize: '1.5rem', fontWeight: 700, color: '#fff'
  }
};

export default Header;
