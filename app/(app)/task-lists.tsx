import { SquareList } from 'lucide-react';
import { getTaskLists } from '@/data/task-lists';
import { requireUser } from '@/lib/auth/session';

export async function TaskLists() {
    const user = await requireUser();
    const taskLists = await getTaskLists(user.id);

    if (taskLists.length === 0) {
        return null;
    }

    return (
        <ul className="flex flex-col gap-4">
            {taskLists.map((list) => (
                <li className="flex items-center gap-4" key={list.id}>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-line text-accent">
                        <SquareList className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-hand text-base">{list.title}</span>
                </li>
            ))}
        </ul>
    );
}
