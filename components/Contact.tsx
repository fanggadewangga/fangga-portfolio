import { contacts } from "@/data/Contacts";
import React from "react";
import ContactItem from "./ContactItem";
import Image from "next/image";

export default function Contact() {
  return (
    <footer className="w-full bg-darkslateblue">
      <div className="relative w-full h-full flex flex-col bg-white rounded-t-[40px] md:rounded-t-[48px] items-center gap-y-8 justify-center py-48">
        <h3 className="text-4xl font-bold text-center">
          Interested in collaborating with me?
        </h3>
        <p className="text-2xl text-center">
          I&apos;m always open to discussing creative projects, new ideas, or
          potential partnerships.
        </p>
        <div className="w-full flex flex-row gap-x-6 items-center justify-center mt-10">
          <a
            href="https://www.github.com/fanggadewangga"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-black rounded-full p-2">
            <Image
              src="/assets/icons/github-black.svg"
              alt="Github icon"
              width={40}
              height={40}
            />
          </a>
          <a
            href="https://www.linkedin.com/in/faiqaryadewangga"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-black rounded-full p-2">
            <Image
              src="/assets/icons/linkedin-black.svg"
              alt="Linkedin icon"
              width={40}
              height={40}
            />
          </a>
          <a
            href="mailto:faiqarya.dev@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-black rounded-full p-2">
            <Image
              src="/assets/icons/email-black.svg"
              alt="Email icon"
              width={40}
              height={40}
            />
          </a>
          <a
            href="https://www.instagram.com/fanggadewangga"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-black rounded-full p-2">
            <Image
              src="/assets/icons/instagram-black.svg"
              alt="Instagram icon"
              width={45}
              height={45}
            />
          </a>
        </div>
        <p className="absolute bottom-10 text-lg text-center">
          Handcrafted by me © faiqaryadewangga 2024
        </p>
      </div>
    </footer>
  );
}
