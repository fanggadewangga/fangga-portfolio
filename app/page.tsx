"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experiences from "@/components/Experiences";
import Contact from "@/components/Contact";
import Project from "@/components/Project";
import PageIndicator from "@/components/PageIndicator";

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
      <PageIndicator active={active} setActive={setActive} />
      <div className="flex-grow hero-bg">
        <div id="home">
          <Hero active={active} setActive={setActive} />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="experiences">
          <Experiences />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </div>
    </>
  );
}
