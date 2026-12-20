import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { createAction } from '@/lib/tasks/actions';
import { TaskList, TaskListSkeleton } from '@/app/task-list';
import CreateTaskForm from '@/app/create-task-form';
import { requireUser } from '@/lib/auth/session';
import { getTaskList } from '@/data/task-lists';

export const instant = false;

export default async function Home({
    searchParams,
}: {
    searchParams: Promise<{ list?: string | string[] }>;
}) {
    const user = await requireUser();
    const { list } = await searchParams;
    const listParam = typeof list === 'string' ? list : undefined;
    const activeList = listParam ? await getTaskList(user.id, listParam) : null;

    if (listParam && !activeList) {
        redirect('/');
    }

    return (
        <main className="h-full">
            <div className="mx-auto flex h-full w-full max-w-3xl flex-col">
                <header className="flex shrink-0 items-start justify-between gap-4 px-6 pt-6">
                    <div>
                        <h1>{activeList?.title ?? 'Inbox'}</h1>
                    </div>
                </header>

                <div className="flex-1 min-h-0 overflow-y-auto px-6 py-4">
                    <Suspense fallback={<TaskListSkeleton />}>
                        <TaskList userId={user.id} taskListId={activeList?.id} />
                    </Suspense>
                </div>
                <div className="shrink-0 px-6 py-8">
                    <CreateTaskForm action={createAction} taskListId={activeList?.id} />
                </div>
            </div>
        </main>
    );
}
