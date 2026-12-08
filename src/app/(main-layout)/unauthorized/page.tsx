import Link from 'next/link';

export default function UnauthorizedPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="text-4xl font-bold text-rose-400">403 — Unauthorized</h1>
      <p className="mt-3 text-sm text-zinc-400">You do not have permission to access this page.</p>
      <Link href="/" className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white">
        Return Home
      </Link>
    </div>
  );
}
