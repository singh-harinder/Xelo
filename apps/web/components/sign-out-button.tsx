"use client";

import { signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignOutButton() {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);
    const { error } = await signOut();

    if (error) {
      console.error("Error signing out:", error);
      setIsSigningOut(false);
      return;
    }

    router.push("/signin");
    router.refresh();
  }

  return (
    <div>
      <button onClick={handleSignOut} disabled={isSigningOut}>
        {isSigningOut ? "Signing out..." : "Sign Out"}
      </button>
    </div>
  );
}
