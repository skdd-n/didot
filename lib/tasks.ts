import type { Task } from '@/lib/types/task';

export async function getTasks(): Promise<Task[]> {
    return [
        { id: 1, name: 'task1' },
        { id: 2, name: 'task2' },
        { id: 3, name: 'task3' },
    ];
}
