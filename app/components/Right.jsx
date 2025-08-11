import { useState } from "react";
import {
  FaGlobe,
  FaFont,
  FaEye,
  FaPalette,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

export default function SettingsAccordion() {
  const [expandedId, setExpandedId] = useState("language");
  const [showOptions, setShowOptions] = useState(false);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
    if (id !== "language") {
      setShowOptions(false); // close language options if switching away
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-8 p-4 bg-white text-[#759b8d] relative">
      {/* Language Settings */}
      <div className="border-b border-gray-200 py-3 relative">
        <button
          onClick={() => toggleExpand("language")}
          className="w-full flex items-center gap-3 text-[#4c6e50] font-semibold focus:outline-none"
          type="button"
        >
          <span className="text-xl">
            <FaGlobe />
          </span>
          <span className="flex-grow text-left text-[#4c6e50]">Language</span>
          <span>
            {expandedId === "language" ? <FaChevronUp /> : <FaChevronDown />}
          </span>
        </button>

        {expandedId === "language" && (
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="mt-2 px-4 py-2 bg-gray-100 rounded-md w-full text-left"
            type="button"
          >
            English
          </button>
        )}

        {/* Options container */}
        <div
          className={`absolute top-full -right-20 -mt-24 w-[360px] h-80 bg-gray-100 text-[#4c6e62]  transform transition-transform duration-300 flex flex-col shadow-lg rounded-md ${
            showOptions
              ? "translate-x-0 opacity-100"
              : "translate-x-full opacity-0 pointer-events-none"
          }`}
          style={{ zIndex: 1 }}
        >
          {/* Back button */}
          <div className="px-4 pt-3">
            <button
              onClick={() => setShowOptions(false)}
              className="text-[#4c6e62] font-semibold mb-3 focus:outline-none"
              type="button"
            >
              ← Back
            </button>
          </div>

          {/* Heading */}
          <div className="px-4 pb-2">
            <h3 className="font-semibold">Select Language</h3>
          </div>

          {/* Language options */}
          <div className="flex flex-col gap-2 px-4 py-3 text-[#4c6e62]">
            <label className="flex items-center gap-2 font-semibold cursor-pointer">
              <input
                type="radio"
                name="language"
                value="english"
                checked
                readOnly
                className="cursor-pointer"
              />
              <span>English</span>
            </label>
            <label className="cursor-not-allowed flex items-center gap-2 text-gray-400">
              <input type="radio" name="language" value="bangla"  />
              <span>Bangla</span>
            </label>
          </div>
        </div>
      </div>

      {/* Font Setting */}
      <div className="border-b border-gray-200 py-3">
        <button
          onClick={() => toggleExpand("font")}
          className="w-full flex items-center gap-3 text-[#4c6e50] font-semibold focus:outline-none"
          type="button"
        >
          <span className="text-xl">
            <FaFont />
          </span>
          <span className="flex-grow text-left text-[#4c6e50]">Font Setting</span>
          <span>
            {expandedId === "font" ? <FaChevronUp /> : <FaChevronDown />}
          </span>
        </button>
        {expandedId === "font" && (
          <div className="mt-2 px-4 py-2 bg-gray-100 rounded-md">
            <p>Adjust font size, style, etc.</p>
          </div>
        )}
      </div>

      {/* View Setting */}
      <div className="border-b border-gray-200 py-3">
        <button
          onClick={() => toggleExpand("view")}
          className="w-full flex items-center gap-3 text-[#4c6e50] font-semibold focus:outline-none"
          type="button"
        >
          <span className="text-xl">
            <FaEye />
          </span>
          <span className="flex-grow text-left text-[#4c6e50]">View Setting</span>
          <span>
            {expandedId === "view" ? <FaChevronUp /> : <FaChevronDown />}
          </span>
        </button>
        {expandedId === "view" && (
          <div className="mt-2 px-4 py-2 bg-gray-100 rounded-md">
            <p>Toggle grid/list, zoom level, etc.</p>
          </div>
        )}
      </div>

      {/* Appearance Settings */}
      <div className="border-b border-gray-200 py-3">
        <button
          onClick={() => toggleExpand("appearance")}
          className="w-full flex items-center gap-3 text-[#4c6e50] font-semibold focus:outline-none"
          type="button"
        >
          <span className="text-xl">
            <FaPalette />
          </span>
          <span className="flex-grow text-left">Appearance Settings</span>
          <span>
            {expandedId === "appearance" ? <FaChevronUp /> : <FaChevronDown />}
          </span>
        </button>
        {expandedId === "appearance" && (
          <div className="mt-2 px-4 py-2 bg-gray-100 rounded-md">
            <p>Theme, colors, dark mode, etc.</p>
          </div>
        )}
      </div>
    </div>
  );
}
