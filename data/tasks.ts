import type { Task } from '@/lib/types/task';
import { connection } from 'next/server';
import { db } from '@/data/db/connect';
import { tasks } from '@/data/db/schema';
import { and, asc, eq } from 'drizzle-orm';

export async function getTasks(userId: string): Promise<Task[]> {
    await connection();

    return await db
        .select()
        .from(tasks)
        .where(eq(tasks.userId, userId))
        .orderBy(asc(tasks.createdAt), asc(tasks.id));
}

export async function createTask(userId: string, title: string) {
    await db.insert(tasks).values({ userId, title });
}

export async function updateTask(userId: string, id: string, data: Partial<Omit<Task, 'id'>>) {
    await db
        .update(tasks)
        .set({ ...data })
        .where(and(eq(tasks.id, id), eq(tasks.userId, userId)));
}

export async function deleteTask(userId: string, id: string) {
    await db.delete(tasks).where(and(eq(tasks.id, id), eq(tasks.userId, userId)));
}
