import Image from "next/image";
import React from "react";

const MobileNav = () => {
  return (
    <div className="w-screen flex px-4 py-5 md:hidden fixed top-0 left-0 right-0 z-50 transition-top duration-300">
      <div className="flex w-full px-6 bg-white bg-opacity-[0.18] backdrop-blur-lg items-center justify-between border-[1px] border-white rounded-lg py-4">
        <div className="w-fit flex flex-row items-center justify-center gap-x-4">
          <div className="w-fit flex items-center">
            <Image
              src="/assets/icons/logo-dark.svg"
              alt="Personal logo"
              width={72}
              height={72}
              className="w-8 h-6"
            />
          </div>
          <h3 className="text-xl font-bold font-poppins text-white">FANGGA</h3>
        </div>
        <button>
          <Image
            src="/assets/icons/mobile-menu.svg"
            alt="Menu icon"
            width={40}
            height={40}
          />
        </button>
      </div>
    </div>
  );
};

export default MobileNav;
