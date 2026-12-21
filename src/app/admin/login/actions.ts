"use server";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_MAX_AGE, signSession } from "@/lib/session";

/**
 * The hash is stored base64-encoded because bcrypt hashes contain "$", which
 * .env files expand as variables. A raw "$2..." hash is also accepted.
 */
function readPasswordHash(): string | null {
  const value = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (!value) return null;
  if (value.startsWith("$2")) return value;
  const decoded = Buffer.from(value, "base64").toString("utf8");
  return decoded.startsWith("$2") ? decoded : null;
}

export interface LoginState {
  error: string;
  email: string;
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const hash = readPasswordHash();
  if (!adminEmail || !hash) {
    return { error: "Admin login is not configured. Set ADMIN_EMAIL and ADMIN_PASSWORD_HASH.", email };
  }

  // Always run the hash check so wrong emails take as long as wrong passwords.
  const passwordOk = await bcrypt.compare(password, hash);
  if (!passwordOk || email !== adminEmail) {
    return { error: "Email or password is incorrect.", email };
  }

  const token = await signSession(process.env.ADMIN_EMAIL as string);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  redirect("/admin");
}

export async function logout(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}
