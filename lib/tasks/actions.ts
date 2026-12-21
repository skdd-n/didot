'use server';

import { revalidatePath } from 'next/cache';
import { createTask, deleteTask, updateTask } from '@/data/tasks';
import { getTaskList } from '@/data/task-lists';
import { requireUser } from '@/lib/auth/session';
import {
    createTaskSchema,
    deleteTaskSchema,
    renameTaskSchema,
    toggleTaskSchema,
} from '@/lib/validation/task';

export type FormState = { error?: string; title?: string };

export async function createAction(_prevState: FormState, formData: FormData): Promise<FormState> {
    const user = await requireUser();
    const parsed = createTaskSchema.safeParse(Object.fromEntries(formData));

    if (!parsed.success) {
        return {
            error: parsed.error.issues[0].message,
            title: String(formData.get('title') as string),
        };
    }

    let taskListId: string | null = null;

    if (parsed.data.taskListId) {
        const taskList = await getTaskList(user.id, parsed.data.taskListId);

        if (!taskList) {
            return {
                error: 'List not found',
                title: parsed.data.title,
            };
        }

        taskListId = taskList.id;
    }

    await createTask(user.id, parsed.data.title, taskListId);
    revalidatePath('/', 'layout');
    return {};
}

export async function renameAction(
    id: string,
    _prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const user = await requireUser();
    const parsed = renameTaskSchema.safeParse({ id, title: formData.get('title') });

    if (!parsed.success) {
        return {
            error: parsed.error.issues[0].message,
            title: String(formData.get('title') ?? ''),
        };
    }

    await updateTask(user.id, parsed.data.id, { title: parsed.data.title });
    revalidatePath('/', 'layout');
    return {};
}

export async function toggleAction(id: string, done: boolean) {
    const user = await requireUser();
    const parsed = toggleTaskSchema.parse({ id, done });

    await updateTask(user.id, parsed.id, { done: parsed.done });
    revalidatePath('/', 'layout');
}

export async function deleteAction(id: string) {
    const user = await requireUser();
    const { id: taskId } = deleteTaskSchema.parse({ id });

    await deleteTask(user.id, taskId);
    revalidatePath('/', 'layout');
}
