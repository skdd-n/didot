import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { createAction } from '@/lib/tasks/actions';
import { TaskList, TaskListSkeleton } from '@/app/task-list';
import CreateTaskForm from '@/app/create-task-form';
import { requireUser } from '@/lib/auth/session';
import { getTaskList } from '@/data/task-lists';
import { ListHeader } from './list-header';
import { MobileNavButton } from './app-shell';

export const instant = false;

export default async function Home({
    searchParams,
}: {
    searchParams: Promise<{ list?: string | string[] }>;
}) {
    const user = await requireUser();
    const { list } = await searchParams;
    const listParam = (Array.isArray(list) ? list[0] : list) || undefined;
    const activeList = listParam ? await getTaskList(user.id, listParam) : null;

    if (listParam && !activeList) {
        redirect('/');
    }

    return (
        <main className="h-full">
            <div className="mx-auto flex h-full w-full max-w-3xl flex-col">
                <ListHeader list={activeList} />

                <div className="flex-1 min-h-0 overflow-y-auto px-6 py-4">
                    <Suspense fallback={<TaskListSkeleton />}>
                        <TaskList userId={user.id} taskListId={activeList?.id} />
                    </Suspense>
                </div>
                <div className="flex shrink-0 items-center gap-2 px-6 py-8">
                    <MobileNavButton />
                    <div className="min-w-0 flex-1">
                        <CreateTaskForm action={createAction} taskListId={activeList?.id} />
                    </div>
                </div>
            </div>
        </main>
    );
}
