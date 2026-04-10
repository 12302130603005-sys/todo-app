import { useState } from 'react';

const TaskForm = ({ onSubmit, loading }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const didSave = await onSubmit(title);
    if (didSave) setTitle('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={200}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Saving...' : 'Add Task'}
      </button>
    </form>
  );
};

export default TaskForm;
