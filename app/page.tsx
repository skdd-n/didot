import { getTasks } from '@/data/tasks';
import { createAction, deleteAction, renameAction, toggleAction } from '@/lib/tasks/actions';

export default async function Home() {
    const tasks = await getTasks();

    return (
        <main>
            <div className="flex flex-col items-center justify-center min-h-screen gap-2">
                <h1>Inbox</h1>
                {tasks.map((task) => (
                    <div key={task.id} className="flex gap-2">
                        <input type='checkbox' checked={task.done} disabled></input>
                        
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
                <form className="flex items-center justify-center gap-4" action={createAction}>
                    <input name="title" placeholder="New Task" />
                    <button className="rounded-2xl bg-white w-8 h-8 text-black">+</button>
                </form>
            </div>
        </main>
    );
}
