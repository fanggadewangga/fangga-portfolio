import { Technology } from "@/types";
import Image from "next/image";
import React from "react";

export default function StackItem(technology: Technology) {
  return (
    <div
      className="w-[156px] h-[156px] md:w-[186px] md:h-[186px] border-[1px] border-primary  text-primary hover:text-secondary
    bg-white hover:bg-primary transition-colors duration-500 rounded-2xl flex flex-col gap-y-4 items-center justify-center select-none">
      <Image
        src={technology.icon}
        alt={`${technology.name} icon`}
        width={120}
        height={120}
        className="w-16 h-16 md:w-20 md:h-20 object-contain"
      />
      <p className="text-lg md:text-xl font-semibold text-center">{technology.name}</p>
    </div>
  );
}
