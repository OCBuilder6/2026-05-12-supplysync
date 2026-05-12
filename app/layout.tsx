import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SupplySync — Supply Chain Disruption Intelligence",
  description:
    "AI-powered early warning system for supply chain disruptions. Identify at-risk suppliers, score disruption probability, and surface alternative sourcing options — before your production line stops.",
  openGraph: {
    title: "SupplySync — Supply Chain Disruption Intelligence",
    description: "AI-powered supply chain risk monitoring and alternative sourcing for modern procurement teams.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
