import { fetchTodos } from './actions';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';

export const TodoList = async () => {
  const tasks = await fetchTodos();

  return (
    <div className="bg-gray-400 rounded-3xl p-8">
      <div className="flex flex-col justify-center items-center gap-2">
        <h1 className="font-bold text-xl text-white">Todo List</h1>
        <TodoForm />
      </div>
      <ul className="mt-4">
        {tasks.map((task) => (
          <TodoItem key={task._id} task={task} />
        ))}
      </ul>
    </div>
  );
};
