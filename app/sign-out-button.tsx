'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { authClient } from '@/lib/auth-client';

export function SignOutButton() {
    const router = useRouter();
    const [pending, setPending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSignOut() {
        setPending(true);
        setError(null);

        try {
            const result = await authClient.signOut();

            if (result?.error) {
                setError(result.error.message || 'Failed to sign out');
                return;
            }

            router.push('/login');
            router.refresh();
        } catch {
            setError('Failed to sign out');
        } finally {
            setPending(false);
        }
    }

    return (
        <div className="flex flex-col items-end gap-1">
            {error && (
                <span role="alert" className="font-hand text-xs text-negative">
                    {error}
                </span>
            )}
            <button
                type="button"
                className="flex cursor-pointer items-center gap-2 font-hand text-sm transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-40"
                onClick={handleSignOut}
                disabled={pending}
            >
                {pending ? 'Signing out…' : 'Sign out'}
                <LogOut className="size-4" aria-hidden="true" />
            </button>
        </div>
    );
}
