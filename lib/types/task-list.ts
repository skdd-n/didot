export interface TaskList {
    id: string;
    title: string;
    icon: string;
    color: string;
}

export interface TaskListWithCount extends TaskList {
    remainingCount: number;
}
