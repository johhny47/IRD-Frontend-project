import { FaHandPaper } from "react-icons/fa"
import { FaHome, FaBookmark, FaPrayingHands } from "react-icons/fa";
import { BiCategory } from "react-icons/bi";
import {MdMenu} from "react-icons/md"
export default function SideNav() {
  return (
   <div className="z-20 bg-[#d4eacd] fixed w-full h-14 bottom-0 left-0 lg:w-24 lg:h-screen lg:top-0 lg:left-0">
  <div className="flex flex-row lg:flex-col justify-start items-center h-full py-2">
    {/* Logo */}
    <div className="text-4xl text-white bg-[#40735e] rounded-xl px-1 py-4 flex items-center ">
      <FaHandPaper size={20} />
      <FaHandPaper size={20} style={{ transform: "scaleX(-1)" }} />
    </div>

    {/* Route */}
    <div className="text-4xl  mt-20 text-[#40735e]  rounded-md p-2 flex flex-col items-center gap-1">
     <div className="text-4xl hover:text-white hover:bg-[#40735e] rounded-xl px-1 py-4 flex items-center ">
      <FaHome size={20} />
     
    </div>
    <div className="text-4xl hover:text-white hover:bg-[#40735e] rounded-xl px-1 py-4 flex items-center ">
      <BiCategory  size={20} />
      
    </div>
    <div className="text-4xl hover:text-white hover:bg-[#40735e] rounded-xl px-1 py-4 flex items-center ">
      <FaPrayingHands size={20} />
   
    </div>
    <div className="text-4xl hover:text-white hover:bg-[#40735e] rounded-xl px-1 py-4 flex items-center ">
      <FaBookmark size={20} />
     
    </div>
    <div className="text-4xl hover:text-white hover:bg-[#40735e] rounded-xl px-1 py-4 flex items-center ">
      <FaPrayingHands size={20} />
      
    </div>
    </div>

    {/* Menu */}
    <div className="text-4xl text-[#40735e] mt-40  rounded-md p-2 flex items-center gap-1">
      <div className="text-4xl hover:text-white  rounded-xl px-1 py-4 flex items-center ">
      <MdMenu size={20} />
    
    </div>
   
    </div>
  </div>
</div>)

}
