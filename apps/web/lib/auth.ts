import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { organization } from "better-auth/plugins";
import { prisma } from "@xelo/db";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [organization(), nextCookies()],
  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          if (session.activeOrganizationId) {
            return {
              data: session,
            };
          }

          const activeOrganization = await prisma.member.findFirst({
            where: {
              userId: session.userId,
            },
            orderBy: {
              createdAt: "desc",
            },
            select: {
              organizationId: true,
            },
          });
          return {
            data: {
              ...session,
              activeOrganizationId: activeOrganization?.organizationId ?? null,
            },
          };
        },
      },
    },
  },
});
