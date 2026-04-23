import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Anvil — AI Coaching. Sharpened on Iron.",
  description:
    "Anvil is the AI training and nutrition engine for serious athletes. Personalized programs, adaptive plans, deep tracking, wearable intelligence. Standalone, or plugs into OnyxFit.",
  keywords: [
    "AI fitness coach",
    "AI personal trainer",
    "AI nutrition coach",
    "workout tracking",
    "calorie tracking",
    "personalized training plan",
    "adaptive programming",
    "Anvil",
    "OnyxFit",
  ],
  authors: [{ name: "Anvil" }],
  openGraph: {
    title: "Anvil — Your AI Coach. Hammered into Shape.",
    description:
      "AI training, nutrition, and tracking for athletes who train serious. Companion to OnyxFit.",
    type: "website",
    siteName: "Anvil",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anvil — Your AI Coach. Hammered into Shape.",
    description:
      "AI training, nutrition, and tracking for athletes who train serious. Companion to OnyxFit.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('anvil-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-white font-sans text-zinc-950 antialiased dark:bg-zinc-950 dark:text-white">
        {children}
      </body>
    </html>
  );
}
