'use client';

import { useOptimistic, useTransition } from 'react';

type Props = {
    done: boolean;
    action: (done: boolean) => Promise<void>;
};

export function TaskCheckbox({ done, action }: Props) {
    const [optimisticDone, setOptimisticDone] = useOptimistic(done);
    const [pending, startTransition] = useTransition();

    return (
        <input
            type="checkbox"
            checked={optimisticDone}
            disabled={pending}
            aria-label={optimisticDone ? 'Mark as not done' : 'Mark as done'}
            className="
                size-6 shrink-0 cursor-pointer appearance-none rounded-md
                border-[1.5px] border-line bg-transparent transition-colors
                disabled:cursor-not-allowed
                checked:border-accent checked:bg-accent
                checked:bg-[url('/icons/check.svg')]
                checked:bg-size-[70%] checked:bg-center checked:bg-no-repeat
            "
            onChange={(event) => {
                const next = event.target.checked;

                startTransition(async () => {
                    setOptimisticDone(next);
                    await action(next);
                });
            }}
        />
    );
}
