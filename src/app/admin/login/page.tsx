import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-5 py-20">
      <div className="w-full max-w-sm rounded-2xl border border-line bg-white p-8">
        <Logo />
        <h1 className="mt-6 text-lg font-semibold">Admin sign in</h1>
        <div className="mt-5">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
