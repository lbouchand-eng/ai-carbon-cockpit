import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/shared/Header";
import { TimeRangeProvider } from "@/hooks/useTimeRange";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Carbon Cockpit",
  description: "Inference carbon cockpit for Green IT and FinOps decisions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${mono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-slate-950 text-slate-100">
        <TooltipProvider>
          <TimeRangeProvider>
            <Header />
            <main className="mx-auto w-full max-w-7xl px-4 py-4">{children}</main>
          </TimeRangeProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
