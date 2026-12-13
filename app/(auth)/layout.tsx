import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[linear-gradient(to_bottom_right,#FAF8FF,#F4F3FA,#E8DFF2)] px-4 py-4 text-[#1A1B20] antialiased sm:px-6 sm:py-8 lg:px-12">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#420093]"
        >
          <span className="inline-flex size-9 items-center justify-center rounded-[10px] bg-[linear-gradient(to_bottom_right,#420093,#712AE2)] text-white">
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              <path d="M12 6v6l2-1.5L16 12V6" />
            </svg>
          </span>
          <span className="font-heading text-lg font-medium tracking-tight">
            Xelo
          </span>
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center py-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}
