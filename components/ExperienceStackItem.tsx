import { Technology } from "@/types";
import Image from "next/image";
import React from "react";

function ExperienceStackItem(technology: Technology) {
  return (
    <div className="flex items-center justify-center md:px-1">
      <Image
        src={technology.icon}
        alt={`${technology.name} icon`}
        className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10"
        width={32}
        height={32}
      />
    </div>
  );
}

export default ExperienceStackItem;