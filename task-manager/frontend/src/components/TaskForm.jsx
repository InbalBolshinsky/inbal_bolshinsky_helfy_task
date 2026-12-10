import { useState } from 'react';

function TaskForm({ editingTask, onSubmit, onCancel }) {
  // if we are editing, start with the task's values, otherwise start empty
  const [title, setTitle] = useState(editingTask ? editingTask.title : '');
  const [description, setDescription] = useState(editingTask ? editingTask.description : '');
  const [priority, setPriority] = useState(editingTask ? editingTask.priority : 'medium');
  const [formError, setFormError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    // basic validation before sending to the server
    if (title.trim() === '') {
      setFormError('Title is required');
      return;
    }

    setFormError('');

    const success = await onSubmit({ title, description, priority });

    // clear the form after adding a new task
    if (success && !editingTask) {
      setTitle('');
      setDescription('');
      setPriority('medium');
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{editingTask ? 'Edit Task' : 'Add New Task'}</h2>

      {formError && <p className="error">{formError}</p>}

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <div className="form-actions">
        <button type="submit">{editingTask ? 'Save' : 'Add Task'}</button>
        {editingTask && (
          <button type="button" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;