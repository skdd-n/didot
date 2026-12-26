'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

type SidebarLinkProps = {
    href: string;
    listId?: string;
    children: ReactNode;
};

export function SidebarLink({ href, listId, children }: SidebarLinkProps) {
    const searchParams = useSearchParams();
    const currentList = searchParams.get('list');
    const active = listId ? currentList === listId : !currentList;

    return (
        <Link
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`flex w-full items-center gap-3 rounded-xl border px-2 py-1.5 transition-colors ${
                active ? 'border-accent/50 bg-line/70' : 'border-transparent hover:border-line'
            }`}
        >
            {children}
        </Link>
    );
}
