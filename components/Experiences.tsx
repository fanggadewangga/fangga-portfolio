import { projectExperiences, workExperiences } from "@/data/Experiences";
import React from "react";
import ExperienceItem from "./ExperienceItem";
import ProjectItem from "./ProjectItem";

function Experiences() {
  return (
    <section className="w-full min-h-screen max-h-fit bg-white">
      <div className="h-full w-full flex flex-col gap-y-10 items-center bg-primary rounded-t-[40px] md:rounded-t-[48px] justify-center px-8 md:px-16 py-20">
        <h1 className="text-[48px] text-center text-white">
          WORK <span className="font-extrabold"> EXPERIENCE</span>
        </h1>
        <div className="w-full flex relative flex-col mt-8 items-center justify-center gap-y-2">
          <div className="absolute top-0 left-0 md:left-36 transform -translate-x-1/2 w-[5px] bg-white h-full"></div>
          {workExperiences.map((experience, index) => (
            <ExperienceItem key={index} {...experience} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experiences;
