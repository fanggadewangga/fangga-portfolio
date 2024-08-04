import { projectExperiences } from "@/data/Experiences";
import React from "react";
import HighlightProjectItem from "./HighlightProjectItem";
import ProjectItem from "./ProjectItem";

const Project = () => {
  return (
    <div className="w-full min-h-screen bg-primary">
      <div className="w-full h-full flex flex-col bg-darkslateblue rounded-t-[40px] md:rounded-t-[48px] justify-center py-16 px-6 lg:p-20">
        <h1 className="text-[48px] text-center text-white">
          <span className="font-extrabold">AWESOME </span> PROJECTS
        </h1>
        <div className="w-full flex flex-col lg:px-20 gap-y-24 lg:gap-y-36 mt-32">
          {projectExperiences.slice(0, 3).map((project, index) => {
            const number = index + 1;
            return (
              <HighlightProjectItem
                key={index}
                project={project}
                index={number.toString()}
              />
            );
          })}
        </div>
        <div className="py-16 xl:py-32 xl:px-20">
          <div className="flex flex-col bg-[#091427] bg-opacity-[0.18] backdrop-blur-lg rounded-2xl mt-24 py-16 md:px-12">
            <h1 className="text-3xl md:text-5xl text-center text-white">
              ANOTHER <span className="font-extrabold"> PROJECTS</span>
            </h1>
            <div className="w-full h-fit grid grid-cols-2 xl:grid-cols-3 place-items-center gap-y-3 mt-12 md:mt-24">
              {projectExperiences.slice(3, 6).map((project, index) => {
                return <ProjectItem key={index} project={project} />;
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;
