// ===== models/Task.ts =====
import { Schema, model, Document, Types } from 'mongoose';


export interface ITask extends Document {
title: string;
description?: string;
status: 'todo' | 'in-progress' | 'done';
assignedTo?: Types.ObjectId;
createdBy: Types.ObjectId;
}


const taskSchema = new Schema<ITask>({
title: { type: String, required: true },
description: String,
status: { type: String, enum: ['todo', 'in-progress', 'done'], default: 'todo' },
assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });


export default model<ITask>('Task', taskSchema);