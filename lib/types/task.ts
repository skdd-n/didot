export interface Task {
    id: string;
    title: string;
    done: boolean;
    taskListId: string | null;
}
