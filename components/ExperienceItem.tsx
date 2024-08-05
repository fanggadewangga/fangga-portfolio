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
          <div className="flex flex-col md:flex-row items-center justify-center gap-y-3 md:gap-x-6">
            <Image
              src={experience.companyLogo}
              alt={`${experience.companyName} logo`}
              width={200}
              height={200}
              className="w-48 h-48 hidden md:flex md:w-32 md:h-32 lg:w-56 lg:h-56 object-contain"
            />
            <div className="flex flex-col gap-y-2 lg:gap-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center gap-y-4 gap-x-5 justify-between">
                <div className="flex gap-x-2 items-center">
                  <Image
                    src={experience.companyLogo}
                    alt={`${experience.companyName} logo`}
                    width={200}
                    height={200}
                    className="w-24 h-24 flex md:hidden object-contain"
                  />
                  <h2 className="text-sm lg:text-xl font-bold">
                    {`${experience.role} at ${experience.companyName}`}
                  </h2>
                </div>
                <p className="text-xs lg:text-basetext-white lg:font-semibold">
                  {`${experience.start} - ${experience.end}`}
                </p>
              </div>
              <p className="w-full text-sm text-white text-justify mt-2 md:line-clamp-3">
                {experience.description}
              </p>
              <div className="experience-stacks flex-wrap gap-2 mt-2 hidden md:flex">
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