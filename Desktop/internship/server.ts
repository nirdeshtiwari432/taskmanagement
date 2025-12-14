// ===== server.ts =====
import express, { Application } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import dotenv from 'dotenv';


import authRoutes from './routes/auth.routes';
import taskRoutes from './routes/task.routes';
import { authMiddleware } from './middleware/auth.middleware';


dotenv.config();


const app: Application = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, { cors: { origin: '*' } });


app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGO_URI as string)
.then(() => console.log('MongoDB connected'))
.catch(console.error);


app.use('/api/auth', authRoutes);
app.use('/api/tasks', authMiddleware, taskRoutes(io));


io.on('connection', (socket) => {
console.log('Client connected:', socket.id);
});


const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on ${PORT}`));