"use client";

import Image from "next/image";
import React from "react";
import { useTypewriter } from "react-simple-typewriter";

type Props = {};

function Hero({}: Props) {
  const [text] = useTypewriter({
    words: ["an Android Developer", "a Flutter Developer"],
    loop: 0,
    delaySpeed: 1500,
  });

  return (
    <section className="w-full h-screen py-24 flex justify-center relative overflow-hidden bg-gainsboro-100">
      <div className="flex flex-col w-full relative z-10 mt-28">
        <h3 className="ml-36 text-3xl font-poppins">
          Hi, I&apos;m
          <br />
          Fa&apos;iq Arya Dewangga
        </h3>
        <div className="relative flex overflow-hidden">
          <div className="pt-20 pb-12 animate-marquee whitespace-nowrap">
            <h1 className="text-[146px] font-poppins font-extrabold">
              MOBILE DEVELOPER
            </h1>
          </div>

          <div className="absolute top-0 py-20 animate-marquee2 whitespace-nowrap">
            <h1 className="text-[146px] font-poppins font-extrabold mx-24">
              MOBILE DEVELOPER
            </h1>
          </div>
        </div>
      </div>
      <Image
        src="/assets/images/user-transparent.png"
        alt="My Picture"
        width={650}
        height={650}
        className="absolute z-20 top-[57%] left-1/2 -translate-x-1/2 -translate-y-1/2"
      />
    </section>
  );
}

export default Hero;
