'use client';

import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2, X } from 'lucide-react';
import { useListTitle } from '@/app/(app)/list-title-context';
import { deleteTaskListAction, updateTaskListAppearanceAction } from '@/lib/task-lists/actions';
import type { TaskListColorId, TaskListIconId } from '@/lib/task-lists/constants';
import {
    TASK_LIST_COLORS,
    TASK_LIST_ICONS,
    findTaskListColor,
    findTaskListIcon,
} from '@/lib/task-lists/visuals';
import type { TaskList } from '@/lib/types/task-list';

export function ListSettingsButton({ list }: { list: TaskList }) {
    const [open, setOpen] = useState(false);
    const { Icon } = findTaskListIcon(list.icon);
    const color = findTaskListColor(list.color);

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label={`Settings for ${list.title}`}
                className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-xl transition duration-300 hover:opacity-80"
                style={{ backgroundColor: color.value, color: color.foreground }}
            >
                <Icon className="size-4" aria-hidden="true" />
            </button>

            {open && <ListSettingsModal list={list} onClose={() => setOpen(false)} />}
        </>
    );
}

function ListSettingsModal({ list, onClose }: { list: TaskList; onClose: () => void }) {
    const router = useRouter();
    const [iconId, setIconId] = useState<TaskListIconId>(() => findTaskListIcon(list.icon).id);
    const [colorId, setColorId] = useState<TaskListColorId>(() => findTaskListColor(list.color).id);
    const [confirmingDelete, setConfirmingDelete] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [pending, startTransition] = useTransition();
    const selectedColor = findTaskListColor(colorId);
    const {
        value: title,
        error: titleError,
        flush: flushTitleEdit,
        inputProps: titleInputProps,
    } = useListTitle(list.id, list.title);
    const displayedError = error ?? titleError;

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                flushTitleEdit();
                onClose();
            }
        }

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [flushTitleEdit, onClose]);

    function handleClose() {
        flushTitleEdit();
        onClose();
    }

    function applyAppearance(nextIcon: TaskListIconId, nextColor: TaskListColorId) {
        const previousIcon = iconId;
        const previousColor = colorId;

        setIconId(nextIcon);
        setColorId(nextColor);
        setError(null);

        startTransition(async () => {
            const result = await updateTaskListAppearanceAction(list.id, nextIcon, nextColor);

            if (result.error) {
                setIconId(previousIcon);
                setColorId(previousColor);
                setError(result.error);
            }
        });
    }

    function handleDelete() {
        setError(null);

        startTransition(async () => {
            const result = await deleteTaskListAction(list.id);

            if (result.error) {
                setConfirmingDelete(false);
                setError(result.error);
                return;
            }

            onClose();
            router.push('/');
            router.refresh();
        });
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="List settings"
        >
            <div
                className="absolute inset-0 bg-foreground/30 backdrop-blur-[2px]"
                onClick={handleClose}
                aria-hidden="true"
            />

            <div className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-md flex-col gap-4 overflow-y-auto rounded-2xl border-2 border-line bg-surface p-5 shadow-xl">
                <div className="flex items-center justify-between gap-4">
                    <input
                        {...titleInputProps}
                        className="min-w-0 flex-1 bg-transparent font-hand text-2xl font-semibold"
                    />
                    <button
                        type="button"
                        onClick={handleClose}
                        aria-label="Close"
                        className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-opacity hover:opacity-70"
                    >
                        <X className="size-5" aria-hidden="true" />
                    </button>
                </div>

                <section className="flex flex-col gap-2">
                    <h3 className="font-hand text-sm opacity-60">Icon</h3>
                    <div className="grid grid-cols-4 gap-2">
                        {TASK_LIST_ICONS.map(({ id, label, Icon }) => {
                            const selected = id === iconId;

                            return (
                                <button
                                    key={id}
                                    type="button"
                                    disabled={pending}
                                    onClick={() => applyAppearance(id, colorId)}
                                    aria-label={label}
                                    aria-pressed={selected}
                                    className={`flex h-12 cursor-pointer items-center justify-center rounded-xl border transition duration-300 disabled:cursor-not-allowed ${
                                        selected
                                            ? 'border-transparent'
                                            : 'border-line hover:bg-line/50'
                                    }`}
                                    style={
                                        selected
                                            ? {
                                                  backgroundColor: selectedColor.value,
                                                  color: selectedColor.foreground,
                                              }
                                            : undefined
                                    }
                                >
                                    <Icon className="size-5" aria-hidden="true" />
                                </button>
                            );
                        })}
                    </div>
                </section>

                <section className="flex flex-col gap-2">
                    <h3 className="font-hand text-sm opacity-60">Color</h3>
                    <div className="grid grid-cols-5 gap-2">
                        {TASK_LIST_COLORS.map((color) => {
                            const selected = color.id === colorId;

                            return (
                                <button
                                    key={color.id}
                                    type="button"
                                    disabled={pending}
                                    onClick={() => applyAppearance(iconId, color.id)}
                                    aria-label={color.label}
                                    aria-pressed={selected}
                                    className={`h-9 w-full cursor-pointer rounded-full border border-line/70 transition duration-300 hover:scale-[1.02] disabled:cursor-not-allowed ${
                                        selected
                                            ? 'ring-2 ring-accent ring-offset-2 ring-offset-surface'
                                            : ''
                                    }`}
                                    style={{ backgroundColor: color.value }}
                                />
                            );
                        })}
                    </div>
                </section>

                {displayedError && (
                    <p role="alert" className="font-hand text-sm text-negative">
                        {displayedError}
                    </p>
                )}

                <div className="border-t border-line pt-3">
                    {confirmingDelete ? (
                        <div className="flex flex-col gap-3">
                            <p className="font-hand text-sm">
                                Delete “{title}”? Tasks will move to Inbox.
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    disabled={pending}
                                    onClick={() => {
                                        setConfirmingDelete(false);
                                        setError(null);
                                    }}
                                    className="cursor-pointer rounded-xl border border-line px-3 py-2 font-hand text-sm transition-colors duration-300 hover:bg-line/50 disabled:cursor-not-allowed"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    disabled={pending}
                                    onClick={handleDelete}
                                    className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-negative px-3 py-2 font-hand text-sm text-surface transition-opacity duration-300 hover:opacity-80 disabled:cursor-not-allowed"
                                >
                                    <Trash2 className="size-4" aria-hidden="true" />
                                    {pending ? 'Deleting…' : 'Delete'}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <button
                            type="button"
                            disabled={pending}
                            onClick={() => setConfirmingDelete(true)}
                            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-negative/30 px-3 py-2 font-hand text-sm text-negative transition-colors duration-300 hover:bg-negative/10 disabled:cursor-not-allowed"
                        >
                            <Trash2 className="size-4" aria-hidden="true" />
                            Delete list
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
