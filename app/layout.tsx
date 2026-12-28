import type { Metadata } from "next";
import { DM_Mono, Instrument_Sans, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { getThemeInitScript } from "@/components/theme/theme-script";
import "../styles/globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dewangga Putra — Mobile & Software Engineer",
  description:
    "Portfolio of Dewangga Putra (fangga): Mobile & Software Engineer crafting reliable Android, Flutter, and full-stack digital products.",
  icons: {
    icon: "/assets/icons/logo-dark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${inter.variable} ${dmMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: getThemeInitScript() }}
        />
      </head>
      <body className="font-sans antialiased bg-[var(--surface-primary)] text-[var(--ink-primary)]">
        <ThemeProvider>
          <main className="min-h-screen bg-[var(--surface-primary)] text-[var(--ink-primary)] overflow-x-clip">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
