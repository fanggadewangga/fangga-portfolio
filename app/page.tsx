"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";

export default function Page() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const homeElement = document.getElementById("home");
    if (homeElement) {
      homeElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <>
      <Navbar active={active} setActive={setActive} />
      <div className="flex-grow">
        <div id="home" className="component-section">
          <Hero />
        </div>
        <div id="about" className="component-section">
          <About />
        </div>
        <div id="portfolio" className="component-section">
          {/* Add Portfolio Component here */}
        </div>
        <div id="contact" className="component-section">
          {/* Add Contact Component here */}
        </div>
      </div>
    </>
  );
}
