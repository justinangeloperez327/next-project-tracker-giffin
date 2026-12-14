// Single switch for sign-in. While AUTH_ENABLED is anything other than "true",
// the app skips the sign-in/register screens and everyone uses one shared
// local workspace account. Set AUTH_ENABLED=true to bring accounts back.
export function isAuthEnabled(env: Record<string, string | undefined> = process.env) {
  return env.AUTH_ENABLED?.trim().toLowerCase() === "true";
}

// Fixed identity for the shared workspace used while sign-in is off.
export const LOCAL_USER = {
  id: "00000000-0000-4000-8000-000000000001",
  name: "Local workspace",
  email: "local@giffin.invalid",
} as const;
