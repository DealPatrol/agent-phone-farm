import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-brass/30 bg-black/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-brass">
          Agent Phone Farm
        </Link>
        <div className="flex gap-6 text-sm">
          <Link href="/dashboard" className="hover:text-brass">Dashboard</Link>
          <Link href="/channel-review" className="hover:text-brass">Channel review</Link>
          <Link href="/pricing" className="hover:text-brass">Availability</Link>
          <a href="https://github.com/DealPatrol/agent-phone-farm" className="hover:text-brass" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </nav>
  );
}
