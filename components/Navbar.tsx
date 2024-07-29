"use client";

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
      const sections = ["home", "about", "experiences", "contact"];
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
      <button className="nav-link" onClick={() => handleClick("home")}>
        Home
      </button>
      <button className="nav-link" onClick={() => handleClick("about")}>
        About
      </button>
      <button className="nav-link" onClick={() => handleClick("experiences")}>
        Experiences
      </button>
      <button className="nav-link" onClick={() => handleClick("contact")}>
        Contact
      </button>
    </div>
  );
};

export default Navbar;
