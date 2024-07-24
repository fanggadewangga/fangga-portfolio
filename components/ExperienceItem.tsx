import { Experience } from "@/types";
import Image from "next/image";
import React from "react";
import ExperienceStackItem from "./ExperienceStackItem";

interface ExperienceItemProps {
  experience: Experience;
  index: number;
}

function ExperienceItem({ experience, index }: ExperienceItemProps) {
  const alignmentClass = index % 2 === 0 ? "justify-start" : "justify-end";

  return (
    <div className={`w-full flex ${alignmentClass} relative`}>
      <div className="w-[840px] h-fit flex flex-row gap-x-4 justify-center items-start">
        <a
          href={experience.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="experience-item">
          <div className="experience-content flex flex-row items-center justify-center gap-x-6">
            <Image
              src={experience.companyLogo}
              alt={`${experience.companyName} logo`}
              width={200}
              height={200}
              className="object-contain"
            />
            <div className="flex flex-col gap-y-2">
              <h2 className="experience-title">
                {`${experience.role} • ${experience.companyName}`}
              </h2>
              <p className="experience-date">
                {`${experience.start} - ${experience.end}`}
              </p>
              <p className="experience-description">{experience.description}</p>
              <div className="experience-stacks flex flex-wrap gap-x-2 gap-y-2 mt-6">
                {experience.stacks.map((stack, index) => (
                  <ExperienceStackItem key={index} name={stack} />
                ))}
              </div>
            </div>
          </div>
        </a>
      </div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white rounded-full"></div>
    </div>
  );
}

export default ExperienceItem;