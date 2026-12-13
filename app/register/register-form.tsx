'use client';

import { useState } from 'react';
import type { SubmitEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

export function RegisterForm() {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [pending, setPending] = useState(false);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const email = String(formData.get('email')).trim().toLowerCase();
        const password = String(formData.get('password'));
        const name = email.split('@')[0] || email;

        setError(null);

        if (!email) {
            setError('Enter an email address.');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError('Enter a valid email address.');
            return;
        }

        if (password.length < 8) {
            setError('Password must be at least 8 characters.');
            return;
        }

        setPending(true);

        const { error } = await authClient.signUp.email({ email, password, name });

        setPending(false);

        if (error) {
            setError(error.message || 'Could not create an account.');
            return;
        }

        router.push('/');
        router.refresh();
    }

    return (
        <main className="flex min-h-dvh items-center justify-center px-6">
            <form
                className="relative flex w-full max-w-sm flex-col gap-4 rounded-xl border border-line bg-background p-6 pt-2"
                onSubmit={handleSubmit}
                noValidate
            >
                <div className="flex flex-col gap-1">
                    <h1>Create account</h1>
                </div>

                <label className="flex flex-col gap-1 font-hand text-sm">
                    Email
                    <input
                        className="rounded-lg border border-line bg-surface px-3 py-2 font-hand text-base focus:border-accent"
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                    />
                </label>

                <label className="flex flex-col gap-1 font-hand text-sm">
                    Password
                    <input
                        className="rounded-lg border border-line bg-surface px-3 py-2 font-hand text-base focus:border-accent"
                        type="password"
                        name="password"
                        autoComplete="new-password"
                        minLength={8}
                        required
                    />
                    <span className="text-xs opacity-60">At least 8 characters.</span>
                </label>

                {error && (
                    <p
                        className="absolute inset-x-0 top-full mt-2 text-center font-hand text-sm text-negative"
                        role="alert"
                    >
                        {error}
                    </p>
                )}

                <button
                    className="mt-2 cursor-pointer rounded-lg bg-accent px-4 py-2 font-hand text-background disabled:cursor-not-allowed disabled:opacity-50"
                    type="submit"
                    disabled={pending}
                >
                    {pending ? 'Creating account…' : 'Create account'}
                </button>

                <p className="font-hand text-sm opacity-70">
                    Already have an account?{' '}
                    <Link className="underline underline-offset-2" href="/login">
                        Sign in
                    </Link>
                </p>
            </form>
        </main>
    );
}
