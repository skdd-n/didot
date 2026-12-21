import { getTaskLists } from '@/data/task-lists';
import { requireUser } from '@/lib/auth/session';
import { TaskListItem } from './task-list-item';

export async function TaskLists() {
    const user = await requireUser();
    const taskLists = await getTaskLists(user.id);

    if (taskLists.length === 0) {
        return null;
    }

    return (
        <ul className="flex flex-col gap-4">
            {taskLists.map((list) => (
                <li key={list.id}>
                    <TaskListItem list={list} />
                </li>
            ))}
        </ul>
    );
}
