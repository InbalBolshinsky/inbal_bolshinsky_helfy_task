import { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, toggleTask, deleteTask } from './services/api';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all');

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

  // create a new task
  async function handleCreate(taskData) {
    try {
      setError('');
      const newTask = await createTask(taskData);
      setTasks([...tasks, newTask]);
      return true;
    } catch (err) {
      setError('Could not create task: ' + err.message);
      return false;
    }
  }

  // save changes to an existing task
  async function handleUpdate(taskData) {
    try {
      setError('');
      const updatedTask = await updateTask(editingTask.id, taskData);
      setTasks(tasks.map(task => (task.id === updatedTask.id ? updatedTask : task)));
      setEditingTask(null);
      return true;
    } catch (err) {
      setError('Could not update task: ' + err.message);
      return false;
    }
  }

  // mark a task as completed / not completed
  async function handleToggle(id) {
    try {
      setError('');
      const updatedTask = await toggleTask(id);
      setTasks(tasks.map(task => (task.id === id ? updatedTask : task)));
    } catch (err) {
      setError('Could not update task: ' + err.message);
    }
  }

  // delete a task
  async function handleDelete(id) {
    try {
      setError('');
      await deleteTask(id);
      setTasks(tasks.filter(task => task.id !== id));

      // if the deleted task was open for editing, close the modal
      if (editingTask && editingTask.id === id) {
        setEditingTask(null);
      }
    } catch (err) {
      setError('Could not delete task: ' + err.message);
    }
  }

  // the tasks to show, based on the selected filter
  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') {
      return task.completed;
    }
    if (filter === 'pending') {
      return !task.completed;
    }
    return true;
  });

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <TaskForm onSubmit={handleCreate} />

      <TaskFilter filter={filter} onFilterChange={setFilter} />

      {loading && <p>Loading tasks...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && filteredTasks.length === 0 && (
        <p className="empty-message">No tasks to show</p>
      )}

      {!loading && (
        <TaskList
          tasks={filteredTasks}
          onToggle={handleToggle}
          onEdit={setEditingTask}
          onDelete={handleDelete}
        />
      )}

      {/* edit modal, only shown while editing */}
      {editingTask && (
        <div className="modal-overlay">
          <div className="modal">
            <TaskForm
              key={editingTask.id}
              editingTask={editingTask}
              onSubmit={handleUpdate}
              onCancel={() => setEditingTask(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;