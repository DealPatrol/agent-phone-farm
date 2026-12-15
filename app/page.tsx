import Link from "next/link";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4 tracking-tight">
          Agent-Automated<br />Cloud Phone Farm
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-8">
          Open-source. Self-hosted. Agent-controlled. Isolated Android devices with sticky proxies and humanized automation.
        </p>
        <Link
          href="/dashboard"
          className="inline-block bg-brass text-black font-semibold px-8 py-3 rounded-lg hover:bg-brass/90"
        >
          Open Dashboard
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-20">
        <div className="border border-zinc-800 p-6 rounded-lg">
          <h3 className="font-semibold mb-2 text-brass">Isolated Devices</h3>
          <p className="text-sm text-zinc-400">One phone, one identity, one sticky proxy. No shared fingerprints.</p>
        </div>
        <div className="border border-zinc-800 p-6 rounded-lg">
          <h3 className="font-semibold mb-2 text-brass">Agent Control</h3>
          <p className="text-sm text-zinc-400">MCP-ready. Let Grok or any agent drive warm-up and posting.</p>
        </div>
        <div className="border border-zinc-800 p-6 rounded-lg">
          <h3 className="font-semibold mb-2 text-brass">Free & Open</h3>
          <p className="text-sm text-zinc-400">Redroid + Hydra backend. Unlimited devices on your own hardware.</p>
        </div>
      </div>
    </main>
  );
}
