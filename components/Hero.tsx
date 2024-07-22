import Image from "next/image";
import React from "react";

type Props = {};

function Hero({}: Props) {
  return (
    <div className="w-full flex flex-row justify-center items-center gap-x-16 shadow-xl">
      <div className="flex flex-col gap-y-3 mx-10">
        <h2 className="text-yellow-500 text-3xl font-poppins font-bold">
          Hi there,
        </h2>
        <h1 className="text-white text-5xl font-poppins font-bold">
          I am Faiq Arya Dewangga
        </h1>
        <h2 className="text-yellow-500 text-3xl font-poppins font-bold">
          Mobile Developer
        </h2>
      </div>
      <div>
        <Image
          src="/assets/images/user-hero.png"
          alt="Fangga Profile Picture"
          height={750}
          width={750}
        />
      </div>
    </div>
  );
}

export default Hero;
