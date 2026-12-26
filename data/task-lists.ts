import type { TaskList, TaskListWithCount } from '@/lib/types/task-list';
import { connection } from 'next/server';
import { db } from '@/data/db/connect';
import { tasks, taskLists } from '@/data/db/schema';
import { and, asc, count, eq } from 'drizzle-orm';
import z from 'zod';

async function updateTaskList(
    ownerId: string,
    id: string,
    data: Partial<Pick<TaskList, 'title' | 'icon' | 'color'>>
) {
    const [updated] = await db
        .update(taskLists)
        .set(data)
        .where(and(eq(taskLists.id, id), eq(taskLists.ownerId, ownerId)))
        .returning({ id: taskLists.id });

    return updated ?? null;
}

export async function getTaskLists(ownerId: string): Promise<TaskListWithCount[]> {
    await connection();

    return await db
        .select({
            id: taskLists.id,
            title: taskLists.title,
            icon: taskLists.icon,
            color: taskLists.color,
            remainingCount: count(tasks.id),
        })
        .from(taskLists)
        .leftJoin(
            tasks,
            and(
                eq(tasks.taskListId, taskLists.id),
                eq(tasks.userId, ownerId),
                eq(tasks.done, false)
            )
        )
        .where(eq(taskLists.ownerId, ownerId))
        .groupBy(taskLists.id)
        .orderBy(asc(taskLists.createdAt), asc(taskLists.id));
}

export async function getTaskList(ownerId: string, id: string): Promise<TaskList | null> {
    if (!z.uuidv7().safeParse(id).success) {
        return null;
    }

    const [taskList] = await db
        .select({
            id: taskLists.id,
            title: taskLists.title,
            icon: taskLists.icon,
            color: taskLists.color,
        })
        .from(taskLists)
        .where(and(eq(taskLists.id, id), eq(taskLists.ownerId, ownerId)))
        .limit(1);

    return taskList ?? null;
}

export async function createTaskList(ownerId: string, title: string) {
    const [created] = await db
        .insert(taskLists)
        .values({ ownerId, title })
        .returning({ id: taskLists.id });

    return created;
}

export async function renameTaskList(ownerId: string, id: string, title: string) {
    return updateTaskList(ownerId, id, { title });
}

export async function updateTaskListAppearance(
    ownerId: string,
    id: string,
    icon: string,
    color: string
) {
    return updateTaskList(ownerId, id, { icon, color });
}

export async function deleteTaskList(ownerId: string, id: string) {
    const [deleted] = await db
        .delete(taskLists)
        .where(and(eq(taskLists.id, id), eq(taskLists.ownerId, ownerId)))
        .returning({ id: taskLists.id });

    return deleted ?? null;
}
