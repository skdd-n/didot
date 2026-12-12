'use server';

import { revalidatePath } from 'next/cache';
import { createTask, deleteTask, updateTask } from '@/data/tasks';
import {
    createTaskSchema,
    deleteTaskSchema,
    renameTaskSchema,
    toggleTaskSchema,
} from '@/lib/validation/task';

export type FormState = { error?: string; title?: string };

export async function createAction(_prevState: FormState, formData: FormData): Promise<FormState> {
    const parsed = createTaskSchema.safeParse(Object.fromEntries(formData));

    if (!parsed.success) {
        return {
            error: parsed.error.issues[0].message,
            title: String(formData.get('title') as string),
        };
    }

    await createTask(parsed.data.title);
    revalidatePath('/');
    return {};
}

export async function renameAction(
    id: string,
    _prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const parsed = renameTaskSchema.safeParse({ id, title: formData.get('title') });

    if (!parsed.success) {
        return {
            error: parsed.error.issues[0].message,
            title: String(formData.get('title') ?? ''),
        };
    }

    await updateTask(parsed.data.id, { title: parsed.data.title });
    revalidatePath('/');
    return {};
}

export async function toggleAction(id: string, done: boolean) {
    const parsed = toggleTaskSchema.parse({ id, done });

    await updateTask(parsed.id, { done: parsed.done });
    revalidatePath('/');
}

export async function deleteAction(id: string) {
    const { id: taskId } = deleteTaskSchema.parse({ id });

    await deleteTask(taskId);
    revalidatePath('/');
}
