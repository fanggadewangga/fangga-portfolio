import { Technology } from "@/types";
import Image from "next/image";
import React from "react";

function ExperienceStackItem(technology: Technology) {
  return (
    <div className="flex items-center justify-center px-1">
      <Image
        src={technology.icon}
        alt={`${technology.name} icon`}
        width={32}
        height={32}
      />
    </div>
  );
}

export default ExperienceStackItem;
