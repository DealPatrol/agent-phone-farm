import Link from "next/link";

export default function Pricing() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-zinc-400">Preview only</p>
      <h1 className="mb-4 text-4xl font-bold">Availability</h1>
      <p className="mb-8 text-zinc-300">The dashboard is a free simulation. Live Android workspaces, rentals, purchases, and checkout are not available.</p>
      <Link href="/dashboard" className="inline-flex min-h-11 items-center rounded-lg border border-zinc-500 px-5 py-2 font-semibold hover:bg-zinc-900">Try the simulated dashboard</Link>
    </main>
  );
}
