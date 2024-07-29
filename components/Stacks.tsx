import { technologies } from "@/data/Technologies";
import React from "react";
import StackItem from "./StackItem";
import useEmblaCarousel from "embla-carousel-react";

type Props = {};

function Stacks({}: Props) {
  const [emblaRef] = useEmblaCarousel({ loop: false });

  return (
    <section className="w-full h-fit py-12 bg-gainsboro-100 mt-[110px] mb-[134px]">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex flex-row gap-x-12 px-12">
          {technologies.map((tech, index) => (
            <div className="w-[195px] h-[106px] gap-x-12" key={index}>
              <StackItem key={tech.name} {...tech} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stacks;
