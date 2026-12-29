import { Experience } from "@/types";
import Image from "next/image";
import React, { useState } from "react";
import ExperienceStackItem from "./ExperienceStackItem";

function ExperienceItem(experience: Experience) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="w-[90%] md:w-[85%] flex items-center justify-start text-white hover:text-secondary"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}>
      <div
        className={`absolute left-0 md:left-8 lg:left-20 xl:left-36 transform -translate-x-1/2 w-6 h-6 lg:w-[34px] lg:h-[34px] ${
          isHovered ? "bg-white" : "bg-transparent"
        } bg-white xl:bg-transparent border border-white rounded-full`}></div>
      <div className="w-[95%] xl:w-[80%] px-3 rounded-2xl border-[1px] border-[#808080] bg-transparent hover:bg-white hover:bg-opacity-[0.21] backdrop-blur-lg mt-10 transition duration-300 ease-in-out">
        <a
          href={experience.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex flex-row gap-8 justify-center items-center py-8 md:px-6 rounded-xl">
          <div className="w-full flex flex-row items-start gap-x-4 md:gap-x-8">
            <div className="flex-shrink-0 w-20 h-20 md:w-32 md:h-32 lg:w-48 lg:h-48 relative flex items-center justify-center bg-white/15 rounded-2xl overflow-hidden">
              <Image
                src={experience.companyLogo}
                alt={`${experience.companyName} logo`}
                fill
                className="object-contain p-2 md:p-4"
              />
            </div>
            <div className="flex flex-col flex-grow gap-y-2 lg:gap-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center gap-y-1 lg:gap-x-5 justify-between">
                <h2 className="text-base lg:text-xl font-bold">
                  {`${experience.role} at ${experience.companyName}`}
                </h2>
                <p className="text-xs lg:text-sm text-white/70 lg:font-semibold whitespace-nowrap">
                  {`${experience.start} - ${experience.end}`}
                </p>
              </div>
              {Array.isArray(experience.description) ? (
                <ul className="w-full text-xs lg:text-sm text-white/80 text-justify mt-1 list-disc list-outside ml-4 space-y-1">
                  {experience.description.map((item, index) => (
                    <li key={index} className="pl-1">{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="w-full text-xs lg:text-sm text-white/80 text-justify mt-1">
                  {experience.description}
                </p>
              )}
              <div className="experience-stacks flex flex-wrap gap-2 mt-2">
                {experience.stacks.map((stack, index) => (
                  <ExperienceStackItem key={index} {...stack} />
                ))}
              </div>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}

export default ExperienceItem;