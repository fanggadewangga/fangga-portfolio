"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stacks from "@/components/Stacks";
import Experiences from "@/components/Experiences";
import Contact from "@/components/Contact";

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
      <div className="flex-grow bg-white">
        <div id="home" className="component-section">
          <Hero />
        </div>
        {/* <div id="about" className="component-section">
          <About />
        </div> */}
        {/* <div id="experiences" className="component-section">
          <Experiences />
        </div> */}
        <div id="contact" className="h-fit top-0 px-4 py-8">
          <Contact />
        </div>
      </div>
    </>
  );
}
