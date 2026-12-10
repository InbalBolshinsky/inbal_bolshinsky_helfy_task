function TaskItem({ task, onToggle, onEdit, onDelete }) {
  // ask before deleting
  function handleDelete() {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  }

  return (
    <div className={`task-item priority-${task.priority} ${task.completed ? 'completed' : ''}`}>
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
      </div>

      {task.description && <p className="task-description">{task.description}</p>}

      <p className="task-date">Created: {new Date(task.createdAt).toLocaleDateString()}</p>

      <div className="task-actions">
        <button className="btn-toggle" onClick={() => onToggle(task.id)}>
          {task.completed ? 'Undo' : 'Complete'}
        </button>
        <button className="btn-edit" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn-delete" onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;