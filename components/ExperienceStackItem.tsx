import React from "react";

type Props = {
  name: string;
};

function ExperienceStackItem({ name }: Props) {
  return (
    <div className="experience-stack-item flex items-center justify-center px-3 py-1 font-inter text-sm bg-secondary text-black">
      {name}
    </div>
  );
}

export default ExperienceStackItem;
