import { Suspense } from 'react';
import { createAction } from '@/lib/tasks/actions';
import { TaskList, TaskListSkeleton } from '@/app/task-list';
import CreateTaskForm from '@/app/create-task-form';
import { SignOutButton } from '@/app/sign-out-button';
import { requireUser } from '@/lib/auth/session';

export const instant = false;

export default async function Home() {
    const user = await requireUser();

    return (
        <main className="h-dvh">
            <div className="mx-auto flex h-full w-full max-w-3xl flex-col">
                <header className="flex shrink-0 items-start justify-between gap-4 px-6 pt-6">
                    <div>
                        <h1>Inbox</h1>
                    </div>
                    <SignOutButton />
                </header>

                <div className="flex-1 min-h-0 overflow-y-auto px-6 py-4">
                    <Suspense fallback={<TaskListSkeleton />}>
                        <TaskList userId={user.id} />
                    </Suspense>
                </div>
                <div className="shrink-0 px-6 py-8">
                    <CreateTaskForm action={createAction} />
                </div>
            </div>
        </main>
    );
}
