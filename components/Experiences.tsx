import { projectExperiences, workExperiences } from "@/data/Experiences";
import React from "react";
import ExperienceItem from "./ExperienceItem";
import ProjectItem from "./ProjectItem";

function Experiences() {
  return (
    <section className="w-full h-fit mt-[134px] mb-56">
      <div className="w-full flex flex-col gap-y-10 items-center justify-center py-20">
        <div className="w-full flex flex-col items-center justify-center">
          <h1 className="text-[40px] font-poppins text-center font-extrabold">
            EXPERIENCE
          </h1>
          <p className="section-description text-start">
            Explore the diverse of my professional journey.
          </p>
        </div>
        <div className="w-full flex relative flex-col mt-8 items-center justify-center gap-y-2">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[4px] bg-white h-full"></div>
          {workExperiences.map((experience, index) => (
            <ExperienceItem key={index} experience={experience} index={index} />
          ))}
        </div>
        <div className="flex flex-col mt-36">
          <h1 className="section-title text-start">Projects Experiences</h1>
          <p className="section-description text-start">
            Explore the diverse of my projects journey.
          </p>
        </div>
        <div className="w-full flex flex-wrap items-center justify-center gap-x-10 gap-y-7">
          {projectExperiences.map((project, index) => (
            <ProjectItem key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experiences;
