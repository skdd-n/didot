export const TASK_LIST_TITLE_MAX_LENGTH = 100;

export const TASK_LIST_ICON_IDS = [
    'square-list',
    'briefcase',
    'graduation-cap',
    'home',
    'heart',
    'shopping-cart',
    'plane',
    'lightbulb',
] as const;

export const TASK_LIST_COLOR_IDS = ['gray', 'mocha', 'cherry', 'green-bean', 'ink'] as const;

export type TaskListIconId = (typeof TASK_LIST_ICON_IDS)[number];
export type TaskListColorId = (typeof TASK_LIST_COLOR_IDS)[number];
