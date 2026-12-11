import { Suspense } from 'react';
import { createAction } from '@/lib/tasks/actions';
import { TaskList, TaskListSkeleton } from './task-list';

export default function Home() {
    return (
        <main>
            <div className="flex flex-col items-center justify-center min-h-screen gap-2">
                <h1>Inbox</h1>
                <Suspense fallback={<TaskListSkeleton />}>
                    <TaskList />
                </Suspense>
                <form className="flex items-center justify-center gap-4" action={createAction}>
                    <input name="title" placeholder="New Task" />
                    <button className="rounded-2xl bg-white w-8 h-8 text-black">+</button>
                </form>
            </div>
        </main>
    );
}
