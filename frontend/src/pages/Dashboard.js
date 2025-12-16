import React, { useEffect, useState } from 'react';
import API from '../utils/api';
import { removeToken } from '../utils/auth';
import TaskForm from '../components/TaskForm';
import TaskChart from '../components/TaskChart';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const payload = JSON.parse(atob(token.split('.')[1]));
      setUser(payload);
      const res = await API.get('/tasks');
      setTasks(res.data);
      if (payload.role === 'admin') {
        const usersRes = await API.get('/tasks/users/all');
        setUsers(usersRes.data);
      }
    } catch (err) {
      // handle error
    }
  };

  const handleLogout = () => {
    removeToken();
    window.location.href = '/login';
  };

  const handleCreate = async (task) => {
    await API.post('/tasks', task);
    fetchData();
  };

  const handleUpdate = async (id, task) => {
    await API.put(`/tasks/${id}`, task);
    setEditingTask(null);
    fetchData();
  };

  const handleDelete = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchData();
  };

  const filteredTasks = tasks.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) &&
    (status ? t.status === status : true)
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: '#181c2f',
      backgroundImage: 'radial-gradient(circle at 80% 10%, #21d4fd22 0%, #181c2f 70%)',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      flexDirection: 'column',
      padding: '0',
    }}>
      <div style={{width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <TaskChart tasks={tasks} />
        <div className="container" style={{background: 'rgba(24,28,47,0.92)', color: '#fff', boxShadow: '0 8px 32px 0 #0008'}}>
          <h2>Dashboard</h2>
          <button onClick={handleLogout}>Logout</button>
          {user && user.role === 'admin' && (
            <div>
              <h3>All Users</h3>
              <ul>
                {users.map(u => (
                  <li key={u._id}>{u.name} ({u.email}) - {u.role}</li>
                ))}
              </ul>
            </div>
          )}
          <h3>Tasks</h3>
          <input placeholder="Search by title" value={search} onChange={e => setSearch(e.target.value)} />
          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
          {user && user.role === 'admin' && (
            <TaskForm onSubmit={handleCreate} users={users} />
          )}
          <ul>
            {filteredTasks.map(task => (
              <li key={task._id}>
                <b>{task.title}</b> - {task.description} | Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'N/A'} | Status: {task.status}
                {user && (user.role === 'admin' || task.userId === user.id || (task.userId && task.userId._id === user.id)) && (
                  <>
                    <button onClick={() => setEditingTask(task)}>Edit</button>
                    <button onClick={() => handleDelete(task._id)}>Delete</button>
                  </>
                )}
                {editingTask && editingTask._id === task._id && (
                  <TaskForm task={editingTask} onSubmit={t => handleUpdate(task._id, t)} onCancel={() => setEditingTask(null)} />
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
