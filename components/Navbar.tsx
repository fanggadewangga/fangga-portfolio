"use client";

import Link from "next/link";
import React from "react";

interface NavbarProps {
  active: string;
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const Navbar = (props: NavbarProps) => {
  const handleClick = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    props.setActive(sectionId);
  };

  return (
    <div className="navbar">
      <button
        className={`nav-link ${props.active === "home" ? "nav-link-active" : ""}`}
        onClick={() => handleClick("home")}
      >
        Home
      </button>
      <button
        className={`nav-link ${props.active === "about" ? "nav-link-active" : ""}`}
        onClick={() => handleClick("about")}
      >
        About
      </button>
      <button
        className={`nav-link ${props.active === "portfolio" ? "nav-link-active" : ""}`}
        onClick={() => handleClick("portfolio")}
      >
        Portfolio
      </button>
      <button
        className={`nav-link ${props.active === "contact" ? "nav-link-active" : ""}`}
        onClick={() => handleClick("contact")}
      >
        Contact
      </button>
    </div>
  );
};

export default Navbar;
