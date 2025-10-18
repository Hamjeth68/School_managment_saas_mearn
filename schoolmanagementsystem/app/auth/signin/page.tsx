"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to dashboard since authentication is disabled
    router.push("/dashboard");
  }, [router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF7F1] p-4">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-[#2E2A5A]">
          Redirecting to dashboard...
        </h2>
        <p className="mt-2 text-gray-600">
          Authentication is currently disabled
        </p>
      </div>
    </div>
  );
}
