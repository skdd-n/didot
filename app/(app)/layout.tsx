import type { ReactNode } from 'react';
import { Sidebar } from './sidebar';
import { AppShell } from './app-shell';
import { ListTitleProvider } from './list-title-context';

export default function AppLayout({ children }: { children: ReactNode }) {
    return (
        <ListTitleProvider>
            <AppShell sidebar={<Sidebar />}>{children}</AppShell>
        </ListTitleProvider>
    );
}
