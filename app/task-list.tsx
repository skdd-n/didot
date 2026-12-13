import { getTasks } from '@/data/tasks';
import { deleteAction, renameAction, toggleAction } from '@/lib/tasks/actions';
import RenameTaskForm from '@/app/rename-task-form copy';
import { TaskCheckbox } from '@/app/task-checkbox';
import { Trash } from 'lucide-react';

export async function TaskList() {
    const tasks = await getTasks();

    return (
        <div className="flex flex-col gap-8">
            {tasks.map((task) => (
                <div key={task.id} className="flex gap-4 w-full">
                    <TaskCheckbox done={task.done} action={toggleAction.bind(null, task.id)} />

                    <RenameTaskForm title={task.title} action={renameAction.bind(null, task.id)} />

                    <form action={deleteAction.bind(null, task.id)}>
                        <Trash />
                    </form>
                </div>
            ))}
        </div>
    );
}

// TODO: replace with a real skeleton
export function TaskListSkeleton() {
    return <span>Loading...</span>;
}
