'use client';

import { FormState } from '@/lib/tasks/actions';
import { useActionState } from 'react';

type Props = {
    title: string;
    done: boolean;
    action: (prevState: FormState, formData: FormData) => Promise<FormState>;
};

export default function RenameTaskForm({ title, done, action }: Props) {
    const [state, formAction, pending] = useActionState(action, {});

    return (
        <form className="relative flex flex-col flex-1 min-w-0" action={formAction}>
            <div className="flex w-full items-center gap-4">
                <input
                    placeholder="task title"
                    className={`font-hand min-w-0 flex-1 ${done ? 'line-through' : ''}`}
                    name="title"
                    defaultValue={state.title ?? title}
                />
                <button className="font-hand" disabled={pending}>
                    Save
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
