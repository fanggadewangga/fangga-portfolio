import type { Metadata } from "next";
import { DM_Mono, Instrument_Sans, Inter, Space_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { getThemeInitScript } from "@/components/theme/theme-script";
import "../styles/globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fa'iq Arya Dewangga (Fangga) — Software & Mobile Engineer",
  description:
    "Software & Mobile Engineer building production Android, Kotlin Multiplatform, Flutter, iOS, and web products across Indonesia & Japan.",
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
      className={`${instrumentSans.variable} ${inter.variable} ${spaceMono.variable} ${dmMono.variable}`}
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
