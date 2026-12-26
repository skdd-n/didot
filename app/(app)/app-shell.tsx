'use client';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type MouseEvent,
    type ReactNode,
} from 'react';
import { Menu, X } from 'lucide-react';

const MobileNavContext = createContext<{ open: () => void; expanded: boolean } | null>(null);

export function MobileNavButton() {
    const nav = useContext(MobileNavContext);

    if (!nav) {
        return null;
    }

    return (
        <button
            type="button"
            onClick={nav.open}
            aria-label="Open navigation"
            aria-expanded={nav.expanded}
            aria-controls="app-sidebar"
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-line bg-surface-alt transition-colors hover:bg-line/50 md:hidden"
        >
            <Menu className="size-5" aria-hidden="true" />
        </button>
    );
}

export function AppShell({ sidebar, children }: { sidebar: ReactNode; children: ReactNode }) {
    const [navOpen, setNavOpen] = useState(false);
    const openNav = useCallback(() => setNavOpen(true), []);

    useEffect(() => {
        if (!navOpen) {
            return;
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape' && !document.querySelector('dialog[open]')) {
                setNavOpen(false);
            }
        }

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [navOpen]);

    function handleSidebarClick(event: MouseEvent<HTMLDivElement>) {
        if ((event.target as HTMLElement).closest('a')) {
            setNavOpen(false);
        }
    }

    return (
        <MobileNavContext.Provider value={{ open: openNav, expanded: navOpen }}>
            <div className="grid h-dvh grid-cols-1 md:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[20rem_minmax(0,1fr)_20rem]">
                <div
                    className={`fixed inset-0 z-30 bg-foreground/30 backdrop-blur-[2px] transition-opacity duration-200 md:hidden ${
                        navOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
                    }`}
                    onClick={() => setNavOpen(false)}
                    aria-hidden="true"
                />

                <aside
                    id="app-sidebar"
                    aria-label="Sidebar"
                    className={`fixed inset-y-0 left-0 z-40 flex w-[min(20rem,85vw)] flex-col border-r-2 border-line bg-surface-alt shadow-xl transition-[translate,visibility] duration-200 ease-out md:static md:z-auto md:w-auto md:translate-x-0 md:visible md:pointer-events-auto md:shadow-none ${
                        navOpen
                            ? 'visible translate-x-0'
                            : 'pointer-events-none invisible -translate-x-full'
                    }`}
                >
                    <div className="flex min-h-0 flex-1 flex-col" onClick={handleSidebarClick}>
                        {sidebar}
                    </div>
                </aside>

                <button
                    type="button"
                    onClick={() => setNavOpen(false)}
                    aria-label="Close navigation"
                    className={`fixed left-[calc(min(20rem,85vw)+0.5rem)] top-3 z-50 flex size-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-alt shadow-md transition-[opacity,visibility] duration-200 hover:opacity-80 md:hidden ${
                        navOpen
                            ? 'visible opacity-100 delay-200'
                            : 'pointer-events-none invisible opacity-0 delay-0'
                    }`}
                >
                    <X className="size-5" aria-hidden="true" />
                </button>

                <div className="min-h-0 min-w-0 overflow-hidden">{children}</div>

                <aside className="hidden min-h-0 min-w-0 overflow-y-auto xl:block">
                    {/* goals statistics and other */}
                </aside>
            </div>
        </MobileNavContext.Provider>
    );
}
