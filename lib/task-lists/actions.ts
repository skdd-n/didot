'use server';

import { revalidatePath } from 'next/cache';
import {
    createTaskList,
    deleteTaskList,
    renameTaskList,
    updateTaskListAppearance,
} from '@/data/task-lists';
import { requireUser } from '@/lib/auth/session';
import {
    createTaskListSchema,
    deleteTaskListSchema,
    renameTaskListSchema,
    taskListAppearanceSchema,
} from '@/lib/validation/task-list';

export type TaskListFormState = { error?: string; resetKey?: string };

export async function createTaskListAction(
    prevState: TaskListFormState,
    formData: FormData
): Promise<TaskListFormState> {
    const user = await requireUser();
    const parsed = createTaskListSchema.safeParse(Object.fromEntries(formData));

    if (!parsed.success) {
        return {
            error: parsed.error.issues[0].message,
            resetKey: prevState.resetKey,
        };
    }

    const created = await createTaskList(user.id, parsed.data.title);
    revalidatePath('/', 'layout');
    return { resetKey: created.id };
}

export async function renameTaskListAction(id: string, title: string) {
    const user = await requireUser();
    const parsed = renameTaskListSchema.safeParse({ id, title });

    if (!parsed.success) {
        return { error: parsed.error.issues[0].message };
    }

    const updated = await renameTaskList(user.id, parsed.data.id, parsed.data.title);

    if (!updated) {
        return { error: 'List not found' };
    }

    revalidatePath('/', 'layout');
    return {};
}

export async function updateTaskListAppearanceAction(id: string, icon: string, color: string) {
    const user = await requireUser();
    const parsed = taskListAppearanceSchema.safeParse({ id, icon, color });

    if (!parsed.success) {
        return { error: parsed.error.issues[0].message };
    }

    const updated = await updateTaskListAppearance(
        user.id,
        parsed.data.id,
        parsed.data.icon,
        parsed.data.color
    );

    if (!updated) {
        return { error: 'List not found' };
    }

    revalidatePath('/', 'layout');
    return {};
}

export async function deleteTaskListAction(id: string) {
    const user = await requireUser();
    const parsed = deleteTaskListSchema.safeParse({ id });

    if (!parsed.success) {
        return { error: 'List not found' };
    }

    const deleted = await deleteTaskList(user.id, parsed.data.id);

    if (!deleted) {
        return { error: 'List not found' };
    }

    revalidatePath('/', 'layout');
    return {};
}
