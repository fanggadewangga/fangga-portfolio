import { workExperiences } from "@/data/Experiences";
import React from "react";
import ExperienceItem from "./ExperienceItem";
import Project from "./Project";

function Experiences() {
  return (
    <section className="w-full min-h-screen max-h-fit bg-white">
      <div className="h-full w-full flex flex-col gap-y-10 items-center bg-primary rounded-t-[40px] md:rounded-t-[48px] justify-between px-4 md:px-16 py-20 md:py-28">
        <h1 className="text-3xl md:text-5xl text-center text-white">
          WORK <span className="font-extrabold"> EXPERIENCE</span>
        </h1>
        <div className="w-full flex relative flex-col mt-8 items-end justify-center gap-y-2">
          <div className="absolute top-0 left-0 md:left-8 lg:left-20 xl:left-36 transform -translate-x-1/2 w-[5px] bg-white h-full"></div>
          {workExperiences.map((experience, index) => (
            <ExperienceItem key={index} {...experience} />
          ))}
        </div>
      </div>
      <Project />
    </section>
  );
}

export default Experiences;
