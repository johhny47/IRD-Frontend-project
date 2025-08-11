"use client";
import { useState,} from "react";
import { FiSearch, FiSettings } from "react-icons/fi";
import { FaAirbnb } from "react-icons/fa";

import MobileMenu from "./Mobilemenu";
export default function Navbar() {

   const [showOptions, setShowOptions] = useState(false);
    
  return (
   <div className="bg-[#f7fdf4] w-[calc(100%-0px)] z-10 fixed top-0 left-0 flex justify-between p-6 ">
    
    
      <div className="lg:ml-24 text-[#3e4541] font-extrabold h-8 text-md flex items-center gap-4">
      {/* Menu icon - visible only on small screens */}
      <div className="flex lg:hidden">
       <MobileMenu/>
      </div>

      {/* Title and subtitle */}
      <div>
        <h1 className="flex items-center gap-1">
          Dua <span className="text-[#759b8d] font-light">&</span> Ruqyah
        </h1>
        <h2 className="text-[#3e4541] text-xs font-bold hidden lg:block pt-1">
          Hisnul muslim
        </h2>
      </div>
    </div>
    
     
   <div className="flex gap-4">
     
      {/* searchbutton */}
      <div className="h-8 w-8 rounded-full bg-[#dcf0dc] p-2">
          <FiSearch className="cursor-pointer" />
          </div>
      {/* settingbtn */}
      <div className="h-8 w-8 rounded-full bg-[#dcf0dc] p-2">
        <FiSettings className="cursor-pointer" />
        </div>
      {/* supportbtn */}
     <button className="bg-[#40735e] rounded-3xl h-8 px-6 text-white font-bold w-40 hidden lg:flex items-center justify-center gap-2 text-sm">
  Support Us
  <FaAirbnb size={20} className="transform rotate-90" />
</button>


   </div>
   </div>
  );
}
