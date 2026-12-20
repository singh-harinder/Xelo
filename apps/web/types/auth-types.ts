import { z } from "zod";

const EMAIL_MAX_LENGTH = 255;
const NAME_MAX_LENGTH = 100;
const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_LENGTH = 128;

export const signUpSchema = z.strictObject({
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
        .regex(/^[^\p{C}<>]+$/u, "Name contains invalid characters"),
    ),
  email: z
    .string({ error: "Email is required" })
    .trim()
    .toLowerCase()
    .max(
      EMAIL_MAX_LENGTH,
      `Email must be at most ${EMAIL_MAX_LENGTH} characters`,
    )
    .pipe(z.email({ error: "Email is invalid" })),
  password: z
    .string({ error: "Password is required" })
    .min(
      PASSWORD_MIN_LENGTH,
      `Password must be at least ${PASSWORD_MIN_LENGTH} characters`,
    )
    .max(
      PASSWORD_MAX_LENGTH,
      `Password must be at most ${PASSWORD_MAX_LENGTH} characters`,
    ),
});

export const signInSchema = z.strictObject({
  email: z.email({ error: "Enter a valid email" }).trim().toLowerCase(),
  password: z.string().min(1, { error: "Password is required" }),
});

export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
