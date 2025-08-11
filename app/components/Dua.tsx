"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { useCategory } from "../context/CategoryContext";
import { FaHome } from "react-icons/fa";
import { CiPlay1 } from "react-icons/ci";
import { BsBookmarkDash } from "react-icons/bs";
import { FiCopy } from "react-icons/fi";
import { IoShareSocialOutline } from "react-icons/io5";
import { CiMenuKebab } from "react-icons/ci";
const DuaCardList = () => {
  const {
    duas,
    categories,
    subcategories,
    loading,
    selectedCategoryId,
    selectedSubCategoryId,
    selectedDuaId
  } = useCategory();

const duaRef = useRef(null);
const duaRefs = useRef({});
 

  

  // Flatten subcategories subcategories is an object keyed by categoryId
  const allSubcategories = subcategories ? Object.values(subcategories).flat() : [];

  // Find selected subcategory by id convert to Number to be safe
  const selectedSubCategory = allSubcategories.find(
    (sub) => sub.subcat_id === Number(selectedSubCategoryId)
  );

  // Find selected category by id
  const selectedCategory = categories.find(
    (cat) => cat.cat_id === Number(selectedCategoryId ?? selectedSubCategory?.cat_id)
  );

  // Scroll to duaRef when subcategory changes
  useEffect(() => {
    if (selectedSubCategoryId && duaRef.current) {
      const topPosition = duaRef.current.offsetTop - 100;
      window.scrollTo({ top: topPosition, behavior: "smooth" });
    }
  }, [selectedSubCategoryId]);

  useEffect(() => {
    if (selectedDuaId && duaRefs.current[selectedDuaId]) {
      duaRefs.current[selectedDuaId].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selectedDuaId]);

  if (loading.duas) return <p>Loading...</p>;
  if (!duas || duas.length === 0) return <p>No Duas found.</p>;

  return (
    <div className="p-4 lg:px-14">
      {/* Breadcrumb */}
      <nav className="text-sm text-green-700 bg-[#d4eacd] px-4 -mt-3 py-4 ">
        <ol className="list-reset flex">
          <li>
            <Link href="/" className="hover:underline flex items-center gap-1">
              <span> <FaHome size={16} color="green" /></span> Home
            </Link>
          </li>
          <li>
            <span className="mx-2">{">"}</span>
          </li>
          <li>
            <Link
              href={`/duas/${selectedCategory?.cat_id ?? ""}`}
              className="hover:underline "
            >
              Categories of Dua
            </Link>
          </li>
          <li>
            <span className="mx-2">{">"}</span>
          </li>
          <li className="text-gray-500">
            {selectedCategory?.cat_name_en || "Category"}
          </li>
        </ol>
      </nav>

      {/* Category  Section headings */}
      <div className="mb-6   bg-[#d4eacd] px-4 py-4">
        <h2 className="font-bold text-green-700 text-lg">
          Category:{" "}
          <span className="text-gray-800">
            {selectedCategory?.cat_name_en || "Unknown Category"}
          </span>
        </h2>
        <h3 className="font-semibold text-green-700 mt-4">
          Section:{" "}
          <span className="text-gray-800">
            {selectedSubCategory?.subcat_name_en || "Unknown Section"}
          </span>
        </h3>
      </div>

      {/* Cards */}
      <div ref={duaRef} className="grid grid-cols-1 gap-6">
        {duas.map((dua, idx) => (
          <div
            key={idx}
             ref={(el) => (duaRefs.current[dua.dua_id] = el)}
            className="bg-white shadow-lg rounded-lg border border-gray-200 p-6 text-gray-900"
          >
            {/* Title */}
            <h2 className="text-lg font-bold text-green-700 mb-3">
              {dua.dua_name_en}
            </h2>

            {/* English Intro */}
            <p className="text-gray-700 mb-3 whitespace-pre-line">{dua.top_en}</p>

            {/* Arabic */}
            {dua.dua_arabic && (
              <p className="text-right text-xl leading-loose mb-3">
                {dua.dua_arabic}
              </p>
            )}

            {/* Bengali */}
            <p className="text-gray-700 mb-3 whitespace-pre-line">{dua.top_bn}</p>

            {/* Reference */}
            <div className="text-sm text-gray-500 mt-5 flex justify-between">
             <div> <span className="font-semibold">Reference:</span>{" "}
              {dua.refference_en}</div>
              {/* icon */}
             <div className="flex gap-10 text-[#759b8d]">
               <div>
                 <CiPlay1 size={16} />
               </div>
               <div>
                 <BsBookmarkDash size={16} />  
               </div>
               <div>
                <FiCopy size={16} />
               </div>
               <div>
                <IoShareSocialOutline size={16} />
               </div>
               <div>
                <CiMenuKebab size={16} />
               </div>
             </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DuaCardList;
