import type { Task } from '@/lib/types/task';

let tasks: Task[] = [];
let nextId = 1;

export async function getTasks(): Promise<Task[]> {
    return tasks;
}

export async function createTask(title: string) {
    tasks.push({ id: nextId++, done: false, title });
}

export async function updateTask(id: number, data: Partial<Omit<Task, 'id'>>) {
    tasks = tasks.map((task) => (task.id === id ? { ...task, ...data } : task));
}

export async function deleteTask(id: number) {
    tasks = tasks.filter((task) => task.id !== id);
}
