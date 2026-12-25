import Link from "next/link";
import { login } from "@/app/admin/auth-actions";
import { adminConfigured } from "@/lib/admin-auth";

type SP = { searchParams: Promise<{ error?: string; next?: string }> };

export default async function AdminLogin({ searchParams }: SP) {
  const { error, next } = await searchParams;
  const configured = adminConfigured();

  return (
    <div className="grid min-h-dvh place-items-center px-4">
      <div className="w-full max-w-sm rounded-md border border-seam bg-card p-8">
        <Link href="/" className="font-display text-2xl text-coal">
          Burger<span className="text-tile">House</span>
        </Link>
        <h1 className="mt-6 font-display text-2xl text-coal">Admin sign-in</h1>
        <p className="mt-1 text-sm text-husk">Staff access only.</p>

        {error === "1" && (
          <p className="mt-4 rounded border border-pepper/50 bg-pepper/10 px-4 py-3 text-sm text-pepper">
            Incorrect password.
          </p>
        )}
        {error === "notconfigured" && (
          <p className="mt-4 rounded border border-pepper/50 bg-pepper/10 px-4 py-3 text-sm text-pepper">
            Admin isn&rsquo;t configured. Set <code>ADMIN_PASSWORD</code> in the environment.
          </p>
        )}
        {!configured &&
          (process.env.NODE_ENV === "production" ? (
            <p className="mt-4 rounded border border-pepper/50 bg-pepper/10 px-4 py-3 text-xs text-pepper">
              <code>ADMIN_PASSWORD</code> isn&rsquo;t set on this deployment, so sign-in is blocked.
              Add it to your hosting environment (Production scope) and redeploy.
            </p>
          ) : (
            <p className="mt-4 rounded border border-coal/40 bg-cheese/25 px-4 py-3 text-xs text-tile">
              Dev mode: <code>ADMIN_PASSWORD</code> isn&rsquo;t set — sign-in is open locally. Set it
              before deploying.
            </p>
          ))}

        <form action={login} className="mt-6 space-y-4">
          <input type="hidden" name="next" value={next ?? "/admin"} />
          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-bark">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              autoFocus
              className="w-full rounded border border-seam bg-paper px-4 py-3 text-coal placeholder-husk focus:border-coal focus:outline-none"
              placeholder={configured ? "••••••••" : "(any value in dev)"}
            />
          </div>
          <button
            type="submit"
            className="btn-primary inline-flex w-full cursor-pointer items-center justify-center rounded px-6 py-3.5 text-sm font-bold"
          >
            Sign in
          </button>
        </form>

        <Link href="/" className="mt-6 block text-center text-sm text-husk hover:text-tile">
          ← Back to site
        </Link>
      </div>
    </div>
  );
}
