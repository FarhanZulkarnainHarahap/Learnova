import type { AuthErrors } from "./auth-validation";

/** What the auth Server Actions return to the form. Never contains the password. */
export type AuthFormState =
  | { status: "idle" }
  | { status: "error"; message?: string; fieldErrors?: AuthErrors; values: { name?: string; email: string } }
  | { status: "pending-approval"; email: string };

export const initialAuthState: AuthFormState = { status: "idle" };
