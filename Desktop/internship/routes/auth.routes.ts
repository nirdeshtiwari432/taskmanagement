// ===== routes/auth.routes.ts =====
import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';


const router = Router();


router.post('/register', async (req: Request, res: Response) => {
const user = await User.create(req.body);
res.json(user);
});


router.post('/login', async (req: Request, res: Response) => {
const { email, password } = req.body;
const user = await User.findOne({ email });


if (!user || !(await user.comparePassword(password)))
return res.status(401).json({ message: 'Invalid credentials' });


const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string);
res.json({ token });
});


export default router;