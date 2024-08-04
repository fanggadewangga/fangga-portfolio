import { Project } from "@/types";
import Image from "next/image";
import React from "react";

interface HighlightProjectProps {
  project: Project;
  index: string;
  otherStyles?: string;
}

const HighlightProjectItem = ({
  project,
  otherStyles,
  index,
}: HighlightProjectProps) => {
  const isOdd = parseInt(index) % 2 !== 0;

  return (
    <div className={`w-full h-fit ${otherStyles}`}>
      <div
        className={`w-full h-full flex justify-center md:gap-x-14 md:justify-between md:items-center flex-col md:flex-row ${
          isOdd ? "md:flex-row" : "md:flex-row-reverse"
        } gap-x-2 place-items-center`}>
        <div
          className={`w-full h-auto md:w-[530px] md:h-[397px] flex-1 flex items-center ${
            isOdd ? "justify-start" : "justify-end"
          }`}>
          <Image
            src={project.thumbnailUrl}
            alt={project.title}
            width={530}
            height={397}
            className="w-full h-auto md:w-[530px] md:h-[397px] object-cover rounded-2xl"
          />
        </div>
        <div className="w-full h-full flex flex-col gap-y-4 mt-4 md:gap-y-10 justify-self-center md:justify-self-end justify-center flex-1">
          <h1 className="text-5xl text-white font-extrabold">0{index}</h1>
          <h3 className="text-4xl text-white font-bold">{project.title}</h3>
          <p className="w-full text-base text-white">{project.description}</p>
          <div className="flex flex-row gap-x-4 items-center text-lg text-secondary">
            <Image
              src="/assets/icons/open-link.svg"
              alt="open-link"
              width={24}
              height={24}
              className="mr-2"
            />
            {project.webUrl && (
              <a
                href={project.webUrl}
                target="_blank"
                rel="noopener noreferrer">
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
    </div>
  );
};

export default HighlightProjectItem;
