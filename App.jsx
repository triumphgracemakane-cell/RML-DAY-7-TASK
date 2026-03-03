import React, { useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState("");
  const [todoList, setTodoList] = useState([]); 

  
  const addTask = () => {
    if (task.trim() !== "") {
      setTodoList([...todoList, task]); 
      setTask(""); 
    }
  };

  
  const deleteTask = (index) => {
    const newList = todoList.filter((_, i) => i !== index);
    setTodoList(newList);
  };

  return (
    <div className="profile-container">
      <h1>My Todo App</h1>
      
      <div className="info-card"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px'
      }}>
        <input 
          type="text" 
          value={task} 
          onChange={(e) => setTask(e.target.value)} 
          placeholder="Enter a new task..."
          style={{ padding: '10px', width: '70%' }}
        />
        <button onClick={addTask} className="contact-btn" style={{ marginLeft: '10px', backgroundColor: '#05fc6c'}}>
          Add
        </button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        
        {todoList.map((item, index) => (
          <li key={index} className="info-card" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
            {item}
            <button 
              onClick={() => deleteTask(index)} 
              style={{ backgroundColor: 'red', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;