import { useState } from "react";
import "./App.css";
import "./index.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Add Task
  const addTask = () => {
    if (task.trim() === "") return;
    setTodos([...todos, { 
      text: task, 
      completed: false, 
      id: Date.now(), 
      startTime: new Date().toLocaleTimeString(),
      endTime: null
    }]);
    setTask("");
  };

  // Delete Task
  const deleteTask = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
  };

  // Set completion via select (yes/no)
  const setCompletion = (id, value) => {
    const updated = todos.map((t) => 
      t.id === id ? { 
        ...t, 
        completed: value,
        endTime: value ? new Date().toLocaleTimeString() : null
      } : t
    );
    setTodos(updated);
  };

  return (
    <div className="container">

      <div className="todo-app">
        <h1>Todo App</h1>

        {/* Input Section */}
        <div className="input-section">
          <input
            type="text"
            placeholder="Enter task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTask}>Add</button>
        </div>

        {/* Date Display */}
        <div style={{marginTop: '20px', padding: '10px', textAlign: 'center', fontSize: '16px', fontWeight: 'bold', color: '#333'}}>
          {new Date().toLocaleDateString()}
        </div>

        {/* Pending Tasks */}
        <div className="pending-list" style={{marginTop: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '6px'}}>
          <h2>Pending</h2>
          {todos.filter(t => !t.completed).map((todo) => (
            <div className="todo-item" key={todo.id} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px'}}>
              <span>{todo.text}</span>
              <div>
                <select value={todo.completed ? 'yes' : 'no'} onChange={(e) => setCompletion(todo.id, e.target.value === 'yes')}>
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </select>
                <button className="delete-btn" onClick={() => deleteTask(todo.id)} style={{marginLeft: '8px'}}>Delete</button>
              </div>
            </div>
          ))}
        </div>

        {/* Completed Tasks */}
        <div className="completed-list" style={{marginTop: '20px', padding: '15px', border: '1px solid #4caf50', borderRadius: '6px', background: '#f0fff4'}}>
          <h2>Completed</h2>
          {todos.filter(t => t.completed).map((todo) => (
            <div className="todo-item" key={todo.id} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px'}}>
              <span style={{textDecoration: 'line-through', color: '#4caf50'}}>{todo.text}</span>
              <div>
                <select value={todo.completed ? 'yes' : 'no'} onChange={(e) => setCompletion(todo.id, e.target.value === 'yes')}>
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </select>
                <button className="delete-btn" onClick={() => deleteTask(todo.id)} style={{marginLeft: '8px'}}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default App;