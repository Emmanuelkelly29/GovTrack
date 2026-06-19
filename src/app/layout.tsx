import type { Metadata } from "next";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: {
    default: "GovTrack Nigeria — Ogun State Project Monitoring",
    template: "%s | GovTrack Nigeria",
  },
  description:
    "Government Project Monitoring, Transparency, Accountability & Performance Management System for Ogun State. Track all state projects in real-time.",
  keywords: [
    "Ogun State",
    "government projects",
    "project monitoring",
    "accountability",
    "transparency",
    "Nigeria",
    "OSPMAS",
    "GovTrack",
  ],
  authors: [{ name: "GovTrack Nigeria" }],
  creator: "GovTrack Nigeria",
  metadataBase: new URL("https://govtrack.ogunstate.gov.ng"),
  openGraph: {
    title: "GovTrack Nigeria",
    description: "Real-time Government Project Monitoring for Ogun State",
    siteName: "GovTrack Nigeria",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen bg-[#050D1B] text-[#EDF2FF]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
