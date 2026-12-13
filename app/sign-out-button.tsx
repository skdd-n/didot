'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { authClient } from '@/lib/auth-client';

export function SignOutButton() {
    const router = useRouter();
    const [pending, setPending] = useState(false);

    async function handleSignOut() {
        setPending(true);
        await authClient.signOut();
        router.push('/login');
        router.refresh();
        setPending(false);
    }

    return (
        <button
            type="button"
            className="flex cursor-pointer items-center gap-1 font-hand text-sm transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-40"
            onClick={handleSignOut}
            disabled={pending}
        >
            <LogOut className="size-4" aria-hidden="true" />
            {pending ? 'Signing out…' : 'Sign out'}
        </button>
    );
}
