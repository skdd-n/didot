import type { TaskList } from '@/lib/types/task-list';

export function ListHeader({ list }: { list: TaskList | null }) {
    return (
        <header className="flex shrink-0 items-start justify-between gap-4 px-6 pt-6">
            <div className="min-w-0 flex-1">
                {list ? (
                    <input
                        type="text"
                        name="title"
                        defaultValue={list.title}
                        aria-label="List title"
                        className="w-full bg-transparent text-[54px] leading-tight"
                    />
                ) : (
                    <h1>Inbox</h1>
                )}
            </div>
        </header>
    );
}
