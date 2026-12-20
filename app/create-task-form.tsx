'use client';

import { FormState } from '@/lib/tasks/actions';
import { useActionState } from 'react';

type Action = (prevState: FormState, formData: FormData) => Promise<FormState>;

export default function CreateTaskForm({
    action,
    taskListId,
}: {
    action: Action;
    taskListId?: string;
}) {
    const [state, formAction, pending] = useActionState(action, {});

    return (
        <form className="relative flex flex-col w-full gap-1" action={formAction}>
            {taskListId && <input type="hidden" name="taskListId" value={taskListId} />}
            <div className="flex gap-2 w-full items-center bg-surface-alt border border-line rounded-xl px-4 py-2">
                <input className="font-hand min-w-0 flex-1" name="title" placeholder="New Task" />
                <button
                    disabled={pending}
                    className="font-hand shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Create
                </button>
            </div>
            {state.error && (
                <span
                    role="alert"
                    className="font-hand inset-x-0 text-sm text-negative absolute top-full mt-1"
                >
                    {state.error}
                </span>
            )}
        </form>
    );
}
