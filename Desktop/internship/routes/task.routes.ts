import { Router, Response } from 'express';
import Task from '../models/Task';
import { AuthRequest } from '../middleware/auth.middleware';
import { Server } from 'socket.io';


export default (io: Server) => {
const router = Router();


router.post('/', async (req: AuthRequest, res: Response) => {
const task = await Task.create({ ...req.body, createdBy: req.user!.id });
io.emit('taskCreated', task);
res.json(task);
});


router.get('/', async (_req, res: Response) => {
const tasks = await Task.find().populate('assignedTo', 'name');
res.json(tasks);
});


router.put('/:id', async (req: AuthRequest, res: Response) => {
const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
io.emit('taskUpdated', task);
res.json(task);
});


router.delete('/:id', async (req: AuthRequest, res: Response) => {
await Task.findByIdAndDelete(req.params.id);
io.emit('taskDeleted', req.params.id);
res.json({ success: true });
});


return router;
};