"use client";

import Image from "next/image";
import React from "react";
import Navbar from "@/components/Navbar";
import MobileNav from "@/components/MobileNav";

interface HeroProps {
  active: string;
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const Hero: React.FC<HeroProps> = ({ active, setActive }) => {
  return (
    <section className="w-full min-h-screen py-24 flex justify-center relative overflow-hidden hero-bg">
      <Navbar active={active} setActive={setActive} />
      <MobileNav active={active} setActive={setActive} />
      <div className="flex flex-col w-full relative z-10 mt-28 ">
        <h3 className="ml-8 xl:ml-36 text-2xl lg:text-3xl text-white">
          <span className="text-base md:text-2xl">Hi, I&apos;m</span>
          <br />
          <span className="text-xl font-bold md:text-2xl">
            Fa&apos;iq Arya Dewangga
          </span>
        </h3>
        <p className="ml-8 w-3/4 text-white text-base text-left flex mt-4 xl:hidden">
          Expert in web and mobile development, specializing in creating
          responsive, user-friendly applications with a focus on performance and
          scalability.
        </p>
        <div className="relative flex overflow-hidden mt-28 lg:mt-50">
          <div className="animate-marquee whitespace-nowrap">
            <h1 className="text-[120px] lg:text-[146px] font-semibold mx-24 text-white">
              MOBILE DEVELOPER
            </h1>
          </div>
          <div className="absolute top-0 animate-marquee2 whitespace-nowrap">
            <h1 className="text-[120px] lg:text-[146px] font-semibold mx-24 text-white">
              MOBILE DEVELOPER
            </h1>
          </div>
        </div>
      </div>
      <p className="hidden xl:block ml-8 md:w-1/4 lg:w-1/3 xl:w-1/4 2xl:w-1/5 z-100 absolute right-20 bottom-12 text-white text-xl text-right mt-4">
        Expert in web and mobile development, specializing in creating
        responsive, user-friendly applications with a focus on performance and
        scalability.
      </p>
      <Image
        src="/assets/images/user-transparent.png"
        alt="My Picture"
        width={850}
        height={250}
        className="w-[90%] max-h-[550px] md:max-h-[620px] 2xl:max-h-max  md:w-[90%] md:max-w-[600px] md:min-w-[420px] h-auto lg:w-[850px] lg:h-auto absolute z-20 bottom-0 left-1/2 -translate-x-1/2 object-contain"
      />
      <Image
        src="/assets/icons/isolation-ornament.svg"
        alt="Isolation ornament"
        width={240}
        height={120}
        className="w-auto h-auto absolute bottom-32 left-0"
      />
      <Image
        src="/assets/icons/circle-white.svg"
        alt="Isolation ornament"
        width={32}
        height={32}
        className="absolute bottom-20 left-0 translate-x-[450px]"
      />
      <Image
        src="/assets/icons/curly-right.svg"
        alt="Isolation ornament"
        width={120}
        height={24}
        className="w-auto h-auto absolute top-0 right-0 translate-y-48"
      />
      <Image
        src="/assets/icons/circle-white.svg"
        alt="Isolation ornament"
        width={32}
        height={32}
        className="absolute top-[45%] right-[15%] md:top-0 md:left-1/2 md:translate-x-72 md:translate-y-72"
      />
    </section>
  );
};

export default Hero;
