import type { Task } from '@/lib/types/task';
import { connection } from 'next/server';
import { db } from '@/data/db/connect';
import { tasks } from '@/data/db/schema';
import { eq } from 'drizzle-orm';

export async function getTasks(): Promise<Task[]> {
    await connection();

    return await db.select().from(tasks);
}

export async function createTask(title: string) {
    await db.insert(tasks).values({ title });
}

export async function updateTask(id: string, data: Partial<Omit<Task, 'id'>>) {
    await db
        .update(tasks)
        .set({ ...data })
        .where(eq(tasks.id, id));
}

export async function deleteTask(id: string) {
    await db.delete(tasks).where(eq(tasks.id, id));
}
