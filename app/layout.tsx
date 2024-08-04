import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "../styles/globals.css";

const sora = Sora({ subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "Fa'iq Arya Dewangga",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={sora.className}>
        <main className="app bg-gainsboro-100">{children}</main>
      </body>
    </html>
  );
}
