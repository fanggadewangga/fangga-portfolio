import { Project } from "@/types";
import Image from "next/image";
import React, { useState } from "react";

function ProjectItem({ project }: { project: Project }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="w-[360px] h-[384px] bg-[#101B2E4D] backdrop-blur-lg flex flex-col gap-y-3 rounded-2xl">
      <div className="w-full h-[270px] flex items-center justify-center">
        <Image
          src={project.thumbnailUrl}
          alt={project.title}
          width={200}
          height={200}
          className="object-cover rounded-t-2xl w-full h-full"
        />
      </div>
      <div className="flex flex-col mt-2 px-4 gap-y-2">
        <h3 className="text-xl text-white">{project.title}</h3>
        <p className="text-lg font-medium text-gray-500">{project.type}</p>
      </div>
    </div>
  );
}

export default ProjectItem;
