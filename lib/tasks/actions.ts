'use server';

import { revalidatePath } from 'next/cache';
import { createTask, deleteTask, updateTask } from '@/data/tasks';

export async function createAction(formData: FormData) {
    const title = formData.get('title') as string;

    if (title) {
        createTask(formData.get('title') as string);
        revalidatePath('/tasks');
    }
}

export async function renameAction(id: number, formData: FormData) {
    updateTask(id, { title: formData.get('title') as string });
    revalidatePath('/tasks');
}

export async function toggleAction(id: number, done: boolean) {
    updateTask(id, { done });
    revalidatePath('/tasks');
}

export async function deleteAction(id: number) {
    deleteTask(id);
    revalidatePath('/tasks');
}
