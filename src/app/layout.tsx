import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VibeDoctor - We Fix Your Vibe Coded AI Slop",
  description: "Professional developers fixing AI-generated code disasters. We turn your vibe-coded junk into production-ready software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
