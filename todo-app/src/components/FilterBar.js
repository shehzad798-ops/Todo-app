import React from 'react';

function FilterBar({ filter, setFilter, search, setSearch, activeCount, completedCount }) {
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'active', label: `Active (${activeCount})` },
    { key: 'completed', label: `Done (${completedCount})` }
  ];

  return (
    <div style={styles.card}>
      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="🔍  Search tasks..."
        style={styles.search}
      />
      <div style={styles.tabs}>
        {filters.map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            style={{ ...styles.tab, ...(filter === f.key ? styles.tabActive : {}) }}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#fff', borderRadius: '16px', padding: '1rem 1.25rem',
    display: 'flex', flexDirection: 'column', gap: '10px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
  },
  search: {
    border: '2px solid #e8eaf0', borderRadius: '10px', padding: '10px 14px',
    fontSize: '0.9rem', outline: 'none', width: '100%'
  },
  tabs: { display: 'flex', gap: '6px' },
  tab: {
    flex: 1, padding: '8px', borderRadius: '8px', border: 'none',
    background: '#f5f5f5', color: '#888', fontSize: '0.82rem', fontWeight: 500,
    transition: 'all 0.15s'
  },
  tabActive: { background: 'linear-gradient(135deg, #667eea, #764ba2)', color: '#fff' }
};

export default FilterBar;
