"use client";

import React, { useEffect } from "react";
import { debounce } from "lodash";
import Image from "next/image";

interface NavbarProps {
  active: string;
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const Navbar: React.FC<NavbarProps> = ({ active, setActive }) => {
  const handleClick = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setActive(sectionId);
  };

  useEffect(() => {
    const updateActiveSection = debounce(() => {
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

      setActive(activeSection);
    }, 100);

    window.addEventListener("scroll", updateActiveSection);
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [setActive]);

  const getNavLinkClass = (sectionId: string) => {
    return active === sectionId ? "nav-link nav-link-active" : "nav-link";
  };

  return (
    <div className="w-full flex items-center justify-center bg-transparent px-36 py-8">
      <div className="navbar">
        <div className="w-fit flex flex-row items-center justify-center gap-x-3">
          <Image
            src="/assets/icons/firebase.png"
            alt="Personal logo"
            width={32}
            height={32}
          />
          <h3 className="text-lg font-bold font-poppins">FANGGA</h3>
        </div>
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <button
            className={getNavLinkClass("home")}
            onClick={() => handleClick("home")}>
            Home
          </button>
          <p>/</p>
          <button
            className={getNavLinkClass("about")}
            onClick={() => handleClick("about")}>
            About
          </button>
          <p>/</p>
          <button
            className={getNavLinkClass("experiences")}
            onClick={() => handleClick("experiences")}>
            Experiences
          </button>
          <p>/</p>
          <button
            className={getNavLinkClass("contact")}
            onClick={() => handleClick("contact")}>
            Contact
          </button>
        </div>
        <div className="w-40 h-[58px] bg-gray-300 rounded-2xl">
        </div>
      </div>
    </div>
  );
};

export default Navbar;
