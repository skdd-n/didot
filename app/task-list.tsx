import { getTasks } from '@/data/tasks';
import { deleteAction, renameAction, toggleAction } from '@/lib/tasks/actions';
import RenameTaskForm from './rename-task-form copy';

export async function TaskList() {
    const tasks = await getTasks();

    return (
        <div className="flex flex-col gap-8">
            {tasks.map((task) => (
                <div key={task.id} className="flex gap-4 w-full">
                    <input type="checkbox" checked={task.done} disabled></input>

                    <RenameTaskForm title={task.title} action={renameAction.bind(null, task.id)} />

                    <form action={toggleAction.bind(null, task.id, !task.done)}>
                        <button className="font-hand">{task.done ? 'Return' : 'Complete'}</button>
                    </form>

                    <form action={deleteAction.bind(null, task.id)}>
                        <button className="font-hand">Delete</button>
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
