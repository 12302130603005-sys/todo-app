import { useState } from 'react';
import { formatDate } from '../utils/formatDate';

const TaskItem = ({ task, onUpdate, onDelete, busyId }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const isBusy = busyId === task._id;

  const handleSave = async () => {
    const ok = await onUpdate(task._id, { title });
    if (ok) setIsEditing(false);
  };

  return (
    <div className={`task-card ${task.isCompleted ? 'completed' : ''}`}>
      <div className="task-main">
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={task.isCompleted}
            disabled={isBusy}
            onChange={() => onUpdate(task._id, { isCompleted: !task.isCompleted })}
          />
          <span>{task.isCompleted ? 'Completed' : 'Pending'}</span>
        </label>

        {isEditing ? (
          <div className="edit-row">
            <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} />
            <button onClick={handleSave} disabled={isBusy}>Save</button>
            <button className="ghost-btn" onClick={() => { setTitle(task.title); setIsEditing(false); }} disabled={isBusy}>
              Cancel
            </button>
          </div>
        ) : (
          <>
            <h3>{task.title}</h3>
            <p>Created: {formatDate(task.createdAt)}</p>
          </>
        )}
      </div>

      {!isEditing && (
        <div className="task-actions">
          <button className="ghost-btn" onClick={() => setIsEditing(true)} disabled={isBusy}>Edit</button>
          <button className="danger-btn" onClick={() => onDelete(task._id)} disabled={isBusy}>
            {isBusy ? 'Please wait...' : 'Delete'}
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
