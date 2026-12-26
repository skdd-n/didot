import type { Task, TaskWithList } from '@/lib/types/task';
import { connection } from 'next/server';
import { db } from '@/data/db/connect';
import { tasks, taskLists } from '@/data/db/schema';
import { and, asc, eq } from 'drizzle-orm';

export async function getTasks(userId: string, taskListId?: string): Promise<TaskWithList[]> {
    await connection();

    if (taskListId) {
        const rows = await db
            .select()
            .from(tasks)
            .where(and(eq(tasks.userId, userId), eq(tasks.taskListId, taskListId)))
            .orderBy(asc(tasks.createdAt), asc(tasks.id));

        return rows.map((task) => ({ ...task, list: null }));
    }

    const rows = await db
        .select({
            id: tasks.id,
            title: tasks.title,
            done: tasks.done,
            taskListId: tasks.taskListId,
            listId: taskLists.id,
            listTitle: taskLists.title,
            listIcon: taskLists.icon,
            listColor: taskLists.color,
        })
        .from(tasks)
        .leftJoin(taskLists, and(eq(tasks.taskListId, taskLists.id), eq(taskLists.ownerId, userId)))
        .where(eq(tasks.userId, userId))
        .orderBy(asc(tasks.createdAt), asc(tasks.id));

    return rows.map(({ listId, listTitle, listIcon, listColor, ...task }) => ({
        ...task,
        list:
            listId && listTitle !== null && listIcon !== null && listColor !== null
                ? { id: listId, title: listTitle, icon: listIcon, color: listColor }
                : null,
    }));
}

export async function createTask(userId: string, title: string, taskListId?: string | null) {
    await db.insert(tasks).values({ userId, title, taskListId: taskListId ?? null });
}

export async function updateTask(
    userId: string,
    id: string,
    data: Partial<Pick<Task, 'title' | 'done'>>
) {
    await db
        .update(tasks)
        .set({ ...data })
        .where(and(eq(tasks.id, id), eq(tasks.userId, userId)));
}

export async function deleteTask(userId: string, id: string) {
    await db.delete(tasks).where(and(eq(tasks.id, id), eq(tasks.userId, userId)));
}
