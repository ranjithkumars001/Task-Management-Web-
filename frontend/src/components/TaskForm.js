import React, { useState, useEffect } from 'react';

export default function TaskForm({ task, onSubmit, onCancel, users }) {
  const [title, setTitle] = useState(task ? task.title : '');
  const [description, setDescription] = useState(task ? task.description : '');
  const [dueDate, setDueDate] = useState(task ? (task.dueDate ? task.dueDate.substring(0,10) : '') : '');
  const [status, setStatus] = useState(task ? task.status : 'Pending');
  const [userId, setUserId] = useState(task && task.userId ? (task.userId._id || task.userId) : (users && users[0]?._id || ''));

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setDueDate(task.dueDate ? task.dueDate.substring(0,10) : '');
      setStatus(task.status);
      setUserId(task.userId?._id || task.userId || (users && users[0]?._id || ''));
    }
  }, [task, users]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { title, description, dueDate, status };
    if (users) data.userId = userId;
    onSubmit(data);
    if (!task) {
      setTitle(''); setDescription(''); setDueDate(''); setStatus('Pending');
      if (users) setUserId(users[0]?._id || '');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="container" style={{marginBottom:10}}>
      <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
      <input type="text" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
      <select value={status} onChange={e => setStatus(e.target.value)}>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>
      {users && (
        <select value={userId} onChange={e => setUserId(e.target.value)} required>
          {users.map(u => (
            <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
          ))}
        </select>
      )}
      <button type="submit">{task ? 'Update' : 'Create'} Task</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
