import SignOutButton from "@/app/components/sign-out-button";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/signin");
  }

  const data = await auth.api.listOrganizations({
    headers: await headers(),
  });

  if (data.length === 0) {
    redirect("/create-organization");
  }

  return (
    <>
      <div>
        Welcome {session.user.name}
        <SignOutButton />
      </div>
      <div>
        <h1>
          Your organizations are: {data.map((org) => org.name).join(", ")}
        </h1>
      </div>
    </>
  );
}
