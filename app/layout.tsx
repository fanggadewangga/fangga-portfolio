import type { Metadata, Viewport } from "next";
import { DM_Mono, Instrument_Sans, Inter, Space_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { getThemeInitScript } from "@/components/theme/theme-script";
import { SEO_ENTITY, getSiteUrl } from "@/lib/seo";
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

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf4" },
    { media: "(prefers-color-scheme: dark)", color: "#151524" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Fa'iq Arya Dewangga (Fangga) — Software & Mobile Engineer",
    template: "%s | Fa'iq Arya Dewangga (Fangga)",
  },
  description: SEO_ENTITY.defaultDescription,
  applicationName: SEO_ENTITY.siteName,
  keywords: [...SEO_ENTITY.keywords],
  authors: [{ name: SEO_ENTITY.legalName, url: getSiteUrl() }],
  creator: SEO_ENTITY.legalName,
  publisher: SEO_ENTITY.legalName,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: "/",
    siteName: SEO_ENTITY.siteName,
    title: SEO_ENTITY.defaultTitle,
    description: SEO_ENTITY.defaultDescription,
    firstName: "Fa'iq Arya",
    lastName: "Dewangga",
    username: SEO_ENTITY.handle,
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_ENTITY.defaultTitle,
    description: SEO_ENTITY.defaultDescription,
    creator: `@${SEO_ENTITY.handle}`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/assets/icons/pixel-f-favicon.svg",
    shortcut: "/assets/icons/pixel-f-favicon.svg",
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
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
