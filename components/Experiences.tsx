import { experiences } from "@/data/Experiences";
import React from "react";
import ExperienceItem from "./ExperienceItem";

type Props = {};

function Experiences({}: Props) {
  return (
    <section className="w-full h-fit mb-56">
      <div className="w-full flex flex-col gap-y-10 items-center justify-center py-20">
        <div className="w-full flex flex-col items-center justify-center">
          <h1 className="section-title text-start">Work Experiences</h1>
          <p className="section-description text-start">
            Explore the diverse of my professional journey.
          </p>
        </div>
        <div className="w-full flex relative flex-col mt-8 items-center justify-center gap-y-2">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[4px] bg-white h-full"></div>
          {experiences.map((experience, index) => (
            <ExperienceItem key={index} experience={experience} index={index} />
          ))}
        </div>
        <h1 className="section-title text-start mt-16">Projects Experiences</h1>
        <p className="section-description text-start">
          Explore the diverse of my projects journey.
        </p>
      </div>
    </section>
  );
}

export default Experiences;