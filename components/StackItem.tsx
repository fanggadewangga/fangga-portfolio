import { Technology } from "@/types";
import Image from "next/image";
import React from "react";

export default function StackItem(technology: Technology) {
  return (
    <div className="w-[195px] h-[106px] bg-lightgray rounded-md flex flex-col gap-y-3 items-center justify-center select-none">
      <Image
        src={technology.icon}
        alt={`${technology.name} icon`}
        width={50}
        height={50}
        className="object-cover"
      />
      <p className="text-mono text-black text-sm text-center">
        {technology.name}
      </p>
    </div>
  );
}
