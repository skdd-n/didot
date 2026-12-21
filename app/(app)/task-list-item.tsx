'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { SquareList } from 'lucide-react';
import { ListSettingsButton } from '@/app/list-settings-modal';
import type { TaskListWithCount } from '@/lib/types/task-list';

export function TaskListItem({ list }: { list: TaskListWithCount }) {
    const searchParams = useSearchParams();
    const active = searchParams.get('list') === list.id;

    if (!active) {
        return (
            <Link
                href={`/?list=${list.id}`}
                className="flex w-full items-center gap-3 rounded-xl border border-transparent px-2 py-1.5 transition-colors hover:border-line"
            >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-line text-accent">
                    <SquareList className="size-4" aria-hidden="true" />
                </span>
                <span className="font-hand text-base">{list.title}</span>
                {list.remainingCount > 0 && (
                    <span className="ml-auto mr-1.5 font-hand text-sm opacity-60">
                        {list.remainingCount}
                    </span>
                )}
            </Link>
        );
    }

    return (
        <div
            aria-current="page"
            className="flex w-full items-center gap-3 rounded-xl border border-accent/50 bg-line/70 px-2 py-1.5"
        >
            <ListSettingsButton listTitle={list.title} />

            <input
                type="text"
                name="title"
                defaultValue={list.title}
                aria-label="List title"
                className="min-w-0 flex-1 bg-transparent font-hand text-base"
            />

            {list.remainingCount > 0 && (
                <span className="mr-1.5 font-hand text-sm opacity-60">{list.remainingCount}</span>
            )}
        </div>
    );
}
