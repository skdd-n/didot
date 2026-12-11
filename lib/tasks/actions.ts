'use server';

import { revalidatePath } from 'next/cache';
import { createTask, deleteTask, updateTask } from '@/data/tasks';

export async function createAction(formData: FormData) {
    const title = formData.get('title') as string;

    if (title) {
        await createTask(formData.get('title') as string);
        revalidatePath('/');
    }
}

export async function renameAction(id: string, formData: FormData) {
    const title = formData.get('title') as string;

    if (title) {
        await updateTask(id, { title });
        revalidatePath('/');
    }
}

export async function toggleAction(id: string, done: boolean) {
    await updateTask(id, { done });
    revalidatePath('/');
}

export async function deleteAction(id: string) {
    await deleteTask(id);
    revalidatePath('/');
}
