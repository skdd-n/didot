import {
    Briefcase,
    GraduationCap,
    Heart,
    Home,
    Lightbulb,
    Plane,
    ShoppingCart,
    SquareList,
    type LucideIcon,
} from 'lucide-react';
import type { TaskListColorId, TaskListIconId } from './constants';

export const TASK_LIST_ICONS: { id: TaskListIconId; label: string; Icon: LucideIcon }[] = [
    { id: 'square-list', label: 'List', Icon: SquareList },
    { id: 'briefcase', label: 'Work', Icon: Briefcase },
    { id: 'graduation-cap', label: 'Study', Icon: GraduationCap },
    { id: 'home', label: 'Home', Icon: Home },
    { id: 'heart', label: 'Personal', Icon: Heart },
    { id: 'shopping-cart', label: 'Shopping', Icon: ShoppingCart },
    { id: 'plane', label: 'Travel', Icon: Plane },
    { id: 'lightbulb', label: 'Ideas', Icon: Lightbulb },
];

export const TASK_LIST_COLORS: {
    id: TaskListColorId;
    label: string;
    value: string;
    foreground: string;
}[] = [
    { id: 'gray', label: 'Default', value: 'var(--line)', foreground: 'var(--mocha)' },
    { id: 'mocha', label: 'Mocha', value: 'var(--mocha)', foreground: 'var(--surface)' },
    { id: 'cherry', label: 'Cherry', value: 'var(--cherry)', foreground: 'var(--surface)' },
    {
        id: 'green-bean',
        label: 'Green Bean',
        value: 'var(--green-bean)',
        foreground: 'var(--surface)',
    },
    { id: 'ink', label: 'Ink', value: 'var(--ink)', foreground: 'var(--surface)' },
];

export function findTaskListIcon(iconId: string) {
    return TASK_LIST_ICONS.find((icon) => icon.id === iconId) ?? TASK_LIST_ICONS[0];
}

export function findTaskListColor(colorId: string) {
    return TASK_LIST_COLORS.find((color) => color.id === colorId) ?? TASK_LIST_COLORS[0];
}
