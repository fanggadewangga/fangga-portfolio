"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Cursor, useTypewriter } from "react-simple-typewriter";

type Props = {};

function Hero({}: Props) {
  const [text] = useTypewriter({
    words: ["Android Developer", "Flutter Developer"],
    loop: 0,
    delaySpeed: 1500,
  });

  return (
    <div className="w-full h-screen grid grid-cols-2 items-center shadow-xl px-20">
      <div className="w-full flex flex-col justify-center gap-y-3 ml-24">
        <h2 className="text-yellow-500 text-4xl font-mono font-bold">
          Hi there 👋,
        </h2>
        <h1 className="text-white text-5xl font-mono font-bold">
        I am Fa&apos;iq Arya Dewangga{" "}
        </h1>
        <h2 className="text-yellow-500 text-4xl font-mono font-bold">
          <span>
            {text}
            <Cursor cursorColor="#FFA500" />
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
        <div className="rounded-full bg-secondary border-yellow-500 border-2 overflow-hidden w-[450px] h-[450px] flex items-center justify-center">
          <Image
            src="/assets/images/user-hero.png"
            alt="Fangga Profile Picture"
            height={500}
            width={500}
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default Hero;
