import { Experience } from "@/types";
import Image from "next/image";
import React from "react";
import ExperienceStackItem from "./ExperienceStackItem";

function ExperienceItem(experience: Experience) {
  return (
    <div className="w-full flex flex-row gap-x-8 justify-center items-start">
      <div className="w-48 bg-secondary flex items-center justify-center rounded-sm font-mono text-lg text-black">
        {experience.end.split(" ")[1]}
      </div>
      <div className="flex flex-col justify-center items-center">
        <div className="w-8 h-8 bg-yellow-500 rounded-full mb-3"></div>
        <div className="w-[1.5px] bg-gray-300 h-56"></div>
      </div>
      <a
        href={experience.projectUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="experience-item">
        <div className="experience-content flex flex-row items-center justify-center gap-x-6">
          <Image
            src={experience.companyLogo}
            alt={`${experience.companyName} logo`}
            width={250}
            height={250}
            className="object-contain"
          />
          <div className="flex flex-col gap-y-2">
            <h2 className="experience-title">
              {`${experience.role} • ${experience.companyName}`}
            </h2>
            <p className="experience-date">
              {`${experience.start} - ${experience.end}`}
            </p>
            <p className="experience-description mr-36">
              {experience.description}
            </p>
            <div className="experience-stacks flex flex-row gap-x-2 mt-6">
              {experience.stacks.map((stack, index) => (
                <ExperienceStackItem key={index} name={stack} />
              ))}
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}

export default ExperienceItem;
