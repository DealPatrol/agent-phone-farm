"use client";

export default function DeviceCard({
  device,
  onStart,
  onStop,
}: {
  device: { id: string; name: string; os: string; model: string; status: string; uptime: string; health: number };
  onStart: (id: string) => void;
  onStop: (id: string) => void;
}) {
  const statusColor =
    device.status === "running" ? "text-green-400" : "text-zinc-500";

  return (
    <div className="border border-zinc-800 rounded-lg p-4 bg-zinc-950 hover:border-brass/50 transition">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-semibold">{device.name}</h3>
          <p className="text-xs text-zinc-400">{device.os} · {device.model}</p>
        </div>
        <span className={`text-xs font-medium ${statusColor}`}>{device.status}</span>
      </div>
      <div className="text-xs text-zinc-500 space-y-1 mb-3">
        <div>Uptime: {device.uptime}</div>
        <div>Health: {device.health}/100</div>
      </div>
      <div className="flex gap-2">
        {device.status !== "running" ? (
          <button onClick={() => onStart(device.id)} className="flex-1 text-xs bg-green-900/40 hover:bg-green-800/60 py-1 rounded">Simulate start</button>
        ) : (
          <button onClick={() => onStop(device.id)} className="flex-1 text-xs bg-red-900/40 hover:bg-red-800/60 py-1 rounded">Simulate stop</button>
        )}
      </div>
    </div>
  );
}