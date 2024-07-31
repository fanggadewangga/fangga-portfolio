"use client";

import Image from "next/image";
import React from "react";

type Props = {};

function Hero({}: Props) {
  return (
    <section className="w-full min-h-screen py-24 flex justify-center relative overflow-hidden bg-gainsboro-100">
      <div className="flex flex-col w-full relative z-10 mt-28">
        <h3 className="ml-8 lg:ml-36 text-2xl lg:text-3xl font-poppins">
          Hi, I&apos;m
          <br />
          Fa&apos;iq Arya Dewangga
        </h3>
        <div className="relative flex overflow-hidden mt-40 lg:mt-32">
          <div className="animate-marquee whitespace-nowrap">
            <h1 className="text-[120px] lg:text-[146px] font-poppins font-extrabold">
              MOBILE DEVELOPER
            </h1>
          </div>

          <div className="absolute top-0 animate-marquee2 whitespace-nowrap">
            <h1 className="text-[120px] lg:text-[146px] font-poppins font-extrabold mx-24">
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
        className="w-[90%] sm:w-[80%] max-w-[600px] min-w-[420px] h-auto lg:w-[650px] lg:h-auto absolute z-20 bottom-0 left-1/2 -translate-x-1/2 object-contain"
      />
    </section>
  );
}

export default Hero;
