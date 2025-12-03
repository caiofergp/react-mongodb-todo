import { TodoList } from '@/components/TodoList';

export default function Home() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200 p-12 overflow-auto">
      <div className="w-7xl">
        <TodoList />
      </div>
    </div>
  );
}
