'use client';

import { FormState } from '@/lib/tasks/actions';
import { useActionState } from 'react';

type Props = {
    title: string;
    action: (prevState: FormState, formData: FormData) => Promise<FormState>;
};

export default function RenameTaskForm({ title, action }: Props) {
    const [state, formAction, pending] = useActionState(action, {});

    return (
        <form className="flex flex-col" action={formAction}>
            <span>
                <input name="title" defaultValue={state.title ?? title} />
                <button disabled={pending}>Save</button>
            </span>

            <span className="w-full">
                {state.error && <span className="text-red-400 absolute">{state.error}</span>}
            </span>
        </form>
    );
}
