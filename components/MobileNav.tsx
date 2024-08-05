"use client";

import { debounce } from "lodash";
import Image from "next/image";
import React, { useEffect, useState } from "react";

interface NavbarProps {
  active: string;
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const MobileNav: React.FC<NavbarProps> = ({ setActive }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleClick = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setActive(sectionId);
    setIsMenuOpen(false);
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
      setIsMenuOpen(false);
      updateActiveSection();
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setActive]);

  return (
    <div
      className={`w-screen ${
        isMenuOpen ? "p-0" : "p-5"
      } absolute top-0 left-0 right-0 z-50 transition-top duration-300`}>
      {!isMenuOpen && (
        <div className="flex px-4 md:hidden w-full bg-white bg-opacity-[0.18] backdrop-blur-lg items-center justify-between border-[1px] border-white rounded-lg py-4">
          <div className="w-fit flex flex-row items-center justify-center gap-x-4">
            <div className="w-fit flex items-center">
              <Image
                src="/assets/icons/logo-dark.svg"
                alt="Personal logo"
                width={72}
                height={72}
                className="w-8 h-6"
              />
            </div>
            <h3 className="text-xl font-bold font-poppins text-white">
              FANGGA
            </h3>
          </div>
          <button onClick={toggleMenu}>
            <Image
              src="/assets/icons/mobile-menu.svg"
              alt="Menu icon"
              width={40}
              height={40}
            />
          </button>
        </div>
      )}
      <div
        className={`w-[75%] px-5 fixed top-0 pb-10 right-0 h-fit bg-white bg-opacity-[0.18] backdrop-blur-2xl p-4 items-start rounded-b-2xl border-[1px] border-white transition-transform duration-300 ${
          isMenuOpen ? "transform translate-x-0" : "transform translate-x-full"
        }`}>
        <div className="absolute top-4 right-4">
          <button onClick={toggleMenu}>
            <Image
              src="/assets/icons/close.svg"
              alt="Close icon"
              width={24}
              height={24}
            />
          </button>
        </div>
        <div className="flex flex-col gap-y-4">
          <button
            onClick={() => handleClick("home")}
            className="text-start text-white font-poppins font-bold text-lg">
            Home
          </button>
          <button
            onClick={() => handleClick("about")}
            className="text-start text-white font-poppins font-bold text-lg">
            About
          </button>
          <button
            onClick={() => handleClick("experiences")}
            className="text-start text-white font-poppins font-bold text-lg">
            Experience
          </button>
          <button
            onClick={() => handleClick("contact")}
            className="text-start text-white font-poppins font-bold text-lg">
            Contact
          </button>
        </div>
        <div className="flex gap-x-4 items-center w-full mt-8">
          <a
            href="https://www.github.com/fanggadewangga"
            target="_blank"
            rel="noopener noreferrer">
            <Image
              src="/assets/icons/github-light.svg"
              alt="Github icon"
              width={40}
              height={40}
              className="w-8 h-8"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/faiqaryadewangga"
            target="_blank"
            rel="noopener noreferrer">
            <Image
              src="/assets/icons/linkedin-light.svg"
              alt="Linkedin icon"
              width={40}
              height={40}
              className="w-8 h-8"
            />
          </a>
          <a
            href="mailto:faiqarya.dev@gmail.com"
            target="_blank"
            rel="noopener noreferrer">
            <Image
              src="/assets/icons/email-light.svg"
              alt="Email icon"
              width={40}
              height={40}
              className="w-8 h-8"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default MobileNav;
