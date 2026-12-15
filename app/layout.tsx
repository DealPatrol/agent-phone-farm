import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Agent Phone Farm",
  description: "Open-source agent-automated cloud phone farm",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-paper min-h-screen">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
