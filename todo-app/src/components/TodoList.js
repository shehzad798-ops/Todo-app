import React, { useState } from 'react';

const priorityColors = {
  high: { bg: '#fce4ec', color: '#c2185b' },
  medium: { bg: '#fff3e0', color: '#e65100' },
  low: { bg: '#e8f5e9', color: '#2e7d32' }
};

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleEdit() {
    onEdit(todo.id, editText);
    setEditing(false);
  }

  const pc = priorityColors[todo.priority] || priorityColors.medium;

  return (
    <div style={{ ...styles.item, ...(todo.completed ? styles.itemDone : {}) }}>
      <button onClick={() => onToggle(todo.id)} style={{ ...styles.check, ...(todo.completed ? styles.checkDone : {}) }}>
        {todo.completed ? '✓' : ''}
      </button>
      <div style={styles.content}>
        {editing ? (
          <input
            autoFocus
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onBlur={handleEdit}
            onKeyDown={e => e.key === 'Enter' && handleEdit()}
            style={styles.editInput}
          />
        ) : (
          <p style={{ ...styles.text, ...(todo.completed ? styles.textDone : {}) }}>{todo.text}</p>
        )}
        <span style={{ ...styles.priority, background: pc.bg, color: pc.color }}>{todo.priority}</span>
      </div>
      <div style={styles.actions}>
        {!todo.completed && (
          <button onClick={() => setEditing(true)} style={styles.actionBtn} title="Edit">✏️</button>
        )}
        <button onClick={() => onDelete(todo.id)} style={styles.actionBtn} title="Delete">🗑️</button>
      </div>
    </div>
  );
}

function TodoList({ todos, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) {
    return (
      <div style={styles.empty}>
        <div style={styles.emptyIcon}>📋</div>
        <p style={styles.emptyText}>No tasks here!</p>
        <p style={styles.emptySubtext}>Add a task above to get started.</p>
      </div>
    );
  }

  return (
    <div style={styles.list}>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
}

const styles = {
  list: { display: 'flex', flexDirection: 'column', gap: '8px' },
  item: {
    background: '#fff', borderRadius: '12px', padding: '14px 16px',
    display: 'flex', alignItems: 'center', gap: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.07)', transition: 'all 0.2s',
    border: '1.5px solid transparent'
  },
  itemDone: { opacity: 0.65, background: '#fafafa' },
  check: {
    width: '24px', height: '24px', borderRadius: '50%', flexShrink: 0,
    border: '2px solid #d0d0d0', background: 'transparent',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '0.75rem', fontWeight: 700, color: '#fff', transition: 'all 0.2s'
  },
  checkDone: { background: 'linear-gradient(135deg, #667eea, #764ba2)', borderColor: '#667eea', },
  content: { flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' },
  text: { fontSize: '0.95rem', fontWeight: 500, color: '#1a1a2e' },
  textDone: { textDecoration: 'line-through', color: '#aaa' },
  priority: {
    fontSize: '0.7rem', fontWeight: 600, padding: '2px 8px',
    borderRadius: '10px', textTransform: 'uppercase', letterSpacing: '0.05em',
    alignSelf: 'flex-start'
  },
  actions: { display: 'flex', gap: '4px' },
  actionBtn: { background: 'none', border: 'none', fontSize: '0.9rem', padding: '4px', borderRadius: '6px' },
  editInput: {
    border: '1.5px solid #667eea', borderRadius: '6px', padding: '4px 8px',
    fontSize: '0.95rem', outline: 'none', width: '100%'
  },
  empty: {
    background: '#fff', borderRadius: '16px', padding: '3rem 1rem',
    textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
  },
  emptyIcon: { fontSize: '3rem', marginBottom: '1rem' },
  emptyText: { fontWeight: 600, fontSize: '1rem', color: '#555', marginBottom: '4px' },
  emptySubtext: { fontSize: '0.85rem', color: '#aaa' }
};

export default TodoList;
