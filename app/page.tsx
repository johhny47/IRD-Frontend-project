"use client";

import CategoryList from "./components/CategoryList";
import Dua from "./components/Dua";
import Right from "./components/Right";

export default function Home() {
  return (
  
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[400px_1fr_400px] text-white w-screen mx-auto">
        <div className="bg-[#fbfefa] hidden lg:flex h-screen lg:ml-[98px] mt-14">
          <CategoryList />
        </div>
        <div className="bg-[#fbfefa] h-screen  mt-14">
          <Dua />
        </div>
        <div className="bg-[#fbfefa]  hidden lg:flex h-screen mt-14">
          <Right/>
        </div>
      </div>
   
  );
}
