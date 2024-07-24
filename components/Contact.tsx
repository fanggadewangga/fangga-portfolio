import { contacts } from "@/data/Contacts";
import React from "react";
import ContactItem from "./ContactItem";
import Image from "next/image";

export default function Contact() {
  return (
    <section>
      <div className="w-full flex flex-col gap-y-10 items-center justify-center pt-20">
        <div className="w-full flex flex-col items-center justify-center">
          <h1 className="section-title">Ready to Collaborate?</h1>
          <p className="section-description">
            Let&apos;s connect and discuss how I can turn your vision into
            reality. I&apos;m eager to hear about your projects and explore how
            my skills can contribute to your success.
          </p>
        </div>
        <div className="w-full flex items-center justify-center gap-x-8 mt-8">
          {contacts.map((item, index) => (
            <ContactItem
              key={index}
              contact={item.contact}
              type={item.type}
              icon={item.icon}
              description={item.description}
            />
          ))}
        </div>
        <p className="text-lg text-white font-medium">or you also can find me via:</p>
        <div className="w-full flex flex-row gap-x-6 items-center justify-center">
          <a
            href="https://www.instagram.com/fanggadewangga"
            target="_blank"
            rel="noopener noreferrer">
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
            rel="noopener noreferrer">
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
            rel="noopener noreferrer">
            <Image
              src="/assets/icons/linkedin.png"
              alt="Linkedin icon"
              width={40}
              height={40}
            />
          </a>
        </div>
      </div>
    </section>
  );
}
