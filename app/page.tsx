"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";

export default function Page() {
  const [active, setActive] = useState("home");

  return (
    <>
      <Navbar active={active} setActive={setActive} />
      <div className="flex-grow mt-10">
        <div id="home" className="section">
          <Hero />
        </div>
        <div id="about" className="section">
          <About />
        </div>
        <div id="portfolio" className="section">
          {/* Add Portfolio Component here */}
        </div>
        <div id="contact" className="section">
          {/* Add Contact Component here */}
        </div>
      </div>
    </>
  );
}
