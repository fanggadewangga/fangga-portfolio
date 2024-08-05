import { Project } from "@/types";
import Image from "next/image";
import React from "react";
import ExperienceStackItem from "./ExperienceStackItem";

const ProjectDetail = ({ project }: { project: Project }) => {
  return (
    <div className="w-full xl:w-[40%] h-fit bg-darkslateblue rounded-2xl flex flex-col justify-center">
      <Image
        src={project.thumbnailUrl}
        alt="Project Thumbnail"
        width={1000}
        height={1000}
        className="w-full h-[200px] md:[280px] lg:h-[320px] object-cover rounded-t-2xl"
      />
      <div className="flex flex-col gap-y-5 px-4 py-8 md:p-8">
        <h3 className="text-sm md:text-base lg:text-xl text-white font-semibold">
          {project.title}
        </h3>
        <p className="text-xs md:text-base lg:text-lg text-white text-justify">
          {project.description}
        </p>
        <div className="experience-stacks flex-wrap items-center gap-2 mt-2 flex">
          <p className="text-white text-xs lg:text-lg">Built with:</p>
          {project.stacks.map((stack, index) => (
            <ExperienceStackItem key={index} {...stack} />
          ))}
        </div>
        <div className="flex flex-row gap-x-2 mt-3 md:mt-8 items-center text-sm md:text-base text-secondary">
          <Image
            src="/assets/icons/open-link.svg"
            alt="open-link"
            width={16}
            height={16}
            className="mr-2"
          />
          {project.webUrl && (
            <a href={project.webUrl} target="_blank" rel="noopener noreferrer">
              Website |
            </a>
          )}
          {project.playstoreUrl && (
            <a
              href={project.playstoreUrl}
              target="_blank"
              rel="noopener noreferrer">
              APK |
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer">
              Github
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
