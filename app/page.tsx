import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
      <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-zinc-400">Agent Phone Farm · Preview</p>
      <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Try an Android workspace dashboard</h1>
      <p className="mt-6 max-w-2xl text-lg text-zinc-300">Explore device cards and try starting, stopping, or adding a sample workspace. This preview does not connect to real devices or social accounts.</p>
      <Link href="/dashboard" className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-paper px-6 py-2 font-semibold text-ink hover:bg-white">Try the device demo</Link>
      <p className="mt-4 text-sm text-zinc-400">No account, payment, or device provisioning. Changes reset when you reload.</p>
    </main>
  );
}
