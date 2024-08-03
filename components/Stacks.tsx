import { technologies } from "@/data/Technologies";
import React from "react";
import StackItem from "./StackItem";

type Props = {};

function Stacks({}: Props) {
  return (
    <section className="w-full h-fit mt-[60px]">
      <div className="w-full grid place-items-center grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-y-12 md:gap-y-[48px] md:px-12">
        {technologies.map((tech) => (
          <StackItem key={tech.name} {...tech} />
        ))}
      </div>
    </section>
  );
}

export default Stacks;
