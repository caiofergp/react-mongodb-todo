import { addTodo } from "./actions";
import AddButton from "./AddButton";

const TodoForm = () => {

    return (
        <form action={addTodo} className="flex gap-4 w-full"> 
            <input
                name="task"
                type="text"
                placeholder="Add your new todo"
                className="flex-1 rounded-lg p-2 bg-white"
            />
            <AddButton />     
        </form>
    )
}

export default TodoForm;