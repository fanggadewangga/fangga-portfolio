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
  title: "Fa'iq Arya Dewangga (Fangga) — Mobile Engineer",
  description:
    "Mobile Engineer shipping production Android, Kotlin Multiplatform, Flutter, and iOS apps across Indonesia & Japan — including QLola Mobile (BRI), Kachimen, KokoroSensor, OpeLab, and MuslimPath.",
  icons: {
    icon: "/assets/icons/pixel-f-favicon.svg",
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
          <div className="min-h-screen bg-[var(--surface-primary)] text-[var(--ink-primary)] overflow-x-clip">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
