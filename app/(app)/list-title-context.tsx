'use client';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
    type ChangeEvent,
    type KeyboardEvent,
    type ReactNode,
} from 'react';
import { TASK_LIST_TITLE_MAX_LENGTH } from '@/lib/task-lists/constants';
import { renameTaskListAction } from '@/lib/task-lists/actions';

const SAVE_DELAY = 500;

type Entry = {
    serverTitle: string;
    saved: string;
    lastSent: string;
    timer: ReturnType<typeof setTimeout> | null;
    saving: boolean;
};

type ListTitleContextValue = {
    getTitle: (listId: string, serverTitle: string) => string;
    getError: (listId: string) => string | undefined;
    changeTitle: (listId: string, value: string, serverTitle: string) => void;
    flushTitle: (listId: string, serverTitle: string) => void;
    syncServerTitle: (listId: string, serverTitle: string) => void;
};

const ListTitleContext = createContext<ListTitleContextValue | null>(null);

function normalizeTitle(title: string): string | null {
    const trimmed = title.trim();

    if (trimmed.length === 0 || trimmed.length > TASK_LIST_TITLE_MAX_LENGTH) {
        return null;
    }

    return trimmed;
}

export function ListTitleProvider({ children }: { children: ReactNode }) {
    const [overrides, setOverrides] = useState<Record<string, string>>({});
    const overridesRef = useRef(overrides);
    const entriesRef = useRef(new Map<string, Entry>());
    const [errors, setErrors] = useState<Record<string, string>>({});

    const setOverride = useCallback((listId: string, value: string) => {
        overridesRef.current = { ...overridesRef.current, [listId]: value };
        setOverrides(overridesRef.current);
    }, []);

    const removeOverride = useCallback((listId: string) => {
        if (!(listId in overridesRef.current)) {
            return;
        }

        const next = { ...overridesRef.current };
        delete next[listId];
        overridesRef.current = next;
        setOverrides(next);
    }, []);

    const setError = useCallback((listId: string, message: string | null) => {
        setErrors((prev) => {
            const next = { ...prev };

            if (message) {
                next[listId] = message;
            } else {
                delete next[listId];
            }

            return next;
        });
    }, []);

    const getOrCreateEntry = useCallback((listId: string, serverTitle: string) => {
        const entries = entriesRef.current;
        let entry = entries.get(listId);

        if (!entry) {
            entry = {
                serverTitle,
                saved: serverTitle,
                lastSent: serverTitle,
                timer: null,
                saving: false,
            };
            entries.set(listId, entry);
        }

        return entry;
    }, []);

    const runWorker = useCallback(
        async (entry: Entry, listId: string) => {
            if (entry.saving) {
                return;
            }

            entry.saving = true;

            try {
                while (true) {
                    const current = overridesRef.current[listId] ?? entry.serverTitle;
                    const next = normalizeTitle(current);

                    if (!next || next === entry.saved) {
                        break;
                    }

                    entry.lastSent = next;
                    const result = await renameTaskListAction(listId, next).catch(() => null);

                    if (!result || result.error) {
                        const latest = overridesRef.current[listId];
                        const latestNormalized = latest ? normalizeTitle(latest) : null;

                        setError(listId, result?.error ?? 'Could not save list title');

                        if (!latestNormalized || latest.trim() === next) {
                            setOverride(listId, entry.saved);
                            break;
                        }

                        continue;
                    }

                    entry.saved = next;
                    setError(listId, null);
                }
            } finally {
                entry.saving = false;
            }
        },
        [setError, setOverride]
    );

    const flushEntry = useCallback(
        (listId: string, entry: Entry) => {
            if (entry.timer) {
                clearTimeout(entry.timer);
                entry.timer = null;
            }

            const current = overridesRef.current[listId] ?? entry.serverTitle;
            const normalized = normalizeTitle(current);

            if (!normalized) {
                setOverride(listId, entry.saving ? entry.lastSent : entry.saved);
                return;
            }

            if (normalized === entry.saved) {
                if (current !== normalized) {
                    setOverride(listId, normalized);
                }
                return;
            }

            void runWorker(entry, listId);
        },
        [runWorker, setOverride]
    );

    const changeTitle = useCallback(
        (listId: string, value: string, serverTitle: string) => {
            const entry = getOrCreateEntry(listId, serverTitle);

            if (entry.timer) {
                clearTimeout(entry.timer);
                entry.timer = null;
            }

            setOverride(listId, value);
            setError(listId, null);

            const normalized = normalizeTitle(value);

            if (!normalized || normalized === entry.saved) {
                return;
            }

            entry.timer = setTimeout(() => {
                entry.timer = null;

                if (!entry.saving) {
                    void runWorker(entry, listId);
                }
            }, SAVE_DELAY);
        },
        [getOrCreateEntry, runWorker, setError, setOverride]
    );

    const flushTitle = useCallback(
        (listId: string, serverTitle: string) => {
            flushEntry(listId, getOrCreateEntry(listId, serverTitle));
        },
        [flushEntry, getOrCreateEntry]
    );

    const syncServerTitle = useCallback(
        (listId: string, serverTitle: string) => {
            const entry = getOrCreateEntry(listId, serverTitle);

            if (entry.serverTitle === serverTitle) {
                return;
            }

            entry.serverTitle = serverTitle;

            if (!entry.timer && !entry.saving) {
                entry.saved = serverTitle;
                const override = overridesRef.current[listId];

                if (override === undefined || override === serverTitle) {
                    removeOverride(listId);
                }
            }
        },
        [getOrCreateEntry, removeOverride]
    );

    const getTitle = useCallback(
        (listId: string, serverTitle: string) => overrides[listId] ?? serverTitle,
        [overrides]
    );

    const getError = useCallback((listId: string) => errors[listId], [errors]);

    useEffect(() => {
        function handleVisibilityChange() {
            if (document.visibilityState !== 'hidden') {
                return;
            }

            for (const [listId, entry] of entriesRef.current) {
                flushEntry(listId, entry);
            }
        }

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }, [flushEntry]);

    const contextValue = useMemo(
        () => ({ getTitle, getError, changeTitle, flushTitle, syncServerTitle }),
        [getTitle, getError, changeTitle, flushTitle, syncServerTitle]
    );

    return <ListTitleContext.Provider value={contextValue}>{children}</ListTitleContext.Provider>;
}

export function useListTitle(listId: string, serverTitle: string) {
    const context = useContext(ListTitleContext);

    if (!context) {
        throw new Error('useListTitle must be used within ListTitleProvider');
    }

    const { getTitle, getError, changeTitle, flushTitle, syncServerTitle } = context;

    useEffect(() => {
        syncServerTitle(listId, serverTitle);
    }, [syncServerTitle, listId, serverTitle]);

    const value = getTitle(listId, serverTitle);

    return {
        value,
        error: getError(listId),
        flush: () => flushTitle(listId, serverTitle),
        inputProps: {
            type: 'text' as const,
            name: 'title',
            value,
            maxLength: TASK_LIST_TITLE_MAX_LENGTH,
            onChange: (event: ChangeEvent<HTMLInputElement>) => {
                changeTitle(listId, event.target.value, serverTitle);
            },
            onBlur: () => {
                flushTitle(listId, serverTitle);
            },
            onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
                if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    flushTitle(listId, serverTitle);
                    event.currentTarget.blur();
                }
            },
            'aria-label': 'List title',
        },
    };
}
