"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stacks from "@/components/Stacks";
import Experiences from "@/components/Experiences";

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
        <div id="experiences" className="component-section">
          <Experiences />
        </div>
        <div id="technologies" className="component-section">
          <Stacks />
        </div>
      </div>
    </>
  );
}
