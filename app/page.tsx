import { getTasks } from '@/lib/tasks';

export default async function Home() {
    const tasks = await getTasks();

    return (
        <main>
            <div className="flex flex-col items-center justify-center min-h-screen gap-2">
                <h1>Today</h1>
                {tasks.map((task) => (
                    <div key={task.id} className="flex gap-2">
                        <input type="checkbox" />
                        <span>{task.name}</span>
                    </div>
                ))}
            </div>
        </main>
    );
}
