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
    let lastScrollTop = 0;
    const navbar = document.getElementById("navbar");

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

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      if (scrollTop > lastScrollTop) {
        navbar!.style.top = "-240px";
      } else {
        navbar!.style.top = "0";
      }
      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
      updateActiveSection();
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setActive]);

  const getNavLinkClass = (sectionId: string) => {
    return active === sectionId ? "nav-link nav-link-active" : "nav-link";
  };

  return (
    <div
      id="navbar"
      className="w-screen fixed top-0 left-0 right-0 z-50 px-4 lg:px-36 transition-top duration-300">
      <div className="w-full bg-white bg-opacity-[0.18] backdrop-blur-lg flex items-center justify-center border-[1px] border-white lg:justify-between px-2 lg:px-12 mt-8 lg:gap-x-4 py-4 lg:py-5 rounded-2xl">
        <div className="w-full flex items-center justify-center md:justify-between">
          <div className="w-fit hidden md:flex flex-row items-center justify-center gap-x-3 ">
            <Image
              src="/assets/icons/firebase.png"
              alt="Personal logo"
              width={32}
              height={32}
            />
            <h3 className="text-lg font-bold font-poppins text-white hidden xl:flex">
              FANGGA
            </h3>
          </div>
          <div className="flex flex-row md:gap-x-7 items-center justify-center">
            <button
              className={getNavLinkClass("home")}
              onClick={() => handleClick("home")}>
              Home
            </button>
            <p className="text-white">/</p>
            <button
              className={getNavLinkClass("about")}
              onClick={() => handleClick("about")}>
              About
            </button>
            <p className="text-white">/</p>
            <button
              className={getNavLinkClass("experiences")}
              onClick={() => handleClick("experiences")}>
              Experiences
            </button>
            <p className="text-white">/</p>
            <button
              className={getNavLinkClass("contact")}
              onClick={() => handleClick("contact")}>
              Contact
            </button>
          </div>
          <div className="w-40 h-[58px] hidden md:flex bg-gray-300 rounded-2xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
