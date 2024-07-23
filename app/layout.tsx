import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "../styles/globals.css";
import Navbar from "@/components/Navbar";
import { useState } from "react";
import Hero from "../components/Hero";
import About from "../components/About";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "700"] });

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
      <body className={poppins.className}>
        <main className="app bg-primary">{children}</main>
      </body>
    </html>
  );
}
