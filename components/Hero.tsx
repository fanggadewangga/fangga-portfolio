"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Cursor, useTypewriter } from "react-simple-typewriter";

type Props = {};

function Hero({}: Props) {
  const [text] = useTypewriter({
    words: ["an Android Developer", "a Flutter Developer"],
    loop: 0,
    delaySpeed: 1500,
  });

  return (
    <div className="hero-container">
      <div className="hero-intro">
        <h2 className="text-gray-400 font-poppins text-4xl font-bold">Hi there 👋,</h2>
        <h1 className="text-white text-5xl font-mono font-bold">
          I&apos;m Fa&apos;iq Arya Dewangga{" "}
        </h1>
        <h2 className="text-white font-poppins text-4xl font-bold">
          <span>
            {text}
            <Cursor cursorColor="#0298E5" />
          </span>
        </h2>
        <div className="socmed-container">
          <a
            href="https://www.instagram.com/fanggadewangga"
            target="_blank"
            rel="noopener noreferrer"
            className="socmed-icon">
            <Image
              src="/assets/icons/instagram.png"
              alt="Instagram icon"
              width={45}
              height={45}
            />
          </a>
          <a
            href="https://www.github.com/fanggadewangga"
            target="_blank"
            rel="noopener noreferrer"
            className="socmed-icon">
            <Image
              src="/assets/icons/github.png"
              alt="Github icon"
              width={40}
              height={40}
            />
          </a>
          <a
            href="https://www.linkedin.com/in/faiqaryadewangga"
            target="_blank"
            rel="noopener noreferrer"
            className="socmed-icon">
            <Image
              src="/assets/icons/linkedin.png"
              alt="Linkedin icon"
              width={40}
              height={40}
            />
          </a>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div className="rounded-full overflow-hidden w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] md:w-[500px] md:h-[500px] lg:w-[400px] lg:h-[400px] xl:w-[550px] xl:h-[550px] flex items-center justify-center">
          <Image
            src="/assets/images/user-hero.jpg"
            alt="Fangga Profile Picture"
            height={700}
            width={700}
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default Hero;
