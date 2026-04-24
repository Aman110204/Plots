"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const schema = z
  .object({
    companyName: z.string().min(2, "Company name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email"),
    phone: z
      .string()
      .min(10, "Phone must be at least 10 digits")
      .regex(/^\+?[\d\s\-()]+$/, "Invalid phone number"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain an uppercase letter")
      .regex(/[0-9]/, "Must contain a number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const { register: registerUser } = useAuth();
  const [showPw, setShowPw] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setApiError(null);
    setSuccessMsg(null);

    const { confirmPassword: _confirmPassword, ...payload } = data;
    const result = await registerUser(payload);

    if (result.success) {
      setSuccessMsg((result as { message?: string }).message ?? "Account created. Redirecting...");
      setTimeout(() => router.push("/dashboard"), 1500);
      return;
    }

    setApiError(result.error ?? "Registration failed. Please try again.");
  };

  return (
    <div className="w-full max-w-lg animate-slide-up">
      <div className="app-shell-card rounded-2xl p-8 sm:p-10">
        <div className="mb-8">
          <p className="section-kicker mb-2">Create Account</p>
          <h1 className="text-3xl font-semibold text-[var(--text-primary)]">Start your workspace</h1>
          <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
            Set up your business account and move straight into the dashboard.
          </p>
        </div>

        {apiError && (
          <div className="mb-6 flex items-start gap-3 rounded-xl bg-[var(--danger-soft)] p-4 text-sm text-[var(--danger)]">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{apiError}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-6 flex items-start gap-3 rounded-xl bg-[var(--accent-primary-soft)] p-4 text-sm text-[var(--accent-primary)]">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <div>
            <label className="muted-label mb-2 block">Company Name</label>
            <input
              type="text"
              autoComplete="organization"
              placeholder="Acme Properties"
              {...register("companyName")}
              className={`input-base ${errors.companyName ? "error" : ""}`}
            />
            {errors.companyName && <p className="mt-2 text-xs text-red-500">{errors.companyName.message}</p>}
          </div>

          <div>
            <label className="muted-label mb-2 block">Work Email</label>
            <input
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              {...register("email")}
              className={`input-base ${errors.email ? "error" : ""}`}
            />
            {errors.email && <p className="mt-2 text-xs text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <label className="muted-label mb-2 block">Phone Number</label>
            <input
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              {...register("phone")}
              className={`input-base ${errors.phone ? "error" : ""}`}
            />
            {errors.phone && <p className="mt-2 text-xs text-red-500">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="muted-label mb-2 block">Password</label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                autoComplete="new-password"
                placeholder="At least 8 characters, 1 uppercase, 1 number"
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

          <div>
            <label className="muted-label mb-2 block">Confirm Password</label>
            <input
              type={showPw ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Repeat your password"
              {...register("confirmPassword")}
              className={`input-base ${errors.confirmPassword ? "error" : ""}`}
            />
            {errors.confirmPassword && <p className="mt-2 text-xs text-red-500">{errors.confirmPassword.message}</p>}
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Creating account...
              </>
            ) : (
              "Create account"
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[var(--accent-secondary)]">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
