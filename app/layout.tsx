import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "../styles/globals.css";

const sora = Sora({ subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "Dewangga's Portfolio",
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
    <html lang="en">
      <body className={sora.className}>
        <main className="app bg-gainsboro-100 overflow-x-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}
