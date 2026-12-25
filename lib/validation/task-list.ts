import z from 'zod';
import { TASK_LIST_TITLE_MAX_LENGTH } from '@/lib/task-lists/constants';

const title = z
    .string()
    .trim()
    .min(1, 'Enter list title')
    .max(TASK_LIST_TITLE_MAX_LENGTH, `Max ${TASK_LIST_TITLE_MAX_LENGTH} characters`);

export const createTaskListSchema = z.object({
    title,
});

export const renameTaskListSchema = z.object({
    id: z.uuidv7(),
    title,
});
