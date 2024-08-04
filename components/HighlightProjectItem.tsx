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
      <div className="w-full h-full grid grid-cols-2 items-center">
        {isOdd ? (
          <>
            <div className="w-[550px] h-[397px] justify-self-start">
              <Image
                src={project.thumbnailUrl}
                alt={project.title}
                width={500}
                height={400}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="h-full flex flex-col gap-y-10 justify-self-end justify-center">
              <h1 className="text-5xl text-white font-extrabold">0{index}</h1>
              <h3 className="text-4xl text-white font-bold">{project.title}</h3>
              <p className="w-[640px] text-base text-white">
                {project.description}
              </p>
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
          </>
        ) : (
          <>
            <div className="h-full flex flex-col gap-y-10 justify-self-start justify-center">
              <h1 className="text-5xl text-white font-extrabold">0{index}</h1>
              <h3 className="text-4xl text-white font-bold">{project.title}</h3>
              <p className="w-[640px] text-base text-white">
                {project.description}
              </p>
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
            <div className="w-[550px] h-[397px] justify-self-end">
              <Image
                src={project.thumbnailUrl}
                alt={project.title}
                width={500}
                height={400}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default HighlightProjectItem;
