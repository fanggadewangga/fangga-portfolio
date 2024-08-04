"use client";

import React, { useEffect } from "react";
import { debounce } from "lodash";
import Image from "next/image";
import Link from "next/link";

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
      className="w-screen fixed top-0 left-0 right-0 z-50 px-4 2xl:px-36 transition-top duration-300 hidden md:flex">
      <div
        className={`w-full bg-primary bg-opacity-[0.5] px-8 backdrop-blur-lg flex items-center justify-between border-[1px] border-white lg:justify-between xl:px-12 mt-8 lg:gap-x-4 py-4 lg:py-5 rounded-2xl`}>
        <div className="w-full flex items-center justify-center md:justify-between">
          <Link href="/">
            <div className="w-fit hidden md:flex flex-row items-center justify-center gap-x-4">
              <div className="w-10 x:w-20 h-auto flex items-center">
                <Image
                  src="/assets/icons/logo-dark.svg"
                  alt="Personal logo"
                  width={72}
                  height={72}
                />
              </div>
              <h3 className="text-2xl font-bold font-poppins text-white hidden lg:flex">
                FANGGA
              </h3>
            </div>
          </Link>
          <div className="flex flex-row gap-x-1 xl:gap-x-6 2xl:gap-x-7 items-center justify-center">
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
          <div className="hidden md:flex gap-x-2 xl:gap-x-10 items-center justify-center">
            <a
              href="https://www.github.com/fanggadewangga"
              target="_blank"
              rel="noopener noreferrer">
              <Image
                src="/assets/icons/github-light.svg"
                alt="Github icon"
                width={40}
                height={40}
                className="w-8 h-8 xl:w-10 xl:h-10"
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
                className="w-8 h-8 xl:w-10 xl:h-10"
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
                className="w-8 h-8 xl:w-10 xl:h-10"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
