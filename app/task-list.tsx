import { getTasks } from '@/data/tasks';
import { deleteAction, renameAction, toggleAction } from '@/lib/tasks/actions';
import RenameTaskForm from '@/app/rename-task-form';
import { TaskCheckbox } from '@/app/task-checkbox';
import { Trash } from 'lucide-react';
import type { Task } from '@/lib/types/task';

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
                            <TaskRow task={task} key={task.id} />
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
                            <TaskRow task={task} key={task.id} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}

function TaskRow({ task }: { task: Task }) {
    return (
        <div className="flex gap-4 w-full">
            <TaskCheckbox done={task.done} action={toggleAction.bind(null, task.id)} />

            <RenameTaskForm
                done={task.done}
                title={task.title}
                action={renameAction.bind(null, task.id)}
            />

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

// TODO: replace with a real skeleton
export function TaskListSkeleton() {
    return <span>Loading...</span>;
}
