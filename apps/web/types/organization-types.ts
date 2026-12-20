import { z } from "zod";

const NAME_MAX_LENGTH = 100;
const SLUG_MAX_LENGTH = 50;
const SLUG_MIN_LENGTH = 3;

export const createOrganizationSchema = z.strictObject({
  name: z
    .string({ error: "Name is required" })
    .transform((v) => v.normalize("NFC").trim().replace(/\s+/g, " "))
    .pipe(
      z
        .string()
        .min(1, "Name is required")
        .max(
          NAME_MAX_LENGTH,
          `Name must be at most ${NAME_MAX_LENGTH} characters`,
        )
        .regex(/^[^\p{C}]+$/u, "Name contains invalid characters"),
    ),
  slug: z
    .string({ error: "Slug is required" })
    .trim()
    .toLowerCase()
    .min(SLUG_MIN_LENGTH, `Slug must be at least ${SLUG_MIN_LENGTH} characters`)
    .max(SLUG_MAX_LENGTH, `Slug must be at most ${SLUG_MAX_LENGTH} characters`)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, numbers, and single hyphens only",
    ),
});

export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>;
