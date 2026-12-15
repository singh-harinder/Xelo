"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signIn } from "@/lib/auth-client";
import { SignInInput, signInSchema } from "@/types/auth-types";

const iconClass =
  "pointer-events-none absolute left-3.5 size-[18px] text-muted-foreground";

export default function SignInPage() {
  const [showPassword, setShowPassword] = React.useState(false);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignInInput>({
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
    resolver: zodResolver(signInSchema),
  });

  async function onSubmit(values: SignInInput) {
    const { error } = await signIn.email({
      email: values.email,
      password: values.password,
    });

    if (error) {
      setError("root.serverError", {
        message: error.message || "Something went wrong. Please try again.",
      });
      return;
    }
    router.push("/dashboard");
  }

  return (
    <section className="w-full min-w-0 max-w-[420px]">
      <article className="flex flex-col gap-4 rounded-xl border border-border/60 bg-card p-6 text-card-foreground shadow-xl shadow-primary/10 sm:gap-6 sm:p-8">
        <header className="flex flex-col gap-1">
          <h1 className="text-balance break-words font-heading text-[30px] font-semibold leading-9 tracking-[-0.25px] sm:text-[32px] sm:leading-10">
            Good to see you again
          </h1>
          <p className="text-pretty text-sm text-muted-foreground">
            Sign in to your Xelo account.
          </p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            {/* Email */}
            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor="email">Email address</FieldLabel>
              <div className="relative flex items-center">
                <Mail className={iconClass} aria-hidden="true" />
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="clara@studio.co"
                  className="h-11 rounded-lg pl-10 pr-4"
                  aria-invalid={!!errors.email}
                  {...register("email")}
                />
              </div>
              <FieldError errors={[errors.email]} />
            </Field>

            {/* Password */}
            <Field data-invalid={!!errors.password}>
              <div className="flex items-center justify-between gap-4">
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Link
                  href="/forgot-password"
                  className="rounded-sm text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative flex items-center">
                <Lock className={iconClass} aria-hidden="true" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="h-11 rounded-lg pl-10 pr-12"
                  aria-invalid={!!errors.password}
                  {...register("password")}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0.5 size-10 rounded-lg text-muted-foreground sm:right-2 sm:size-8"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((s) => !s)}
                >
                  {showPassword ? (
                    <EyeOff className="size-[18px]" />
                  ) : (
                    <Eye className="size-[18px]" />
                  )}
                </Button>
              </div>
              <FieldError errors={[errors.password]} />
            </Field>

            {errors.root?.serverError && (
              <p
                role="alert"
                className="break-words rounded-lg bg-destructive/10 px-4 py-2 text-xs font-medium text-destructive"
              >
                {errors.root.serverError.message}
              </p>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="min-h-11 w-full rounded-lg bg-linear-to-r from-primary via-brand-mid to-brand-end px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-95"
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </Button>
          </FieldGroup>
        </form>

        <footer className="border-t border-border/50 pt-2 text-center">
          <p className="text-sm text-muted-foreground">
            New to Xelo?
            <Link
              href="/signup"
              className="ml-1 inline-block py-1 font-medium text-primary hover:underline"
            >
              Create an account
            </Link>
          </p>
        </footer>
      </article>
    </section>
  );
}
