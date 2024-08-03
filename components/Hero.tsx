"use client";

import Image from "next/image";
import React from "react";

type Props = {};

function Hero({}: Props) {
  return (
    <section className="w-full min-h-screen py-24 flex justify-center relative overflow-hidden hero-bg">
      <div className="flex flex-col w-full relative z-10 mt-28 ">
        <h3 className="ml-8 lg:ml-36 text-2xl lg:text-3xl font-poppins text-white">
          Hi, I&apos;m
          <br />
          Fa&apos;iq Arya Dewangga
        </h3>
        <div className="relative flex overflow-hidden mt-40 lg:mt-50">
          <div className="animate-marquee whitespace-nowrap">
            <h1 className="text-[120px] lg:text-[146px] font-semibold font-poppins mx-24 text-white">
              MOBILE DEVELOPER
            </h1>
          </div>

          <div className="absolute top-0 animate-marquee2 whitespace-nowrap">
            <h1 className="text-[120px] lg:text-[146px] font-semibold font-poppins mx-24 text-white">
              MOBILE DEVELOPER
            </h1>
          </div>
        </div>
      </div>
      <div className="w-[420px] absolute bottom-12 right-12">
        <p className="font-poppins text-white text-xl text-right">
          Expert in web and mobile development, specializing in creating
          responsive, user-friendly applications with a focus on performance and
          scalability.
        </p>
      </div>
      <Image
        src="/assets/images/user-transparent.png"
        alt="My Picture"
        width={850}
        height={250}
        className="w-[90%] sm:w-[80%] max-w-[600px] min-w-[420px] h-auto lg:w-[850px] lg:h-auto absolute z-20 bottom-0 left-1/2 -translate-x-1/2 object-contain"
      />
      <Image
        src="/assets/icons/isolation-ornament.svg"
        alt="Isolation ornament"
        width={240}
        height={120}
        className="absolute bottom-32 left-0"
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
        className="absolute top-0 right-0 translate-y-48"
      />
      <Image
        src="/assets/icons/circle-gradient.svg"
        alt="Isolation ornament"
        width={32}
        height={32}
        className="absolute top-0 right-0 left-1/2 translate-x-72 translate-y-72"
      />
    </section>
  );
}

export default Hero;
