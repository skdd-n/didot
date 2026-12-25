import type { ReactNode } from 'react';
import { Sidebar } from './sidebar';
import { ListTitleProvider } from './list-title-context';

export default function AppLayout({ children }: { children: ReactNode }) {
    return (
        <ListTitleProvider>
            <div className="grid h-dvh grid-cols-1 md:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[20rem_minmax(0,1fr)_20rem]">
                <Sidebar />

                <div className="min-h-0 min-w-0 overflow-hidden">{children}</div>

                <aside className="hidden min-h-0 min-w-0 overflow-y-auto xl:block">
                    {/* goals statistics and other */}
                </aside>
            </div>
        </ListTitleProvider>
    );
}
