export default function Pricing() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl font-bold mb-4">Simple Pricing</h1>
      <p className="text-zinc-400 mb-12">Self-hosted is free. Hosted agent control coming soon.</p>
      <div className="grid md:grid-cols-2 gap-6 text-left">
        <div className="border border-zinc-800 p-8 rounded-lg">
          <h2 className="text-2xl font-semibold text-brass mb-2">Self-Hosted</h2>
          <p className="text-4xl font-bold mb-4">$0</p>
          <ul className="text-sm text-zinc-400 space-y-2">
            <li>✓ Unlimited Redroid devices</li>
            <li>✓ Full agent / MCP control</li>
            <li>✓ Your proxies, your hardware</li>
            <li>✓ Open source</li>
          </ul>
        </div>
        <div className="border border-brass p-8 rounded-lg">
          <h2 className="text-2xl font-semibold text-brass mb-2">Hosted</h2>
          <p className="text-4xl font-bold mb-4">Soon</p>
          <ul className="text-sm text-zinc-400 space-y-2">
            <li>✓ Managed Redroid cluster</li>
            <li>✓ Agent warm-up & posting</li>
            <li>✓ Health monitoring</li>
            <li>✓ Priority support</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
