import { useState } from "react";
import { MdMenu, MdClose } from "react-icons/md";
import CategoryList from "./CategoryList";
import { FaHandPaper } from "react-icons/fa"

export default function MobileMenu() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      {/* Top Navigation */}
      <nav className="flex justify-between items-center p-3 ">
        <button
          onClick={() => setShowMenu(true)}
          className="lg:hidden text-3xl text-[#4c6e62]"
          aria-label="Open menu"
        >
          <MdMenu />
        </button>
      </nav>

      {/* Mobile Side Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-[100vw] bg-gray-50 text-[#4c6e62] shadow-lg transform transition-transform duration-300 ease-in-out z-50
        ${showMenu ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Close Button */}
        <button
          onClick={() => setShowMenu(false)}
          className="absolute top-2 right-4 text-3xl text-[#4c6e62] hover:text-[#3b5a50] transition"
          aria-label="Close menu"
        >
          <MdClose />
        </button>

        {/* Heading */}
        <div className="flex gap-2 pt-8 pb-14 px-5 border-b border-gray-200">
          
      <div className="text-4xl text-white bg-[#40735e] rounded-xl px-1 py-1 flex items-center ">
      <FaHandPaper size={20} />
      <FaHandPaper size={20} style={{ transform: "scaleX(-1)" }} />
      </div>
          <div>
         <h1 className="flex items-center gap-1">
          Dua <span className="text-[#759b8d] font-light">&</span> Ruqyah
        </h1>
        <h2 className="text-[#3e4541] text-xs font-bold  pt-1">
          Hisnul muslim
        </h2>
      </div>
        </div>

        {/* Menu Content */}
        <div className="p-5 overflow-y-auto h-[calc(100vh-80px)]">
          <div className="bg-white  p-0 mt-4">
            <CategoryList />
          </div>
        </div>
      </div>

      {/* Background Overlay */}
      {showMenu && (
        <div
          onClick={() => setShowMenu(false)}
          className="fixed inset-0 bg-black bg-opacity-40 z-40 transition-opacity duration-300"
        />
      )}
    </>
  );
}
