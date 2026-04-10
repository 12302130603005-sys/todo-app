import TaskItem from './TaskItem';

const TaskList = ({ tasks, onUpdate, onDelete, busyId }) => {
  if (!tasks.length) {
    return <div className="empty-state">No tasks found. Add your first task to get started.</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onUpdate={onUpdate}
          onDelete={onDelete}
          busyId={busyId}
        />
      ))}
    </div>
  );
};

export default TaskList;
