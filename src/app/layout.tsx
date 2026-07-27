import type { Metadata, Viewport } from "next";
import { THEME_STORAGE_KEY } from "@/lib/theme/resolve-theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Python for TypeScript developers",
  description:
    "A runnable, step-by-step Python guide for people who already write TypeScript. Every snippet runs in your browser.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

// Applies the stored theme before first paint, so the page never flashes.
const themeScript = `(()=>{try{const s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});const d=matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.dataset.theme=s==="light"||s==="dark"?s:(d?"dark":"light")}catch{}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
