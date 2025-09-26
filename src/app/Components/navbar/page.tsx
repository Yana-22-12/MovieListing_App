"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [logoSrc, setLogoSrc] = useState("/Images/MLink.png");
 

  return (
    <nav className="flex items-center space-x-3 p-4 bg-black">
      {/* logo linking to home */}

      <Image
        src={logoSrc}
        width={50}
        height={50}
        alt="MLink Logo"
        priority
        onError={() => {
          // avoid infinite loop if fallback missing
          if (logoSrc !== "/Images/Mlink1.png")
            setLogoSrc("/Images/Mlink1.png");
        }}
      />
      <span className="text-2xl font-bold text-white">MLink</span>

      {/* nav links */}
      <ul className="flex space-x-4 ml-auto text-xl">
        <li>
          <Link href="/home" className="text-white">
            Home
          </Link>
        </li>
        <li>
          <Link href="/movies" className="text-white">
            Movies
          </Link>
        </li>
        <li>
          <Link href="/movies/popular" className="text-white">
            Trending
          </Link>
        </li>
      </ul>
    </nav>
  );
}
