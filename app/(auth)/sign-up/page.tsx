'use client'
import React, { useState } from 'react'
import { signUp } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useRouter } from 'next/navigation'



export default function SignUpPage() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [role, setRole] = useState<'seeker' | 'recruiter' | 'admin'>('seeker')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setLoading(true)

    try {
        const { error } = await signUp.email({
            name,
            email,
            password,
            callbackURL: "/",
            role,
        } as Parameters<typeof signUp.email>[0]);

        if (error) {
            throw new Error(error.message);
        }
         router.push("/");

        } catch (error) {
            console.error(error);
        } finally {
                setLoading(false)
            }



    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4">
            <div className="w-full max-w-md space-y-6">
                <div className="text-center">
                    <h1 className="text-2xl font-bold tracking-tight">Create account</h1>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Join us today
                    </p>
                </div>

                {error && (
                    <div className="rounded-md border border-destructive/50 bg-destructive p-3 text-sm text-destructive dark:border-destructive/40">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                    <div className="space-y-2">
                        <label
                            htmlFor="name"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Full name
                        </label>
                        <Input
                            id="name"
                            name='name'
                            type="text"
                            placeholder="John Doe"
                            disabled={loading}
                            required
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="email"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Email address
                        </label>
                        <Input
                            id="email"
                            name='email'
                            type="email"
                            placeholder="name@company.com"
                            disabled={loading}
                            required
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="password"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Password
                        </label>
                        <Input
                            id="password"
                            name='password'
                            type="password"
                            placeholder="••••••••"
                            disabled={loading}
                            required
                            autoComplete="new-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="role"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            I am a
                        </label>
                        <select
                            id="role"
                            name='role'
                            disabled={loading}
                            required
                            value={role}
                            onChange={(e) => setRole(e.target.value as 'seeker' | 'recruiter' | 'admin')}
                            className="h-8 w-full min-w-0 rounded-lg border border-input bg-black text-shadow-white px-2.5 py-1 text-base transition-colors outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 md:text-sm"
                        >
                            <option value="seeker">Job Seeker</option>
                            <option value="recruiter">Recruiter</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    <Button type="submit" disabled={loading} className="w-full">
                        {loading ? 'Creating account...' : 'Sign up'}
                    </Button>
                </form>

                <p className="text-center text-sm text-muted-foreground">
                    Already have an account?{' '}
                    <a href="/sign-in" className="underline underline-offset-4 hover:text-primary">
                        Sign in
                    </a>
                </p>
            </div>
        </div>
    )
}
