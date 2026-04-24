"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const schema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const { login } = useAuth();
  const [showPw, setShowPw] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setApiError(null);
    const result = await login(data);

    if (result.success) {
      const from = params.get("from");
      router.push(from && from.startsWith("/") ? from : "/dashboard");
      return;
    }

    setApiError(result.error ?? "Login failed. Please try again.");
  };

  return (
    <div className="w-full max-w-lg animate-slide-up">
      <div className="app-shell-card rounded-2xl p-8 sm:p-10">
        <div className="mb-8">
          <p className="section-kicker mb-2">Sign In</p>
          <h1 className="text-3xl font-semibold text-[var(--text-primary)]">Welcome back</h1>
          <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
            Access your dashboard with a cleaner, brighter workspace.
          </p>
        </div>

        {apiError && (
          <div className="mb-6 flex items-start gap-3 rounded-xl bg-[var(--danger-soft)] p-4 text-sm text-[var(--danger)]">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{apiError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <div>
            <label htmlFor="email" className="muted-label mb-2 block">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              {...register("email")}
              className={`input-base ${errors.email ? "error" : ""}`}
            />
            {errors.email && <p className="mt-2 text-xs text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="password" className="muted-label mb-2 block">Password</label>
            <div className="relative">
              <input
                id="password"
                type={showPw ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                {...register("password")}
                className={`input-base pr-12 ${errors.password ? "error" : ""}`}
              />
              <button
                type="button"
                onClick={() => setShowPw((current) => !current)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
              >
                {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {errors.password && <p className="mt-2 text-xs text-red-500">{errors.password.message}</p>}
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">
          Need an account?{" "}
          <Link href="/register" className="font-semibold text-[var(--accent-secondary)]">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
