import z from 'zod';

export const createTaskListSchema = z.object({
    title: z.string().trim().min(1, 'Enter list title').max(100, 'Max 100 characters'),
});
