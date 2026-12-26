'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ListSettingsButton } from '@/app/list-settings-modal';
import type { TaskListWithCount } from '@/lib/types/task-list';
import { findTaskListColor, findTaskListIcon } from '@/lib/task-lists/visuals';
import { useListTitle } from './list-title-context';

export function TaskListItem({ list }: { list: TaskListWithCount }) {
    const searchParams = useSearchParams();
    const active = searchParams.get('list') === list.id;

    if (!active) {
        return <InactiveTaskListItem list={list} />;
    }

    return <ActiveTaskListItem list={list} />;
}

function InactiveTaskListItem({ list }: { list: TaskListWithCount }) {
    const { Icon } = findTaskListIcon(list.icon);
    const color = findTaskListColor(list.color);

    return (
        <Link
            href={`/?list=${list.id}`}
            className="flex w-full items-center gap-3 rounded-xl border border-transparent px-2 py-1.5 transition-colors hover:border-line"
        >
            <span
                className="flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors duration-300"
                style={{ backgroundColor: color.value, color: color.foreground }}
            >
                <Icon className="size-4" aria-hidden="true" />
            </span>
            <span className="font-hand text-base">{list.title}</span>
            <ListCount count={list.remainingCount} />
        </Link>
    );
}

function ActiveTaskListItem({ list }: { list: TaskListWithCount }) {
    const { inputProps } = useListTitle(list.id, list.title);

    return (
        <div
            aria-current="page"
            className="flex w-full items-center gap-3 rounded-xl border border-accent/50 bg-line/70 px-2 py-1.5"
        >
            <ListSettingsButton list={list} />

            <input {...inputProps} className="min-w-0 flex-1 bg-transparent font-hand text-base" />

            <ListCount count={list.remainingCount} />
        </div>
    );
}

function ListCount({ count }: { count: number }) {
    if (count <= 0) {
        return null;
    }

    return <span className="ml-auto mr-1.5 font-hand text-sm opacity-60">{count}</span>;
}
