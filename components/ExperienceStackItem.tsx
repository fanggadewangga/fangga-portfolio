import React from "react";

type Props = {
  name: string;
};

function ExperienceStackItem({ name }: Props) {
  return (
    <div className="flex items-center justify-center rounded-full px-3 py-1 font-mono bg-secondary text-black">
      {name}
    </div>
  );
}

export default ExperienceStackItem;
