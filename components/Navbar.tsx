"use client";

import Link from "next/link";
import React, { useEffect } from "react";

interface NavbarProps {
  active: string;
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const Navbar = (props: NavbarProps) => {
  const handleClick = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    props.setActive(sectionId);
  };

  useEffect(() => {
    const updateActiveSection = () => {
      const sections = [
        "home",
        "about",
        "experiences",
        "technologies",
        "projects",
      ];
      let activeSection = "home";

      sections.forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
          const { top } = section.getBoundingClientRect();
          if (
            top <= window.innerHeight / 2 &&
            top + section.offsetHeight > window.innerHeight / 2
          ) {
            activeSection = sectionId;
          }
        }
      });

      props.setActive(activeSection);
    };

    window.addEventListener("scroll", updateActiveSection);
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [props]);

  return (
    <div className="navbar">
      <button
        className={`nav-link ${
          props.active === "home" ? "nav-link-active" : ""
        }`}
        onClick={() => handleClick("home")}>
        Home
      </button>
      <button
        className={`nav-link ${
          props.active === "about" ? "nav-link-active" : ""
        }`}
        onClick={() => handleClick("about")}>
        About
      </button>
      <button
        className={`nav-link ${
          props.active === "experiences" ? "nav-link-active" : ""
        }`}
        onClick={() => handleClick("experiences")}>
        Experiences
      </button>
      <button
        className={`nav-link ${
          props.active === "technologies" ? "nav-link-active" : ""
        }`}
        onClick={() => handleClick("technologies")}>
        Technologies
      </button>
      <button
        className={`nav-link ${
          props.active === "projects" ? "nav-link-active" : ""
        }`}
        onClick={() => handleClick("projects")}>
        Projects
      </button>
    </div>
  );
};

export default Navbar;
