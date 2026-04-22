const mongoose = require('mongoose');
const Task = require('../models/Task');
const { validateTask } = require('../validators/task.validator');

exports.createTask = async (req, res) => {
  try {
    const { error, value } = validateTask(req.body);
    if (error) {
      return res.status(400).json({
        message: error.details[0].message,
        status: 400,
      });
    }

    const task = await Task.create({
      ...value,
      userId: req.user.id,
    });

    const populatedTask = await Task.findById(task._id).populate('userId', 'name email role');

    res.status(201).json({
      message: 'Task created successfully',
      status: 201,
      task: mapTask(populatedTask),
    });
  } catch (error) {
    console.error('Task creation error:', error);
    res.status(500).json({
      message: 'Task creation failed',
      error: error.message,
      status: 500,
    });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const { status, priority, page = 1, limit = 10 } = req.query;
    const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
    const limitNumber = Math.max(parseInt(limit, 10) || 10, 1);
    const skip = (pageNumber - 1) * limitNumber;

    const filter = req.user.role === 'admin' ? {} : { userId: req.user.id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    const [count, tasks] = await Promise.all([
      Task.countDocuments(filter),
      Task.find(filter)
        .populate('userId', 'name email role')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNumber),
    ]);

    res.status(200).json({
      message: 'Tasks retrieved successfully',
      status: 200,
      count,
      page: pageNumber,
      limit: limitNumber,
      totalPages: Math.ceil(count / limitNumber) || 1,
      tasks: tasks.map(mapTask),
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({
      message: 'Failed to retrieve tasks',
      error: error.message,
      status: 500,
    });
  }
};

exports.getTaskById = async (req, res) => {
  try {
    const { taskId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(404).json({ message: 'Task not found', status: 404 });
    }

    const task = await Task.findById(taskId).populate('userId', 'name email role');

    if (!task) {
      return res.status(404).json({
        message: 'Task not found',
        status: 404,
      });
    }

    if (task.userId._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        message: 'Access denied',
        status: 403,
      });
    }

    res.status(200).json({
      message: 'Task retrieved successfully',
      status: 200,
      task: mapTask(task),
    });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({
      message: 'Failed to retrieve task',
      error: error.message,
      status: 500,
    });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(404).json({ message: 'Task not found', status: 404 });
    }

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({
        message: 'Task not found',
        status: 404,
      });
    }

    if (task.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        message: 'Access denied',
        status: 403,
      });
    }

    const { error, value } = validateTask(req.body, true);
    if (error) {
      return res.status(400).json({
        message: error.details[0].message,
        status: 400,
      });
    }

    Object.assign(task, value);
    await task.save();

    const populatedTask = await Task.findById(task._id).populate('userId', 'name email role');

    res.status(200).json({
      message: 'Task updated successfully',
      status: 200,
      task: mapTask(populatedTask),
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({
      message: 'Task update failed',
      error: error.message,
      status: 500,
    });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(404).json({ message: 'Task not found', status: 404 });
    }

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({
        message: 'Task not found',
        status: 404,
      });
    }

    if (task.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        message: 'Access denied',
        status: 403,
      });
    }

    await Task.findByIdAndDelete(taskId);

    res.status(200).json({
      message: 'Task deleted successfully',
      status: 200,
    });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({
      message: 'Task deletion failed',
      error: error.message,
      status: 500,
    });
  }
};

exports.getTaskStats = async (req, res) => {
  try {
    const match = req.user.role === 'admin' ? {} : { userId: new mongoose.Types.ObjectId(req.user.id) };

    const stats = await Task.aggregate([
      { $match: match },
      { $group: { _id: '$status', count: { $sum: 1 } } },
      { $project: { _id: 0, status: '$_id', count: 1 } },
      { $sort: { status: 1 } },
    ]);

    res.status(200).json({
      message: 'Task statistics retrieved',
      status: 200,
      stats,
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      message: 'Failed to retrieve statistics',
      error: error.message,
      status: 500,
    });
  }
};

function mapTask(taskDoc) {
  const task = taskDoc.toJSON();
  if (task.userId && typeof task.userId === 'object') {
    task.user = {
      id: task.userId._id ? task.userId._id.toString() : task.userId.id,
      name: task.userId.name,
      email: task.userId.email,
      role: task.userId.role,
    };
    delete task.userId;
  }
  return task;
}
