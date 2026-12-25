import z from 'zod';
import {
    TASK_LIST_COLOR_IDS,
    TASK_LIST_ICON_IDS,
    TASK_LIST_TITLE_MAX_LENGTH,
} from '@/lib/task-lists/constants';

const title = z
    .string()
    .trim()
    .min(1, 'Enter list title')
    .max(TASK_LIST_TITLE_MAX_LENGTH, `Max ${TASK_LIST_TITLE_MAX_LENGTH} characters`);

const id = z.uuidv7();

export const createTaskListSchema = z.object({
    title,
});

export const renameTaskListSchema = z.object({
    id,
    title,
});

export const taskListAppearanceSchema = z.object({
    id,
    icon: z.enum(TASK_LIST_ICON_IDS),
    color: z.enum(TASK_LIST_COLOR_IDS),
});

export const deleteTaskListSchema = z.object({
    id,
});
