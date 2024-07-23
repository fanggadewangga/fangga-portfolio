import { technologies } from "@/data/Technologies";
import React from "react";
import StackItem from "./StackItem";

type Props = {};

function Stacks({}: Props) {
  return (
    <section className="w-full h-screen py-20 px-32">
      <div className="flex flex-col">
        <div className="w-full flex flex-col items-center justify-center">
          <h1 className="section-title">Technologies and Tools</h1>
          <p className="text-lg text-white font-mono text-center mx-40 mt-8">
            Explore the cutting-edge technologies and essential tools that fuel
            my creativity and drive my development process. From powerful
            frameworks to innovative solutions, discover the tech stack that
            powers my projects and keeps me at the forefront of mobile and web
            development.
          </p>
        </div>
        <div className="mt-12 mx-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {technologies.map((tech) => (
            <StackItem key={tech.name} {...tech} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stacks;
