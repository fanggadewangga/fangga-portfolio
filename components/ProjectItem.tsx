import { Project } from "@/types";
import Image from "next/image";
import React from "react";
import ExperienceStackItem from "./ExperienceStackItem";

function ProjectItem(project: Project) {
  return (
    <div className="w-[400px] h-[540px] flex flex-col gap-y-4 items-center justify-between rounded-xl border-2 border-gray-400">
      <Image
        src={project.thumbnailUrl}
        alt={`${project.title} thumbnail`}
        width={500}
        height={100}
        className="w-full h-50 object-fill rounded-b-2xl rounded-t-md"
      />
      <div className="flex flex-col justify-between px-4 py-2 flex-grow">
        <h1 className="text-xl text-white font-bold">{project.title}</h1>
        <p className="text-sm text-gray-300 mt-2 text-justify line-clamp-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-x-2 mt-3">
          <div className="experience-stacks flex flex-wrap gap-x-1 gap-y-2">
            {project.stacks.map((stack, index) => (
              <ExperienceStackItem key={index} {...stack} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-y-2 mt-4">
          {project.webUrl && (
            <a href={project.webUrl} className="project-published-btn">
              <div className="project-btn-icon">
                <Image
                  src="/assets/icons/web.png"
                  alt="Web icon"
                  width={28}
                  height={28}
                />
                <p className="text-sm font-bold text-gray-300">Website</p>
              </div>
            </a>
          )}
          {project.playstoreUrl && (
            <a href={project.playstoreUrl} className="project-app-btn">
              <div className="project-btn-icon">
                <Image
                  src="/assets/icons/playstore.png"
                  alt="APK icon"
                  width={28}
                  height={28}
                />
                <p className="text-sm font-bold text-gray-300">App</p>
              </div>
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} className="project-github-btn">
              <div className="project-btn-icon">
                <Image
                  src="/assets/icons/github.png"
                  alt="Github icon"
                  width={28}
                  height={28}
                />
                <p className="text-sm font-bold text-gray-300">Github</p>
              </div>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectItem;
