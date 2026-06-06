import React, { useState } from 'react';

function App() {
 
  const [todos, setTodos] = useState([
    { id: 1, text: 'Изучить основы React', completed: false },
    { id: 2, text: 'Разобраться с Tailwind CSS', completed: false },
    { id: 3, text: 'Создать свой первый To-Do list', completed: false },
  ]);


  const [inputValue, setInputValue] = useState('');

  
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      id: Date.now(), 
      text: inputValue,
      completed: false,
    };

    setTodos([...todos, newTodo]); 
    setInputValue('');
  };

  
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
    
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Мой Список Задач
        </h1>

        
        <form onSubmit={handleAddTodo} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Что нужно сделать?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
          >
            Добавить
          </button>
        </form>

       
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 p-3 border border-gray-100 rounded-md bg-gray-50"
            >
              
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="w-5 h-5 cursor-pointer accent-blue-500"
              />
              
              
              <span
                className={`text-gray-700 cursor-pointer flex-1 ${
                  todo.completed ? 'line-through text-gray-400' : ''
                }`}
                onClick={() => toggleTodo(todo.id)}
              >
                {todo.text}
              </span>
            </li>
          ))}
        </ul>

     
        <div className="mt-6 text-sm text-center text-gray-500">
          Всего задач: {todos.length}
        </div>

      </div>
    </div>
  );
}

export default App;