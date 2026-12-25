import { getTasks } from '@/data/tasks';
import { deleteAction, renameAction, toggleAction } from '@/lib/tasks/actions';
import RenameTaskForm from '@/app/rename-task-form';
import { TaskCheckbox } from '@/app/task-checkbox';
import { Trash } from 'lucide-react';
import type { Task } from '@/lib/types/task';
import { findTaskListColor, findTaskListIcon } from '@/lib/task-lists/visuals';

const STUB_LIST_TAG = { title: 'Work', icon: 'briefcase', color: 'mocha' };

export async function TaskList({ userId, taskListId }: { userId: string; taskListId?: string }) {
    const tasks = await getTasks(userId, taskListId);

    const active = tasks.filter((task) => !task.done);
    const completed = tasks.filter((task) => task.done);

    const taskLabel = (length: number) => {
        return length + (length > 1 ? ' tasks' : ' task');
    };

    return (
        <div className="flex flex-col gap-10">
            {active.length > 0 && (
                <section className="flex flex-col gap-6">
                    <div className="w-full bg-positive-muted text-positive rounded-xl px-4 flex">
                        <h2 className="flex-1">To Do</h2>
                        <p className="self-center text-sm font-hand">{taskLabel(active.length)}</p>
                    </div>
                    <div className="flex flex-col gap-6">
                        {active.map((task) => (
                            <TaskRow task={task} showListTag={!taskListId} key={task.id} />
                        ))}
                    </div>
                </section>
            )}
            {completed.length > 0 && (
                <section className="flex flex-col gap-6">
                    <div className="w-full bg-section rounded-xl px-4 flex">
                        <h2 className="flex-1">Completed</h2>
                        <p className="self-center text-sm font-hand">
                            {taskLabel(completed.length)}
                        </p>
                    </div>
                    <div className="flex flex-col gap-6">
                        {completed.map((task) => (
                            <TaskRow task={task} showListTag={!taskListId} key={task.id} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}

function TaskRow({ task, showListTag }: { task: Task; showListTag: boolean }) {
    return (
        <div className="flex gap-4 w-full">
            <TaskCheckbox done={task.done} action={toggleAction.bind(null, task.id)} />

            <div className="flex min-w-0 flex-1 flex-col gap-2">
                <RenameTaskForm
                    done={task.done}
                    title={task.title}
                    action={renameAction.bind(null, task.id)}
                />
                {showListTag && (
                    <div className="flex flex-wrap gap-1.5">
                        <TaskListTag {...STUB_LIST_TAG} />
                    </div>
                )}
            </div>

            <form action={deleteAction.bind(null, task.id)}>
                <button
                    type="submit"
                    aria-label={`Delete ${task.title}`}
                    className="cursor-pointer transition-opacity hover:opacity-70"
                >
                    <Trash />
                </button>
            </form>
        </div>
    );
}

function TaskListTag({ title, icon, color }: { title: string; icon: string; color: string }) {
    const { Icon } = findTaskListIcon(icon);
    const palette = findTaskListColor(color);

    return (
        <span
            className="inline-flex w-fit max-w-full items-center gap-1.5 rounded-full px-2 py-1 font-hand text-[13px] leading-none"
            style={{ backgroundColor: palette.value, color: palette.foreground }}
        >
            <Icon className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{title}</span>
        </span>
    );
}

// TODO: replace with a real skeleton
export function TaskListSkeleton() {
    return <span>Loading...</span>;
}
