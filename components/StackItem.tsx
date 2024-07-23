import { Technology } from "@/types";
import Image from "next/image";
import React from "react";

export default function StackItem(technology: Technology) {
  return (
    <div className="bg-gray-300 rounded-md pl-8 py-2 flex flex-row gap-x-3 items-center justify-start">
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
