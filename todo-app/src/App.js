import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AddTodo from './components/AddTodo';
import FilterBar from './components/FilterBar';
import TodoList from './components/TodoList';
import Footer from './components/Footer';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Learn React hooks', completed: true, priority: 'high' },
      { id: 2, text: 'Build a Todo App', completed: false, priority: 'high' },
      { id: 3, text: 'Deploy to Vercel', completed: false, priority: 'medium' },
    ];
  });

  const [filter, setFilter] = useState('all'); // all | active | completed
  const [search, setSearch] = useState('');

  // Save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Add a new todo
  function addTodo(text, priority) {
    if (!text.trim()) return;
    setTodos(prev => [
      { id: Date.now(), text: text.trim(), completed: false, priority },
      ...prev
    ]);
  }

  // Toggle complete
  function toggleTodo(id) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  // Delete a todo
  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  // Edit a todo
  function editTodo(id, newText) {
    if (!newText.trim()) return;
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text: newText.trim() } : t));
  }

  // Clear all completed
  function clearCompleted() {
    setTodos(prev => prev.filter(t => !t.completed));
  }

  // Filtered + searched todos
  const filtered = todos.filter(t => {
    const matchFilter = filter === 'all' || (filter === 'active' && !t.completed) || (filter === 'completed' && t.completed);
    const matchSearch = t.text.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div style={styles.app}>
      <div style={styles.container}>
        <Header />
        <AddTodo onAdd={addTodo} />
        <FilterBar
          filter={filter} setFilter={setFilter}
          search={search} setSearch={setSearch}
          activeCount={activeCount} completedCount={completedCount}
        />
        <TodoList
          todos={filtered}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
        <Footer
          activeCount={activeCount}
          completedCount={completedCount}
          onClearCompleted={clearCompleted}
        />
      </div>
    </div>
  );
}

const styles = {
  app: { minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '2rem 1rem' },
  container: { maxWidth: '580px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }
};

export default App;
