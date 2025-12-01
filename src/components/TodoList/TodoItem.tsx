'use client';

import { TodoType } from "@/models/Todo";
import { deleteTodo, toggleTodo } from "./actions";
import { useTransition } from "react";

const TodoItem = ({ task }: { task: TodoType }) => {
    const [isPending, startTransition] = useTransition();

  return (
    <li
      key={task._id}
      className="flex justify-between items-center bg-white hover:bg-gray-200 rounded-lg p-4 mb-2 cursor-pointer"
      onClick={() => toggleTodo(task._id, !task.completed)}
    >
      <div className="flex gap-1">
        {task.completed && <span>✓</span>}
        <span className={task.completed ? 'line-through' : ''}>{task.name}</span>
      </div>
      <button
            onClick={() => startTransition(() => deleteTodo(task._id))}
            className="bg-red-500 text-white px-2 py-1 rounded cursor-pointer"
            disabled={isPending}
        >
            {isPending ? 'Deleting...' : 'Delete'}
        </button>
    </li>
  );
};

export default TodoItem;
