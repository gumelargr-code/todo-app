'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [darkMode, setDarkMode] = useState(false);

  // Load data dari localStorage 
  useEffect(() => {
    const saved = localStorage.getItem('todos');
    const savedDarkMode = localStorage.getItem('darkMode');
    if (saved) {
      setTodos(JSON.parse(saved));
    }
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Simpan ke localStorage 
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Simpan dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  function addTodo() {
    console.log('Tombol diklik, input:', input);
    if (input.trim() === '') return;
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInput('');
  }

  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      addTodo();
    }
  }

  // Filter todos berdasarkan pilihan filter
  const getFilteredTodos = () => {
    if (filter === 'active') {
      return todos.filter((t) => !t.completed);
    } else if (filter === 'completed') {
      return todos.filter((t) => t.completed);
    }
    return todos; // all
  };

  const filteredTodos = getFilteredTodos();
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <main className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-100'} flex items-center justify-center p-4 transition-colors`}>
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-md w-full max-w-md p-6 transition-colors`}>
        {/* Header dengan Dark Mode Toggle */}
        <div className="flex items-center justify-between mb-4">
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            📝 Todo List
          </h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition ${
              darkMode
                ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            title={darkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        {/* Input untuk menambah todo */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tambah tugas baru..."
            className={`flex-1 border ${
              darkMode
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-blue-500'
                : 'bg-white border-gray-300 text-gray-800 placeholder-gray-400 focus:ring-blue-400'
            } rounded-lg px-3 py-2 focus:outline-none focus:ring-2 transition`}
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Tambah
          </button>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 py-2 px-3 rounded-lg font-medium transition ${
              filter === 'all'
                ? 'bg-blue-500 text-white'
                : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`flex-1 py-2 px-3 rounded-lg font-medium transition ${
              filter === 'active'
                ? 'bg-blue-500 text-white'
                : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Aktif
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`flex-1 py-2 px-3 rounded-lg font-medium transition ${
              filter === 'completed'
                ? 'bg-blue-500 text-white'
                : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Selesai
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-2">
          {filteredTodos.length === 0 && (
            <p className={`${darkMode ? 'text-gray-500' : 'text-gray-400'} text-sm text-center py-4`}>
              {filter === 'completed' && todos.length > 0
                ? 'Belum ada tugas yang selesai'
                : filter === 'active' && todos.length > 0
                ? 'Semua tugas sudah selesai! 🎉'
                : 'Belum ada tugas. Yuk tambahin!'}
            </p>
          )}
          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center justify-between rounded-lg px-3 py-2 transition ${
                darkMode ? 'bg-gray-700' : 'bg-gray-50'
              }`}
            >
              <span
                onClick={() => toggleTodo(todo.id)}
                className={`flex-1 cursor-pointer ${
                  todo.completed
                    ? darkMode
                      ? 'line-through text-gray-500'
                      : 'line-through text-gray-400'
                    : darkMode
                    ? 'text-white'
                    : 'text-gray-800'
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700 ml-2 text-sm"
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>

        {/* Progress Counter */}
        {todos.length > 0 && (
          <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'} mt-4 text-center`}>
            {completedCount} dari {todos.length} selesai
          </p>
        )}
      </div>
    </main>
  );
}