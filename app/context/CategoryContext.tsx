"use client";
import { createContext, useContext, useEffect, useState } from "react";

const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState({}); 
  const [duas, setDuas] = useState([]);

  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState(null);
  const [selectedDuaId, setSelectedDuaId] = useState(null);

  const [loading, setLoading] = useState({
    categories: false,
    subcategories: false,
    duas: false,
  });

  // Fetch categories on load
  useEffect(() => {
    const fetchCategories = async () => {
      setLoading((prev) => ({ ...prev, categories: true }));
      try {
        const res = await fetch("https://backend-sand-iota-98.vercel.app/api/category", {
          cache: "no-store",
        });
        const data = await res.json();
        setCategories(data.category || []);
      } catch (error) {
        console.error("Failed to fetch categories", error);
      } finally {
        setLoading((prev) => ({ ...prev, categories: false }));
      }
    };

    fetchCategories();
  }, []);

  // Fetch subcategories automatically when selectedCategoryId changes
  useEffect(() => {
    if (selectedCategoryId) {
      fetchSubcategories(selectedCategoryId);
    }
  }, [selectedCategoryId]);

  // Fetch subcategories for a given categoryId
  const fetchSubcategories = async (categoryId) => {
    if (subcategories[categoryId]) return; 

    setLoading((prev) => ({ ...prev, subcategories: true }));
    try {
      const res = await fetch(`https://backend-sand-iota-98.vercel.app/api/subcategories/${categoryId}`, {
        cache: "no-store",
      });
      const data = await res.json();
      setSubcategories((prev) => ({
        ...prev,
        [categoryId]: data.subcategories || [],
      }));
    } catch (error) {
      console.error("Failed to fetch subcategories", error);
    } finally {
      setLoading((prev) => ({ ...prev, subcategories: false }));
    }
  };

  // Fetch duas for a given subCategoryId
  const fetchDuas = async (subCategoryId) => {
    setLoading((prev) => ({ ...prev, duas: true }));
    try {
      const res = await fetch(`https://backend-sand-iota-98.vercel.app/api/duas/${subCategoryId}`, {
        cache: "no-store",
      });
      const data = await res.json();
      setDuas(data.duas || []);
    } catch (error) {
      console.error("Failed to fetch duas", error);
      setDuas([]);
    } finally {
      setLoading((prev) => ({ ...prev, duas: false }));
    }
  };

  // Handle selection of category and subcategory
  const handleSelect = async (categoryId, subCategoryId) => {
    setSelectedCategoryId(categoryId);
    setSelectedSubCategoryId(subCategoryId);

    await fetchDuas(subCategoryId);
  };

  return (
    <CategoryContext.Provider
      value={{
        categories,
        subcategories,
        duas,
        selectedCategoryId,
        selectedSubCategoryId,
        selectedDuaId, 
        loading,
        fetchSubcategories,
        handleSelect,
        setSelectedDuaId
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategory = () => useContext(CategoryContext);
