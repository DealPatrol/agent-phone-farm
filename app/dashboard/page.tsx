"use client";

import { useState } from "react";
import DeviceCard from "@/components/DeviceCard";

const initialDevices = [
  { id: "1", name: "Phone-01", os: "Android 14", model: "Pixel 7", status: "running", proxy: "us-east.residential:8080", uptime: "4h 12m", health: 92 },
  { id: "2", name: "Phone-02", os: "Android 15", model: "S24", status: "warming", proxy: "us-west.mobile:9090", uptime: "18m", health: 78 },
  { id: "3", name: "Phone-03", os: "Android 13", model: "Redmi Note", status: "stopped", proxy: "none", uptime: "-", health: 100 },
  { id: "4", name: "Phone-04", os: "Android 14", model: "OnePlus 12", status: "running", proxy: "eu-central.residential:8080", uptime: "1d 3h", health: 88 },
];

export default function Dashboard() {
  const [devices, setDevices] = useState(initialDevices);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");

  const start = (id: string) => {
    setDevices(d => d.map(x => x.id === id ? { ...x, status: "running", uptime: "0m" } : x));
  };
  const stop = (id: string) => {
    setDevices(d => d.map(x => x.id === id ? { ...x, status: "stopped" } : x));
  };
  const create = () => {
    if (!newName) return;
    setDevices(d => [...d, {
      id: String(Date.now()),
      name: newName,
      os: "Android 14",
      model: "Custom",
      status: "stopped",
      proxy: "none",
      uptime: "-",
      health: 100,
    }]);
    setNewName("");
    setShowCreate(false);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Device Farm</h1>
          <p className="text-sm text-zinc-400">Agent-ready mock farm — connect Redroid/Hydra or GeeLark for live devices</p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="bg-brass text-black px-4 py-2 rounded font-medium hover:bg-brass/90"
        >
          + New Device
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {devices.map(d => (
          <DeviceCard key={d.id} device={d} onStart={start} onStop={stop} />
        ))}
      </div>

      {showCreate && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-lg w-full max-w-sm">
            <h2 className="font-semibold mb-4">Create Device</h2>
            <input
              value={newName}
              onChange={e => setNewName(e.target.value)}
              placeholder="Phone name"
              className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 mb-4 text-sm"
            />
            <div className="flex gap-2">
              <button onClick={create} className="flex-1 bg-brass text-black py-2 rounded text-sm font-medium">Create</button>
              <button onClick={() => setShowCreate(false)} className="flex-1 border border-zinc-700 py-2 rounded text-sm">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
