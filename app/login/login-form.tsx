'use client';

import { useState } from 'react';
import type { SubmitEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

export function LoginForm() {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [pending, setPending] = useState(false);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const email = String(formData.get('email')).trim().toLowerCase();
        const password = String(formData.get('password'));

        setError(null);
        setPending(true);

        const { error } = await authClient.signIn.email({ email, password });

        setPending(false);

        if (error) {
            setError(error.message || 'Could not sign in. Check your email and password.');
            return;
        }

        router.push('/');
        router.refresh();
    }

    return (
        <main className="flex min-h-dvh items-center justify-center bg-background px-6">
            <form
                className="flex w-full max-w-sm flex-col gap-4 rounded-xl border border-line bg-background p-6"
                onSubmit={handleSubmit}
            >
                <div className="flex flex-col gap-1">
                    <h1>Sign in</h1>
                </div>

                <label className="flex flex-col gap-1 font-hand text-sm">
                    Email
                    <input
                        className="rounded-lg border border-line bg-transparent px-3 py-2 font-hand text-base focus:border-accent"
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                    />
                </label>

                <label className="flex flex-col gap-1 font-hand text-sm">
                    Password
                    <input
                        className="rounded-lg border border-line bg-transparent px-3 py-2 font-hand text-base focus:border-accent"
                        type="password"
                        name="password"
                        autoComplete="current-password"
                        required
                    />
                </label>

                {error && (
                    <p className="font-hand text-sm text-negative ab" role="alert">
                        {error}
                    </p>
                )}

                <button
                    className="cursor-pointer rounded-lg bg-accent px-4 py-2 font-hand text-background disabled:cursor-not-allowed disabled:opacity-50"
                    type="submit"
                    disabled={pending}
                >
                    {pending ? 'Signing in…' : 'Sign in'}
                </button>

                <p className="font-hand text-sm opacity-70">
                    No account?{' '}
                    <Link className="underline underline-offset-2" href="/register">
                        Create one
                    </Link>
                </p>
            </form>
        </main>
    );
}
