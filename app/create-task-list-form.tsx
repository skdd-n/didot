'use client';

import { useState, useActionState } from 'react';
import { Check, Plus } from 'lucide-react';
import type { TaskListFormState } from '@/lib/task-lists/actions';

type Action = (prevState: TaskListFormState, formData: FormData) => Promise<TaskListFormState>;

export function CreateTaskListForm({ action }: { action: Action }) {
    const [state, formAction, pending] = useActionState(action, {});

    return (
        <CreateTaskListInput
            key={state.resetKey ?? 'initial'}
            action={formAction}
            pending={pending}
            error={state.error}
        />
    );
}

type CreateTaskListInputProps = {
    action: (formData: FormData) => void;
    pending: boolean;
    error?: string;
};

function CreateTaskListInput({ action, pending, error }: CreateTaskListInputProps) {
    const [title, setTitle] = useState('');
    const hasTitle = title.trim().length > 0;

    return (
        <form className="relative flex flex-col" action={action}>
            <div className="flex items-center gap-2 rounded-2xl border border-line px-4 py-2.5 text-accent transition-colors focus-within:border-accent">
                <Plus className="size-5 shrink-0" aria-hidden="true" />
                <input
                    type="text"
                    name="title"
                    value={title}
                    disabled={pending}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="New list"
                    aria-label="New list"
                    className="min-w-0 flex-1 bg-transparent font-hand text-base text-foreground placeholder:text-accent/70"
                />
                <span className="flex size-6 shrink-0 items-center justify-center">
                    {hasTitle && (
                        <button
                            type="submit"
                            disabled={pending}
                            aria-label="Create list"
                            className="cursor-pointer transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <Check className="size-5" aria-hidden="true" />
                        </button>
                    )}
                </span>
            </div>

            {error && (
                <span
                    role="alert"
                    className="absolute top-full mt-1 font-hand text-sm text-negative"
                >
                    {error}
                </span>
            )}
        </form>
    );
}
