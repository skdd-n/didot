import { Suspense } from 'react';
import { createAction } from '@/lib/tasks/actions';
import { TaskList, TaskListSkeleton } from '@/app/task-list';
import CreateTaskForm from '@/app/create-task-form';

export default function Home() {
    return (
        <main>
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <h1>Inbox</h1>
                <Suspense fallback={<TaskListSkeleton />}>
                    <TaskList />
                </Suspense>
                <CreateTaskForm action={createAction} />
            </div>
        </main>
    );
}
