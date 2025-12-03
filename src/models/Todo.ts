import mongoose, { InferSchemaType } from 'mongoose';

const TodoSchema = new mongoose.Schema({
  name: String,
  completed: Boolean,
});

export type TodoType = InferSchemaType<typeof TodoSchema> & { _id: string };

export default mongoose.models.Todo || mongoose.model('Todo', TodoSchema);
