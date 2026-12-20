import type { TaskList } from '@/lib/types/task-list';
import { connection } from 'next/server';
import { db } from '@/data/db/connect';
import { taskLists } from '@/data/db/schema';
import { asc, eq } from 'drizzle-orm';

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

export async function createTaskList(ownerId: string, title: string) {
    const [created] = await db
        .insert(taskLists)
        .values({ ownerId, title })
        .returning({ id: taskLists.id });

    return created;
}
