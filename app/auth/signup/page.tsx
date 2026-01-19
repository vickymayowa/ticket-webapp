"use client"

import type React from "react"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import usePaystackAutoResolve from "@/hooks/usePaystackAutoResolve"

export default function page() {
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [role, setRole] = useState<"organizer" | "user">("user")
    const [accountNumber, setAccountNumber] = useState("")
    const [businessName, setBusinessName] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const { signUp } = useAuth()
    const router = useRouter()

    const { loading: fetchingBankDetails, error: bankError, bankCode, accountName, resolve } = usePaystackAutoResolve()

    useEffect(() => {
        if (!accountNumber || accountNumber.length < 10) {
            return
        }

        const fetchBankDetails = async () => {
            await resolve(accountNumber)
        }

        const timer = setTimeout(fetchBankDetails, 100)
        return () => clearTimeout(timer)
    }, [accountNumber, resolve])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")

        if (password !== confirmPassword) {
            setError("Passwords do not match")
            return
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters")
            return
        }

        if (role === "organizer") {
            if (!bankCode || !accountNumber || !businessName) {
                setError("Please provide bank details to create a virtual account")
                return
            }
            if (accountNumber.length < 10) {
                setError("Please provide a valid account number")
                return
            }
        }

        setLoading(true)

        try {
            await signUp(email, password, firstName, lastName, role, {
                bankCode,
                accountNumber,
                businessName,
            })
            router.push("/")
        } catch (err) {
            console.log(err)
            setError(err instanceof Error ? err.message : "Failed to sign up")
        } finally {
            setLoading(false)
        }
    }


    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col space-y-2 text-center mb-8">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Create an account</h1>
                <p className="text-sm text-slate-500">
                    Get started with EventHub today
                </p>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm font-medium">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none text-slate-700">First Name</label>
                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="John"
                            required
                            className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none text-slate-700">Last Name</label>
                        <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="Doe"
                            required
                            className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium leading-none text-slate-700">Email Address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none text-slate-700">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none text-slate-700">Confirm</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-2 pt-2">
                    <label className="text-sm font-medium leading-none text-slate-700">I want to...</label>
                    <div className="grid grid-cols-2 gap-4">
                        <label
                            className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${role === "user" ? "border-primary bg-primary/5 text-primary" : "border-slate-100 hover:border-slate-200 text-slate-600"
                                }`}
                        >
                            <input
                                type="radio"
                                name="role"
                                value="user"
                                checked={role === "user"}
                                onChange={(e) => setRole(e.target.value as "user")}
                                className="sr-only"
                            />
                            <span className="font-bold">Buy Tickets</span>
                            <span className="text-xs opacity-70 mt-1">For Attendees</span>
                        </label>

                        <label
                            className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${role === "organizer" ? "border-primary bg-primary/5 text-primary" : "border-slate-100 hover:border-slate-200 text-slate-600"
                                }`}
                        >
                            <input
                                type="radio"
                                name="role"
                                value="organizer"
                                checked={role === "organizer"}
                                onChange={(e) => setRole(e.target.value as "organizer")}
                                className="sr-only"
                            />
                            <span className="font-bold">Sell Tickets</span>
                            <span className="text-xs opacity-70 mt-1">For Organizers</span>
                        </label>
                    </div>
                </div>

                {role === "organizer" && (
                    <div className="animate-in fade-in slide-in-from-top-2 space-y-4 pt-4 border-t border-slate-100">
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none text-slate-700">Business Name</label>
                            <input
                                type="text"
                                value={businessName}
                                onChange={(e) => setBusinessName(e.target.value)}
                                placeholder="Your Event Business"
                                className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none text-slate-700">Account Number</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={accountNumber}
                                    onChange={(e) => setAccountNumber(e.target.value)}
                                    placeholder="0123456789"
                                    className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-2 pr-10 text-sm ring-offset-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all"
                                />
                                {fetchingBankDetails && (
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                        <Loader2 className="w-5 h-5 text-primary animate-spin" />
                                    </div>
                                )}
                            </div>
                        </div>

                        {(bankCode || accountName) && (
                            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-lg border border-slate-100">
                                <div>
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Bank Code</label>
                                    <div className="text-sm font-medium text-slate-900">{bankCode || '-'}</div>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Account Name</label>
                                    <div className="text-sm font-medium text-slate-900 truncat">{accountName || '-'}</div>
                                </div>
                            </div>
                        )}

                        {bankError && (
                            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <p className="text-xs text-yellow-700">{bankError}</p>
                            </div>
                        )}

                        <p className="text-xs text-slate-500">
                            We use these details to create a virtual account for secure payouts.
                        </p>
                    </div>
                )}

                <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/20 mt-4"
                >
                    {loading && <Spinner className="w-4 h-4 mr-2" />}
                    {loading ? "Creating account..." : "Sign Up"}
                </Button>
            </form>

            <div className="mt-6 text-center text-sm">
                <p className="text-slate-500">
                    Already have an account?{" "}
                    <Link href="/auth/login" className="font-bold text-primary hover:text-primary/80 transition-colors">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    )
}
