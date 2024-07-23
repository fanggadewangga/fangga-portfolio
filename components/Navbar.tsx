import Link from "next/link";
import React from "react";


const Navbar = () => {
  return (
    <div className="w-full flex items-center justify-center gap-x-16 py-6 bg-transparent">
      <Link href="/" className="text-white font-mono font-medium text-xl">About</Link>
      <Link href="/" className="text-white font-mono font-medium text-xl">Portfolio</Link>
      <Link href="/" className="text-white font-mono font-medium text-xl">Contact</Link>
    </div>
  );
};

export default Navbar;
