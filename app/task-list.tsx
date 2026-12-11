import { getTasks } from '@/data/tasks';
import { deleteAction, renameAction, toggleAction } from '@/lib/tasks/actions';

export async function TaskList() {
    const tasks = await getTasks();

    return (
        <>
            {tasks.map((task) => (
                <div key={task.id} className="flex gap-2">
                    <input type="checkbox" checked={task.done} disabled></input>

                    <form action={renameAction.bind(null, task.id)}>
                        <input name="title" defaultValue={task.title} />
                        <button>Save</button>
                    </form>

                    <form action={toggleAction.bind(null, task.id, !task.done)}>
                        <button>{task.done ? 'Return' : 'Complete'}</button>
                    </form>

                    <form action={deleteAction.bind(null, task.id)}>
                        <button>Delete</button>
                    </form>
                </div>
            ))}
        </>
    );
}

// TODO: replace with a real skeleton
export function TaskListSkeleton() {
    return (
        <span>Loading...</span>
    );
}
