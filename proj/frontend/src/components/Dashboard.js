import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Dashboard.css';

function Dashboard({ token, user, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [status, setStatus] = useState('pending');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('all');
  const [taskStats, setTaskStats] = useState({});

  const apiClient = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  useEffect(() => {
    fetchTasks();
    fetchStats();
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        setSuccess('');
        setError('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [success, error]);

  const fetchTasks = async () => {
    try {
      const response = await apiClient.get('/api/v1/tasks');
      setTasks(response.data.tasks);
    } catch (err) {
      setError('Failed to load tasks');
      console.error(err);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await apiClient.get('/api/v1/tasks/stats');
      const stats = {};
      response.data.stats.forEach(item => {
        stats[item.status] = item.count;
      });
      setTaskStats(stats);
    } catch (err) {
      console.error('Failed to load stats', err);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Task title is required');
      return;
    }

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (editingId) {
        await apiClient.put(`/api/v1/tasks/${editingId}`, {
          title,
          description,
          priority,
          status,
        });
        setSuccess('Task updated successfully');
        setEditingId(null);
      } else {
        await apiClient.post('/api/v1/tasks', {
          title,
          description,
          priority,
        });
        setSuccess('Task created successfully');
      }

      setTitle('');
      setDescription('');
      setPriority('medium');
      setStatus('pending');
      fetchTasks();
      fetchStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await apiClient.delete(`/api/v1/tasks/${taskId}`);
        setSuccess('Task deleted successfully');
        fetchTasks();
        fetchStats();
      } catch (err) {
        setError('Failed to delete task');
      }
    }
  };

  const handleEditTask = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setStatus(task.status);
    window.scrollTo(0, 0);
  };

  const handleCancel = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setPriority('medium');
    setStatus('pending');
  };

  const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>📋 Task Manager</h1>
        </div>
        <div className="header-right">
          <div className="user-info">
            <span className="user-name">👤 {user?.name}</span>
            <span className="user-email">{user?.email}</span>
          </div>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </header>

      <main className="dashboard-content">
        {/* Statistics */}
        <section className="stats-section">
          <div className="stat-card">
            <div className="stat-value">{tasks.length}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="stat-card pending">
            <div className="stat-value">{taskStats.pending || 0}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card progress">
            <div className="stat-value">{taskStats.in_progress || 0}</div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-card completed">
            <div className="stat-value">{taskStats.completed || 0}</div>
            <div className="stat-label">Completed</div>
          </div>
        </section>

        {/* Task Form */}
        <section className="task-form-section">
          <h2>{editingId ? '✏️ Edit Task' : '➕ Add New Task'}</h2>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <form onSubmit={handleAddTask}>
            <div className="form-group">
              <label>Task Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title"
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter task description (optional)"
                rows="3"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Priority</label>
                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                  <option value="low">🟢 Low</option>
                  <option value="medium">🟡 Medium</option>
                  <option value="high">🔴 High</option>
                </select>
              </div>

              {editingId && (
                <div className="form-group">
                  <label>Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="pending">⏳ Pending</option>
                    <option value="in_progress">🔄 In Progress</option>
                    <option value="completed">✅ Completed</option>
                  </select>
                </div>
              )}
            </div>

            <div className="form-actions">
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? 'Saving...' : editingId ? 'Update Task' : 'Add Task'}
              </button>
              {editingId && (
                <button type="button" onClick={handleCancel} className="btn-secondary">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Tasks List */}
        <section className="tasks-list-section">
          <div className="section-header">
            <h2>📚 Your Tasks</h2>
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All ({tasks.length})
              </button>
              <button 
                className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
                onClick={() => setFilter('pending')}
              >
                Pending
              </button>
              <button 
                className={`filter-btn ${filter === 'in_progress' ? 'active' : ''}`}
                onClick={() => setFilter('in_progress')}
              >
                In Progress
              </button>
              <button 
                className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                onClick={() => setFilter('completed')}
              >
                Completed
              </button>
            </div>
          </div>

          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <p>📭 No tasks found</p>
              <p className="subtitle">Create your first task to get started!</p>
            </div>
          ) : (
            <div className="tasks-grid">
              {filteredTasks.map((task) => (
                <div key={task.id} className={`task-card priority-${task.priority}`}>
                  <div className="task-header">
                    <h3>{task.title}</h3>
                    <span className={`status-badge status-${task.status}`}>
                      {task.status === 'pending' && '⏳'}
                      {task.status === 'in_progress' && '🔄'}
                      {task.status === 'completed' && '✅'}
                      {' ' + task.status.replace('_', ' ')}
                    </span>
                  </div>
                  {task.description && <p className="task-description">{task.description}</p>}
                  <div className="task-meta">
                    <span className={`priority-badge priority-${task.priority}`}>
                      {task.priority === 'low' && '🟢'}
                      {task.priority === 'medium' && '🟡'}
                      {task.priority === 'high' && '🔴'}
                      {' ' + task.priority}
                    </span>
                    <span className="created-date">
                      {new Date(task.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="task-actions">
                    <button onClick={() => handleEditTask(task)} className="edit-btn">
                      ✏️ Edit
                    </button>
                    <button onClick={() => handleDeleteTask(task.id)} className="delete-btn">
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;