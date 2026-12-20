import type { TaskList } from '@/lib/types/task-list';
import { connection } from 'next/server';
import { db } from '@/data/db/connect';
import { taskLists } from '@/data/db/schema';
import { and, asc, eq } from 'drizzle-orm';
import z from 'zod';

export async function getTaskLists(ownerId: string): Promise<TaskList[]> {
    await connection();

    return await db
        .select({
            id: taskLists.id,
            title: taskLists.title,
            icon: taskLists.icon,
            color: taskLists.color,
        })
        .from(taskLists)
        .where(eq(taskLists.ownerId, ownerId))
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
