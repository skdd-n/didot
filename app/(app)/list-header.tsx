'use client';

import type { TaskList } from '@/lib/types/task-list';
import { useListTitle } from './list-title-context';

export function ListHeader({ list }: { list: TaskList | null }) {
    return (
        <header className="flex shrink-0 items-start justify-between gap-4 px-6 pt-6">
            <div className="flex min-w-0 flex-1 flex-col">
                {list ? (
                    <EditableListTitle list={list} />
                ) : (
                    <h1 className="text-[54px] leading-tight">Inbox</h1>
                )}
            </div>
        </header>
    );
}

function EditableListTitle({ list }: { list: TaskList }) {
    const { error, inputProps } = useListTitle(list.id, list.title);

    return (
        <>
            <input {...inputProps} className="w-full bg-transparent text-[54px] leading-tight" />
            {error && (
                <p role="alert" className="font-hand text-sm text-negative">
                    {error}
                </p>
            )}
        </>
    );
}
