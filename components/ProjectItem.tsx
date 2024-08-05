import { Project } from "@/types";
import Image from "next/image";
import React from "react";

function ProjectItem({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) {
  return (
    <div
      className="w-[140px] h-[196px] md:w-[220px] md:h-[250px] lg:w-[300px] lg:h-[320px] bg-[#101B2E4D] backdrop-blur-lg flex flex-col gap-y-3 rounded-2xl cursor-pointer"
      onClick={onClick}>
      <div className="w-full h-2/3 flex items-center justify-center">
        <Image
          src={project.thumbnailUrl}
          alt={project.title}
          width={1000}
          height={1000}
          className="object-cover rounded-t-2xl w-full h-full"
        />
      </div>
      <div className="flex flex-col mt-1 px-4 gap-y-1 md:gap-y-2">
        <h3 className="text-sm line-clamp-1 md:text-xl text-white">
          {project.title}
        </h3>
        <p className="text-xs md:text-lg font-medium text-gray-500">
          {project.type}
        </p>
      </div>
    </div>
  );
}

export default ProjectItem;
