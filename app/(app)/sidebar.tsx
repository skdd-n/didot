import { Suspense } from 'react';
import { connection } from 'next/server';
import Image from 'next/image';
import { Inbox } from 'lucide-react';
import { SignOutButton } from '@/app/sign-out-button';
import { CreateTaskListForm } from '@/app/create-task-list-form';
import { TaskLists } from './task-lists';
import { SidebarLink } from './sidebar-link';
import { SidebarSkeleton } from './sidebar-skeleton';
import { createTaskListAction } from '@/lib/task-lists/actions';

export function Sidebar() {
    return (
        <aside
            className="hidden bg-surface-alt border-r-2 border-line md:flex md:flex-col"
            aria-label="Sidebar"
        >
            <div className="flex shrink-0 flex-col gap-4 p-8">
                <div className="flex items-center gap-2">
                    <Image
                        src="/icons/didot.svg"
                        alt=""
                        width={36}
                        height={36}
                        className="size-9 shrink-0"
                        aria-hidden="true"
                    />
                    <span className="text-4xl font-semibold">didot</span>
                </div>

                <Suspense fallback={<span className="block h-5" aria-hidden="true" />}>
                    <TodayDate />
                </Suspense>
            </div>

            <div className="mx-6 shrink-0 border-t border-line py-4">
                <span className="block px-2 text-4xl font-semibold">Your Notebook</span>
            </div>

            <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-6 py-4">
                <Suspense fallback={<SidebarSkeleton />}>
                    <SidebarLink href="/">
                        <span className="flex size-8 shrink-0 items-center justify-center">
                            <Inbox className="size-4" aria-hidden="true" />
                        </span>
                        <span className="font-hand text-base">Inbox</span>
                        <span className="ml-auto font-hand text-sm opacity-60">23</span>
                    </SidebarLink>
                </Suspense>

                <section className="flex flex-col gap-4">
                    <p className="px-2 font-hand text-sm opacity-60">Lists</p>

                    <Suspense fallback={<SidebarSkeleton />}>
                        <TaskLists />
                    </Suspense>

                    <CreateTaskListForm action={createTaskListAction} />
                </section>
            </div>

            <div className="mx-6 flex shrink-0 justify-end border-t border-line py-4">
                <SignOutButton />
            </div>
        </aside>
    );
}

async function TodayDate() {
    await connection();

    const now = new Date();
    const label = new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    }).format(now);

    return (
        <time dateTime={now.toISOString().slice(0, 10)} className="font-hand text-base opacity-60">
            {label}
        </time>
    );
}
