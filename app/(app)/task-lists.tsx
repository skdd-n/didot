import { SquareList } from 'lucide-react';
import { getTaskLists } from '@/data/task-lists';
import { requireUser } from '@/lib/auth/session';
import { SidebarLink } from './sidebar-link';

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
                    <SidebarLink href={`/?list=${list.id}`} listId={list.id}>
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-line text-accent">
                            <SquareList className="size-4" aria-hidden="true" />
                        </span>
                        <span className="font-hand text-base">{list.title}</span>
                        {list.remainingCount > 0 && (
                            <span className="ml-auto font-hand text-sm opacity-60">
                                {list.remainingCount}
                            </span>
                        )}
                    </SidebarLink>
                </li>
            ))}
        </ul>
    );
}
