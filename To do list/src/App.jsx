import React, { useState } from 'react';
import './App.css';

function App() {
  const [todo, setTodo] = useState('');
  const [todolist, setTodoList] = useState([]);
  const addTodo = () => {
    if(todo.trim()==='') return;
    setTodoList([...todolist, { id: Date.now(),text: todo,completed: false}])
    setTodo('');
  }
  return (
    <div>
      <h1>To-Do List</h1>
      <div className="input-container">
        <input 
          type="text" 
          placeholder="Add a new task..." 
          value={todo} 
          onChange={(e) => setTodo(e.target.value)} 
        />
        <button className='add-btn' onClick={addTodo}>Add</button>
      </div>
      <ul className='todo-list'>
        {todolist.map((item) =>
        <li key={item.id}>{item.text}</li>)}
      </ul>
    </div>
  );
}

export default App;
