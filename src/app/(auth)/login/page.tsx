// src/app/(auth)/login/page.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/forms/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your NextStack account",
};

export default function LoginPage() {
  return (
    <div className="w-full max-w-md">
      {/* Card */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-8">
        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg mb-4">
            <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Sign in to your account to continue
          </p>
        </div>

        <Suspense fallback={<div className="space-y-4 animate-pulse"><div className="h-10 bg-slate-200 rounded-xl" /><div className="h-10 bg-slate-200 rounded-xl" /><div className="h-12 bg-slate-200 rounded-xl" /></div>}>
          <LoginForm />
        </Suspense>
      </div>

      {/* Demo credentials */}
      <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-xs font-semibold text-amber-800 mb-2">🔑 Demo credentials</p>
        <div className="space-y-1 text-xs text-amber-700 font-mono">
          <p>Admin: admin@example.com / Admin@123456</p>
          <p>User: user@example.com / User@123456</p>
        </div>
      </div>
    </div>
  );
}
