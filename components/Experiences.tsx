import { experiences } from "@/data/Experiences";
import React from "react";
import ExperienceItem from "./ExperienceItem";

type Props = {};

function Experiences({}: Props) {
  return (
    <section className="w-full h-screen mt-24">
      <div className="w-full flex flex-col gap-y-10 items-center justify-center">
        <div className="w-full flex flex-col items-center justify-center">
          <h1 className="section-title text-start">Experiences</h1>
          <p className="section-description text-start">
            Dive into my professional journey, where I&apos;ve contributed to
            the development of innovative projects and honed my skills in mobile
            and web development. From internships to real-world applications,
            discover the experiences that have shaped my career and fueled my
            passion for technology.
          </p>
        </div>
        <div className="w-full flex flex-col mt-24 px-52 items-center justify-center gap-y-8">
          {experiences.map((exp, index) => (
            <ExperienceItem key={index} {...exp} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experiences;
