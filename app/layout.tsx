import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Theodore Neumann | Chief Executive Officer & Industrial Strategist",
  description: "Executive portfolio of Theodore Neumann — CEO of Tremor Vibration Services, LLC, Business Strategist, and Rotating Equipment & Vibration Monitoring Subject Matter Expert.",
  keywords: [
    "Theodore Neumann",
    "Tremor Vibration Services",
    "Chief Executive Officer",
    "Condition Monitoring",
    "Vibration Diagnostics",
    "Bently Nevada",
    "Rotating Equipment",
    "Field Services",
    "Industrial Reliability"
  ],
  authors: [{ name: "Theodore Neumann" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#070b12] text-slate-100 antialiased selection:bg-emerald-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
