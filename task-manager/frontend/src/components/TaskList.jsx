import TaskItem from './TaskItem';

function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  // no tasks at all
  if (tasks.length === 0) {
    return <p className="empty-message">No tasks to show</p>;
  }

  // only one task: show it without animation
  if (tasks.length === 1) {
    return (
      <div className="carousel">
        <div className="carousel-track static">
          <TaskItem
            task={tasks[0]}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      </div>
    );
  }

  // repeat the tasks until there are enough cards to fill the screen
  let loopTasks = [...tasks];
  while (loopTasks.length < 6) {
    loopTasks = [...loopTasks, ...tasks];
  }

  const carouselTasks = [...loopTasks, ...loopTasks];

  // if there are more cards = longer loop
  const duration = loopTasks.length * 4;

  return (
    <div className="carousel">
      <div className="carousel-track" style={{ animationDuration: `${duration}s` }}>
        {carouselTasks.map((task, index) => (
          <TaskItem
            key={`${task.id}-${index}`}
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;