"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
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
import { useRouter } from "next/navigation";
import { SignInInput, signInSchema } from "@/types/auth-types";
import { zodResolver } from "@hookform/resolvers/zod";

// Margin palette (hex values so this file needs no Tailwind config)
const inputClass =
  "h-auto w-full rounded-[10px] border-[#CCC3D6] bg-white px-4 py-3 text-base shadow-none md:text-sm " +
  "placeholder:text-[#4A4453]/60 focus-visible:border-[#420093] focus-visible:ring-2 focus-visible:ring-[#420093]/20 " +
  "aria-invalid:border-[#BA1A1A] aria-invalid:ring-[#BA1A1A]/20";
const labelClass = "text-sm font-medium text-[#1A1B20]";
const errorClass = "text-xs text-[#BA1A1A]";
const iconClass =
  "pointer-events-none absolute left-3.5 size-[18px] text-[#4A4453]";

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
    <>
      {/* Form card */}

      <section className="w-full min-w-0 max-w-[420px]">
        <article className="flex flex-col gap-4 rounded-xl border border-[#CCC3D6]/60 bg-white p-6 shadow-[0_8px_30px_rgba(66,0,147,0.08)] sm:gap-6 sm:p-8">
          <header className="flex flex-col gap-1">
            <h1 className="text-balance break-words font-[Outfit,sans-serif] text-[30px] font-semibold leading-9 tracking-[-0.25px] sm:text-[32px] sm:leading-10">
              Good to see you again
            </h1>
            <p className="text-pretty text-sm text-[#4A4453]">
              Sign in to your Xelo account.
            </p>
          </header>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <FieldGroup>
              {/* Email */}
              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="email" className={labelClass}>
                  Email address
                </FieldLabel>
                <div className="relative flex items-center">
                  <Mail className={iconClass} aria-hidden="true" />
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="clara@studio.co"
                    className={`${inputClass} pl-10`}
                    aria-invalid={!!errors.email}
                    {...register("email")}
                  />
                </div>
                <FieldError errors={[errors.email]} className={errorClass} />
              </Field>

              {/* Password */}
              <Field data-invalid={!!errors.password}>
                <div className="flex items-center justify-between gap-4">
                  <FieldLabel htmlFor="password" className={labelClass}>
                    Password
                  </FieldLabel>
                  <Link
                    href="/forgot-password"
                    className="rounded-sm text-xs font-medium text-[#420093] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#420093]"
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
                    className={`${inputClass} pl-10 pr-12`}
                    aria-invalid={!!errors.password}
                    {...register("password")}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0.5 size-10 rounded-[10px] text-[#4A4453] hover:bg-[#EFEDF4] hover:text-[#1A1B20] sm:right-2 sm:size-8"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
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
                <FieldError errors={[errors.password]} className={errorClass} />
              </Field>

              {errors.root?.serverError && (
                <p
                  role="alert"
                  className="break-words rounded-[10px] bg-[#FDECEC] px-4 py-2 text-xs font-medium text-[#BA1A1A]"
                >
                  {errors.root.serverError.message}
                </p>
              )}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="min-h-11 w-full rounded-[10px] bg-[linear-gradient(to_right,#420093,#5B21B6,#712AE2)] px-6 py-3 text-sm font-medium text-white hover:opacity-95 focus-visible:ring-2 focus-visible:ring-[#420093] focus-visible:ring-offset-2"
              >
                {isSubmitting ? "Signing in..." : "Sign in"}
              </Button>
            </FieldGroup>
          </form>

          <footer className="border-t border-[#CCC3D6]/50 pt-2 text-center">
            <p className="text-sm text-[#4A4453]">
              New to Xelo?
              <Link
                href="/signup"
                className="ml-1 inline-block py-1 font-medium text-[#420093] hover:underline"
              >
                Create an account
              </Link>
            </p>
          </footer>
        </article>
      </section>
    </>
  );
}
