"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  CreateOrganizationInput,
  createOrganizationSchema,
} from "@/types/organization-types";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

// A helper function to convert a string into a URL-friendly slug.
function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function CreateOrganizationPage() {
  const router = useRouter();

  // Once the person types their own slug, stop auto-filling it from the name.
  const slugEditedManually = React.useRef(false);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateOrganizationInput>({
    resolver: zodResolver(createOrganizationSchema),
    defaultValues: { name: "", slug: "" },
    mode: "onTouched",
  });

  async function onSubmit(values: CreateOrganizationInput) {
    const { error } = await authClient.organization.create({
      name: values.name,
      slug: values.slug,
      keepCurrentActiveOrganization: false,
    });

    if (error) {
      setError("root.serverError", {
        message: error.message || "Something went wrong. Please try again.",
      });
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="flex min-h-dvh flex-col justify-center bg-background px-4 py-4 text-foreground sm:px-6 sm:py-8 lg:px-12">
      <main className="flex flex-1 items-center justify-center py-6 sm:py-8">
        <section className="w-full min-w-0 max-w-105">
          <article className="flex flex-col gap-4 rounded-xl border border-border/60 bg-card p-6 text-card-foreground shadow-xl shadow-primary/10 sm:gap-6 sm:p-8">
            <header className="flex flex-col gap-1">
              <h1 className="text-balance wrap-break-word text-3xl font-heading tracking-tight">
                Create an organization
              </h1>
              <p className="text-pretty text-sm text-muted-foreground">
                Set a name and URL slug for your organization.
              </p>
            </header>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <FieldGroup>
                {/* Name */}
                <Field data-invalid={!!errors.name}>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    id="name"
                    type="text"
                    autoComplete="organization"
                    placeholder="Name of the organization"
                    className="h-11 rounded-full px-4"
                    aria-invalid={!!errors.name}
                    {...register("name", {
                      onChange: (e) => {
                        if (!slugEditedManually.current) {
                          setValue("slug", toSlug(e.target.value), {
                            shouldDirty: true,
                          });
                        }
                      },
                    })}
                  />
                  <FieldError errors={[errors.name]} />
                </Field>

                {/* Slug */}
                <Field data-invalid={!!errors.slug}>
                  <FieldLabel htmlFor="slug">Slug</FieldLabel>
                  <Input
                    id="slug"
                    type="text"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="Enter the slug for the organization"
                    className="h-11 rounded-full px-4"
                    aria-invalid={!!errors.slug}
                    {...register("slug", {
                      onChange: (e) => {
                        slugEditedManually.current =
                          e.target.value.trim().length > 0;
                      },
                    })}
                  />
                  <FieldDescription>
                    Lowercase letters, numbers, and hyphens only.
                  </FieldDescription>
                  <FieldError errors={[errors.slug]} />
                </Field>

                {errors.root?.serverError && (
                  <p
                    role="alert"
                    className="wrap-break-word rounded-lg bg-destructive/10 px-4 py-2 text-xs font-medium text-destructive"
                  >
                    {errors.root.serverError.message}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-11 w-full gap-2 rounded-full"
                >
                  Create organization
                  <ArrowRight className="size-4.5" />
                </Button>
              </FieldGroup>
            </form>
          </article>
        </section>
      </main>
    </div>
  );
}
