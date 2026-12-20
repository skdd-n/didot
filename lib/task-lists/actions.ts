'use server';

import { revalidatePath } from 'next/cache';
import { createTaskList } from '@/data/task-lists';
import { requireUser } from '@/lib/auth/session';
import { createTaskListSchema } from '@/lib/validation/task-list';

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
