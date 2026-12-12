'use client';

import { FormState } from '@/lib/tasks/actions';
import { useActionState } from 'react';

type Action = (prevState: FormState, formData: FormData) => Promise<FormState>;

export default function CreateTaskForm({ action }: { action: Action }) {
    const [state, formAction, pending] = useActionState(action, {});

    return (
        <form className="flex flex-col items-center justify-center" action={formAction}>
            <span>
                <input name="title" placeholder="New Task" />
                <button disabled={pending} className="rounded-2xl bg-white w-8 h-8 text-black">
                    +
                </button>
            </span>
            <span className="w-full">
                {state.error && <span className="text-red-400 absolute">{state.error}</span>}
            </span>
        </form>
    );
}
