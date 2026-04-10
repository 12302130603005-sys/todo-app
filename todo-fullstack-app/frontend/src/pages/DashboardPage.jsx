import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import Loader from '../components/Loader';
import Navbar from '../components/Navbar';
import TaskFilters from '../components/TaskFilters';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [filters, setFilters] = useState({ search: '', sort: 'newest', status: 'all' });

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.isCompleted).length;
    return {
      total: tasks.length,
      completed,
      pending: tasks.length - completed
    };
  }, [tasks]);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/tasks', { params: filters });
      setTasks(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchTasks();
    }, 250);

    return () => clearTimeout(delay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.search, filters.sort, filters.status]);

  const handleAddTask = async (title) => {
    setAdding(true);
    try {
      const { data } = await api.post('/tasks', { title });
      setTasks((prev) => [data, ...prev]);
      toast.success('Task added');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add task');
      return false;
    } finally {
      setAdding(false);
    }
  };

  const handleUpdateTask = async (taskId, updates) => {
    setBusyId(taskId);
    try {
      const { data } = await api.put(`/tasks/${taskId}`, updates);
      setTasks((prev) => prev.map((task) => (task._id === taskId ? data : task)));
      toast.success('Task updated');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update task');
      return false;
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteTask = async (taskId) => {
    setBusyId(taskId);
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks((prev) => prev.filter((task) => task._id !== taskId));
      toast.success('Task deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete task');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="dashboard-page">
      <Navbar user={user} onLogout={logout} />

      <main className="dashboard-container">
        <section className="hero-card">
          <div>
            <h2>Your personal productivity dashboard</h2>
            <p>Create, update, search, and organize tasks with secure JWT-based access.</p>
          </div>
          <div className="stats-grid">
            <div className="stat-card"><strong>{stats.total}</strong><span>Total</span></div>
            <div className="stat-card"><strong>{stats.completed}</strong><span>Completed</span></div>
            <div className="stat-card"><strong>{stats.pending}</strong><span>Pending</span></div>
          </div>
        </section>

        <TaskForm onSubmit={handleAddTask} loading={adding} />
        <TaskFilters filters={filters} onChange={setFilters} />

        {loading ? (
          <Loader text="Loading tasks..." />
        ) : (
          <TaskList tasks={tasks} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} busyId={busyId} />
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
