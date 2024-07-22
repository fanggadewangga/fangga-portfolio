import Link from "next/link";
import React from "react";


const Navbar = () => {
  return (
    <div className="w-full flex items-center justify-center gap-x-16 py-4 bg-transparent">
      <Link href="/" className="text-white font-poppins font-medium text-lg">About</Link>
      <Link href="/" className="text-white font-poppins font-medium text-lg">Portfolio</Link>
      <Link href="/" className="text-white font-poppins font-medium text-lg">Contact</Link>
    </div>
  );
};

export default Navbar;
