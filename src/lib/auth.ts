import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySession } from "./session";

/**
 * Checks the admin session on the server. Every admin page and server action
 * calls this, so access does not depend on the proxy alone.
 */
export async function requireAdmin(): Promise<{ email: string }> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = await verifySession(token);
  if (!session) redirect("/admin/login");
  return session;
}
