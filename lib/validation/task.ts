import z from 'zod';

const title = z.string().trim().min(1, 'Enter task title').max(200, 'Max 200 characters');
const id = z.uuidv7();
const done = z.boolean();

export const createTaskSchema = z.object({
    title,
    taskListId: id.optional(),
});

export const renameTaskSchema = z.object({
    id,
    title,
});

export const toggleTaskSchema = z.object({
    id,
    done,
});

export const deleteTaskSchema = z.object({
    id,
});
