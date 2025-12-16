import Task from '../models/Task.js';
import User from '../models/User.js';

// Admin: get all tasks, User: get own tasks
export const getTasks = async (req, res) => {
  try {
    let tasks;
    if (req.user.role === 'admin') {
      tasks = await Task.find().populate('userId', 'name email');
    } else {
      // User only sees tasks assigned to them
      tasks = await Task.find({ userId: req.user._id });
    }
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const createTask = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only admin can create tasks' });
    }
    const { title, description, dueDate, status, userId } = req.body;
    if (!userId) {
      return res.status(400).json({ message: 'userId is required to assign task' });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Assigned user not found' });
    }
    const task = await Task.create({
      title,
      description,
      dueDate,
      status,
      userId
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    let task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    // Only admin can reassign tasks (change userId)
    if (req.body.userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only admin can reassign tasks' });
    }
    // Users can only update their own tasks
    if (req.user.role !== 'admin' && task.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }
    // If admin, allow all fields; if user, only allow status/description/title/dueDate
    let updateFields = req.body;
    if (req.user.role !== 'admin') {
      updateFields = {
        title: req.body.title,
        description: req.body.description,
        dueDate: req.body.dueDate,
        status: req.body.status
      };
    }
    task = await Task.findByIdAndUpdate(id, updateFields, { new: true });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    // Only admin or assigned user can delete
    if (req.user.role !== 'admin' && task.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }
    await Task.findByIdAndDelete(id);
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Admin only: get all users
export const getUsers = async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
