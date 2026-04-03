import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Federal RFP Radar — AI-Scored Government Contract Alerts",
  description:
    "Stop missing government contracts. Set your profile once. Get AI-scored RFP opportunities delivered daily. Built for small government contractors.",
  openGraph: {
    title: "Federal RFP Radar — Never Miss a Government Contract",
    description: "AI-scored federal RFPs delivered daily. For small contractors who can't afford GovWin.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={inter.className}>{children}</body>
      </html>
    </ClerkProvider>
  );
}
