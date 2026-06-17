import React from 'react';

function Footer({ activeCount, completedCount, onClearCompleted }) {
  const total = activeCount + completedCount;
  const pct = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  return (
    <div style={styles.card}>
      <div style={styles.row}>
        <span style={styles.label}>{activeCount} task{activeCount !== 1 ? 's' : ''} remaining</span>
        {completedCount > 0 && (
          <button onClick={onClearCompleted} style={styles.clearBtn}>
            Clear completed ({completedCount})
          </button>
        )}
      </div>
      <div style={styles.progressBg}>
        <div style={{ ...styles.progressFill, width: pct + '%' }} />
      </div>
      <p style={styles.pct}>{pct}% complete</p>
    </div>
  );
}

const styles = {
  card: {
    background: '#fff', borderRadius: '16px', padding: '1rem 1.25rem',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)', display: 'flex',
    flexDirection: 'column', gap: '10px'
  },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: '0.85rem', color: '#666', fontWeight: 500 },
  clearBtn: {
    background: 'none', border: 'none', color: '#e91e63',
    fontSize: '0.82rem', fontWeight: 500, padding: 0
  },
  progressBg: { height: '6px', background: '#f0f0f0', borderRadius: '3px', overflow: 'hidden' },
  progressFill: {
    height: '100%', borderRadius: '3px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    transition: 'width 0.4s ease'
  },
  pct: { fontSize: '0.78rem', color: '#aaa', textAlign: 'right' }
};

export default Footer;
