import { useState, useEffect } from 'react';
import { getTasks } from './services/api';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // load the tasks once, when the page opens
  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (err) {
        setError('Could not load tasks: ' + err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  return (
    <div className="app">
      <h1>Task Manager</h1>

      {loading && <p>Loading tasks...</p>}

      {error && <p className="error">{error}</p>}

      {/* temporary list - will be replaced by TaskList */}
      {!loading && !error && (
        <ul>
          {tasks.map(task => (
            <li key={task.id}>{task.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;