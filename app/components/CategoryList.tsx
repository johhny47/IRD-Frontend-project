"use client";
import { useState, useRef } from "react";
import { useCategory } from "../context/CategoryContext";
import { PiArrowBendDownRightThin } from "react-icons/pi";
import { FiSearch } from "react-icons/fi";

const CategoryList = () => {
  const {
    categories,
    subcategories,
    fetchSubcategories,
    handleSelect,
    loading,
    fetchDuas,
    duas,
    selectedCategoryId,
    setSelectedDuaId, 
  } = useCategory();

  const [expandedCategoryId, setExpandedCategoryId] = useState(null);
  const [expandedSubcatId, setExpandedSubcatId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const listRef = useRef(null);

  // Preserve scroll position for categories
  const handleCategoryClick = async (categoryId) => {
    const scrollTopBefore = listRef.current?.scrollTop;

    if (expandedCategoryId === categoryId) {
      setExpandedCategoryId(null);
    } else {
      setExpandedCategoryId(categoryId);
      await fetchSubcategories(categoryId);
    }

    setTimeout(() => {
      if (listRef.current) listRef.current.scrollTop = scrollTopBefore;
    }, 0);
  };

  // Preserve scroll position for subcategories
  const handleSubcategoryClick = async (categoryId, subcategoryId) => {
    const scrollTopBefore = listRef.current?.scrollTop;
    handleSelect(categoryId, subcategoryId);

    if (expandedSubcatId === subcategoryId) {
      setExpandedSubcatId(null);
    } else {
      setExpandedSubcatId(subcategoryId);
      await fetchDuas(subcategoryId);
    }

    setTimeout(() => {
      if (listRef.current) listRef.current.scrollTop = scrollTopBefore;
    }, 0);
  };

  // Click Dua without page reload  just scroll
  const handleDuaClick = (duaId) => {
    setSelectedDuaId(duaId);
  };

  // Filter categories by search term
  const filteredCategories = categories.filter((category) =>
    category?.cat_name_en?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full max-w-md mx-auto border rounded-lg shadow overflow-hidden">
      {/* Search Bar */}
    <div
  className="
    fixed top-24 left-1 w-full px-4 bg-white
   lg:top-20 lg:left-28 lg:w-60 lg:px-3 lg:pb-6 
    z-1
  "
>
  <div className="relative">
    <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">
      <FiSearch />
    </span>
    <input
      type="text"
      placeholder="Search by category"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full text-black bg-[#dcf0dc] pl-10 pr-3 py-2 border-none rounded-3xl text-sm outline-none focus:outline-none focus:ring-1 focus:ring-[#dcf0dc]"
    />
  </div>
</div>


      {/* Scrollable List */}
      <div ref={listRef} className="max-h-[90vh] overflow-y-auto px-2 py-4 pt-12">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category) => (
            <div
              key={category?.id}
              className="mb-4 hover:rounded-md hover:bg-[#f7fdf4] hover:shadow-xl"
            >
              {/* Category */}
              <div
                className="p-4 text-[#759b8d] flex cursor-pointer"
                onClick={() => handleCategoryClick(category?.id)}
              >
                <div className="flex gap-4">
                  <div>
                    <h3 className="text-md font-semibold">{category?.cat_name_en}</h3>
                    <p className="text-xs text-gray-600">
                      {category?.no_of_subcat} Subcategories | {category.no_of_dua} Duas
                    </p>
                  </div>
                </div>
              </div>

              {/* Subcategories */}
              {expandedCategoryId === category.id && (
                <div className="ml-4 mt-2 border-l-2 border-dashed border-gray-300 pl-4 pb-10">
                  {loading.subcategories ? (
                    <p className="text-sm text-gray-500">Loading subcategories...</p>
                  ) : (
                    subcategories[category.id]?.map((sub, idx) => (
                      <div key={idx} className="relative mb-3 pl-3">
                        <div
                          className="cursor-pointer"
                          onClick={() => handleSubcategoryClick(category.id, sub.id)}
                        >
                          <span className="absolute top-2 -left-4 flex flex-row gap-1">
                            <span className="w-1 h-0.5 bg-gray-300" />
                            <span className="w-1 h-0.5 bg-gray-300" />
                            <span className="w-1 h-0.5 bg-gray-300" />
                          </span>
                          <p className="text-sm text-gray-700 ml-1">
                            {sub.subcat_name_en}
                          </p>
                        </div>

                        {/* Duas */}
                        {expandedSubcatId === sub.id && (
                          <div className="ml-4 mt-2">
                            {loading.duas ? (
                              <p className="text-xs text-gray-500">Loading Duas...</p>
                            ) : (
                              <ul className="list-none pl-2">
                                {duas.length > 0 ? (
                                  duas.map((dua, i) => (
                                    <li
                                      onClick={() => handleDuaClick(dua.dua_id)} // ✅ No router.push
                                      key={i}
                                      className="flex items-start gap-2 text-sm text-gray-800 mb-1 cursor-pointer hover:text-green-600"
                                    >
                                      <PiArrowBendDownRightThin className="mt-1 text-green-700" />
                                      <span>{dua.dua_name_en}</span>
                                    </li>
                                  ))
                                ) : (
                                  <li className="text-xs text-gray-400">
                                    No Duas found.
                                  </li>
                                )}
                              </ul>
                            )}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 text-sm">No categories found.</p>
        )}
      </div>
    </div>
  );
};

export default CategoryList;
