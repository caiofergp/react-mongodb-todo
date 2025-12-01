'use server'

import { TodoType } from "@/models/Todo";
import { updateTag } from "next/cache";

export const fetchTodos = async () => {
    const res = await fetch(`${process.env.API_URL}/todo`, {
        method: 'GET',
        next: {
            tags: ['addTodo', 'deleteTodo', 'toggleTodo'],
        }
    });

    if(!res.ok) {
        throw new Error('Failed to fetch todos');
    }

    return res.json() as Promise<TodoType[]>;
}

export const addTodo = async (formData: FormData) => {
    const task = formData.get('task')?.valueOf();

    if (typeof task !== 'string' || task.length === 0) {
        return;
    }
    
    await fetch(`${process.env.API_URL}/todo`, {
        method: 'POST',
        body: JSON.stringify({ name: task, completed: false }),
        headers: {
            'Content-Type': 'application/json'
        }
    });

    await new Promise((r) => setTimeout(r, 800));

    updateTag('addTodo');
}

export const toggleTodo = async (id: string, completed: boolean) => {
    await fetch(`${process.env.API_URL}/todo`, {
        method: 'PUT',
        body: JSON.stringify({ id, completed }),
        headers: {
            'Content-Type': 'application/json'
        }
    });

    updateTag('toggleTodo');
}

export const deleteTodo = async (id: string) => {
    await fetch(`${process.env.API_URL}/todo`, {
        method: 'DELETE',
        body: JSON.stringify({ id }),
        headers: {
            'Content-Type': 'application/json'
        }
    });

    updateTag('deleteTodo');
}