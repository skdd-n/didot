'use client';

import type { FormState } from '@/lib/tasks/actions';
import { useActionState, useState } from 'react';
import { Check } from 'lucide-react';

type Props = {
    title: string;
    done: boolean;
    action: (prevState: FormState, formData: FormData) => Promise<FormState>;
};

export default function RenameTaskForm({ title, done, action }: Props) {
    const [state, formAction, pending] = useActionState(action, {});
    const initial = state.title ?? title;

    return (
        <form className="relative flex flex-col flex-1 min-w-0" action={formAction}>
            <RenameInput
                key={initial}
                initial={initial}
                title={title}
                done={done}
                pending={pending}
            />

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

type RenameInputProps = {
    initial: string;
    title: string;
    done: boolean;
    pending: boolean;
};

function RenameInput({ initial, title, done, pending }: RenameInputProps) {
    const [value, setValue] = useState(initial);
    const changed = value.trim() !== title;

    return (
        <div className="flex w-full items-center gap-2">
            <input
                placeholder="task title"
                className={`font-hand min-w-0 flex-1 ${done ? 'line-through' : ''}`}
                name="title"
                value={value}
                onChange={(event) => setValue(event.target.value)}
            />
            <span className="flex size-6 shrink-0 items-center justify-center">
                {changed && (
                    <button
                        type="submit"
                        disabled={pending}
                        aria-label="Save changes"
                        className="cursor-pointer transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <Check className="size-5" aria-hidden="true" />
                    </button>
                )}
            </span>
        </div>
    );
}
