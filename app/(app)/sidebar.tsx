import { Suspense } from 'react';
import { connection } from 'next/server';
import { NotebookPen } from 'lucide-react';
import { SignOutButton } from '@/app/sign-out-button';

export function Sidebar() {
    return (
        <aside
            className="hidden bg-surface-alt border-r-2 border-line md:flex md:flex-col"
            aria-label="Sidebar"
        >
            <div className="flex shrink-0 flex-col gap-4 p-8">
                <div className="flex items-center gap-2">
                    <NotebookPen className="size-5" aria-hidden="true" />
                    <span className="text-4xl font-semibold">didot</span>
                </div>

                <Suspense fallback={<span className="block h-5" aria-hidden="true" />}>
                    <TodayDate />
                </Suspense>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-4" />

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
        <time dateTime={now.toISOString().slice(0, 10)} className="font-hand text-sm opacity-60">
            {label}
        </time>
    );
}
