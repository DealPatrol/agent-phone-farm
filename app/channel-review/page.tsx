"use client";

import { useState, type FormEvent } from "react";
import { reviewChannel } from "@/lib/channel-review";

const checks = [
  ["brand", "The channel is linked to a YouTube Brand Account."],
  ["owner", "The current owner has provided written consent."],
  ["rights", "Rights to videos, music, and branding are documented."],
] as const;

export default function ChannelReviewPage() {
  const [result, setResult] = useState<ReturnType<typeof reviewChannel> | null>(null);
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setResult(reviewChannel({
      channelUrl: String(data.get("channelUrl") || ""),
      brandAccount: data.has("brand"),
      ownerConsent: data.has("owner"),
      rightsDocumented: data.has("rights"),
    }));
  }
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-zinc-400">Review preview</p>
      <h1 className="text-4xl font-bold">Review a YouTube Brand Account</h1>
      <p className="mt-4 text-zinc-300">Check what you still need before discussing a channel acquisition. Results are self-reported and stay on this page. This does not create a listing, approve a sale, or grant access.</p>
      <form method="post" onSubmit={onSubmit} onChange={() => setResult(null)} className="mt-8 space-y-5 rounded-lg border border-zinc-700 p-5">
        <div>
          <label htmlFor="channelUrl" className="block font-semibold">Public channel URL</label>
          <input id="channelUrl" name="channelUrl" type="url" maxLength={256} placeholder="https://www.youtube.com/@example" className="mt-2 w-full rounded border border-zinc-600 bg-zinc-900 p-3 text-base" required aria-describedby="public-only" />
          <p id="public-only" className="mt-2 text-sm text-zinc-400">Only paste a public link. Never share a password, 2FA code, or recovery information.</p>
        </div>
        <fieldset className="space-y-3">
          <legend className="mb-2 font-semibold">Before review</legend>
          {checks.map(([key, label]) => <label key={key} className="flex gap-3"><input type="checkbox" name={key} className="mt-1 h-4 w-4 shrink-0" /> <span>{label}</span></label>)}
        </fieldset>
        <button className="min-h-11 rounded bg-paper px-5 py-2 font-semibold text-ink" type="submit">Check readiness</button>
      </form>
      {result && <section aria-live="polite" className="mt-6 rounded border border-zinc-600 p-5">
        <h2 className="text-xl font-semibold">{result.status === "incomplete" ? "More information needed" : "Manual review required"}</h2>
        {result.status === "incomplete" ? <ul className="mt-2 list-disc space-y-1 pl-5">{result.missing.map(item => <li key={item}>{item}</li>)}</ul> : <p className="mt-2 text-zinc-300">The checklist is complete. A reviewer still needs to verify the owner, content rights, and whether the specific transaction is allowed. Checkout is not available.</p>}
      </section>}
      <p className="mt-6 text-sm text-zinc-400">YouTube documents an official ownership-change process for Brand Accounts. That is not blanket permission to buy or rent an account. <a className="text-paper underline" href="https://support.google.com/youtube/answer/4628007?hl=en">Read YouTube’s ownership guidance</a>.</p>
    </main>
  );
}
