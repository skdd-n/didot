import type { TaskList } from './task-list';

export interface Task {
    id: string;
    title: string;
    done: boolean;
    taskListId: string | null;
}

export interface TaskWithList extends Task {
    list: TaskList | null;
}
