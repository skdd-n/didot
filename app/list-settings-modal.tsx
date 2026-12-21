'use client';

import { useEffect, useState } from 'react';
import { SquareList, X } from 'lucide-react';

export function ListSettingsButton({ listTitle }: { listTitle: string }) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label={`Settings for ${listTitle}`}
                className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-line text-accent transition-opacity hover:opacity-70"
            >
                <SquareList className="size-4" aria-hidden="true" />
            </button>

            {open && <ListSettingsModal listTitle={listTitle} onClose={() => setOpen(false)} />}
        </>
    );
}

function ListSettingsModal({ onClose, listTitle }: { onClose: () => void; listTitle: string }) {
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                onClose();
            }
        }

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="list-settings-title"
        >
            <div
                className="absolute inset-0 bg-foreground/30 backdrop-blur-[2px]"
                onClick={onClose}
                aria-hidden="true"
            />

            <div className="relative flex w-full max-w-md flex-col gap-4 rounded-2xl border-2 border-line bg-surface p-6 shadow-xl">
                <div className="flex items-center justify-between gap-4">
                    <h2 id="list-settings-title" className="font-hand text-2xl font-semibold">
                        {listTitle}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-opacity hover:opacity-70"
                    >
                        <X className="size-5" aria-hidden="true" />
                    </button>
                </div>

                {/* TODO: list settings content */}
                <div className="min-h-40" aria-hidden="true" />
            </div>
        </div>
    );
}
