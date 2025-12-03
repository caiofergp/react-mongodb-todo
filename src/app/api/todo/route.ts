import { connectDB } from '@/lib/mongoose';
import Todo from '@/models/Todo';

export async function GET() {
  await connectDB();
  const todos = await Todo.find()
    .collation({ locale: 'en', numericOrdering: true })
    .sort({ name: 1 });

  return Response.json(todos);
}

export async function POST(request: Request) {
  await connectDB();
  const data = (await request.json()) as { name: string; completed: boolean };
  const todos = await Todo.create(data);

  return Response.json(todos);
}

export async function PUT(request: Request) {
  await connectDB();
  const { id, completed } = (await request.json()) as {
    id: string;
    completed: boolean;
  };
  const todo = await Todo.findByIdAndUpdate(id, { completed }, { new: true });

  return Response.json(todo);
}

export async function DELETE(request: Request) {
  await connectDB();
  const { id } = (await request.json()) as { id: string };
  await Todo.findByIdAndDelete(id);

  return new Response('Todo deleted successfully');
}
