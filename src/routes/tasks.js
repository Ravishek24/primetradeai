import express from 'express';
import { body, validationResult } from 'express-validator';
import { Task } from '../models/Task.js';
import { auth, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(auth);

router.get('/', async (req, res, next) => {
  try {
    const query = req.user.role === 'admin' ? {} : { owner: req.user._id };
    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (err) {
    next(err);
  }
});

router.post(
  '/',
  [body('title').trim().notEmpty().withMessage('Title is required')],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { title, description, status } = req.body;
      const task = await Task.create({
        title,
        description,
        status,
        owner: req.user._id,
      });
      res.status(201).json({ task });
    } catch (err) {
      next(err);
    }
  }
);

router.patch(
  '/:id',
  [
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('status')
      .optional()
      .isIn(['pending', 'in_progress', 'completed'])
      .withMessage('Invalid status'),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { id } = req.params;
      const updates = req.body;

      const task = await Task.findById(id);
      if (!task) {
        return res.status(404).json({ message: 'Task not found' });
      }

      if (req.user.role !== 'admin' && task.owner.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Forbidden: cannot modify this task' });
      }

      Object.assign(task, updates);
      await task.save();
      res.json({ task });
    } catch (err) {
      next(err);
    }
  }
);

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (req.user.role !== 'admin' && task.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden: cannot delete this task' });
    }

    await task.deleteOne();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

router.delete(
  '/',
  requireRole('admin'),
  async (req, res, next) => {
    try {
      await Task.deleteMany({});
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
);

export default router;

