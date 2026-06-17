import React, { useState } from 'react';

function AddTodo({ onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');

  function handleSubmit(e) {
    e.preventDefault();
    onAdd(text, priority);
    setText('');
  }

  return (
    <form onSubmit={handleSubmit} style={styles.card}>
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a new task..."
        style={styles.input}
      />
      <div style={styles.row}>
        <div style={styles.priorities}>
          {['low', 'medium', 'high'].map(p => (
            <button
              key={p} type="button"
              onClick={() => setPriority(p)}
              style={{ ...styles.pBtn, ...(priority === p ? styles.pBtnActive[p] : {}) }}
            >
              {p}
            </button>
          ))}
        </div>
        <button type="submit" style={styles.addBtn}>+ Add Task</button>
      </div>
    </form>
  );
}

const styles = {
  card: {
    background: '#fff', borderRadius: '16px', padding: '1.25rem',
    display: 'flex', flexDirection: 'column', gap: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
  },
  input: {
    border: '2px solid #e8eaf0', borderRadius: '10px', padding: '12px 16px',
    fontSize: '0.95rem', outline: 'none', width: '100%',
    transition: 'border-color 0.2s'
  },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' },
  priorities: { display: 'flex', gap: '6px' },
  pBtn: {
    padding: '5px 14px', borderRadius: '20px', border: '1.5px solid #e0e0e0',
    background: 'transparent', fontSize: '0.78rem', fontWeight: 500,
    textTransform: 'capitalize', color: '#888', transition: 'all 0.15s'
  },
  pBtnActive: {
    low: { background: '#e8f5e9', borderColor: '#4caf50', color: '#2e7d32' },
    medium: { background: '#fff3e0', borderColor: '#ff9800', color: '#e65100' },
    high: { background: '#fce4ec', borderColor: '#e91e63', color: '#880e4f' }
  },
  addBtn: {
    background: 'linear-gradient(135deg, #667eea, #764ba2)', color: '#fff',
    border: 'none', borderRadius: '10px', padding: '10px 20px',
    fontSize: '0.9rem', fontWeight: 600
  }
};

export default AddTodo;
