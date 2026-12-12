import { Suspense } from 'react';
import { createAction } from '@/lib/tasks/actions';
import { TaskList, TaskListSkeleton } from '@/app/task-list';
import CreateTaskForm from '@/app/create-task-form';

export default function Home() {
    return (
        <main className="h-dvh">
            <div className="mx-auto flex h-full w-full max-w-3xl flex-col">
                <h1 className="shrink-0 px-6 pt-6">Inbox</h1>

                <div className="flex-1 min-h-0 overflow-y-auto px-6 py-4">
                    <Suspense fallback={<TaskListSkeleton />}>
                        <TaskList />
                    </Suspense>
                </div>
                <div className="shrink-0 px-6 py-8">
                    <CreateTaskForm action={createAction} />
                </div>
            </div>
        </main>
    );
}
