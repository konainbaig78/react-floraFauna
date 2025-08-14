import React, { useState } from "react";

const FaBox = ({ title, description }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="w-full max-w-2xl shadow-2xl py-2 px-8 rounded-2xl overflow-hidden transition ease-out duration-300 hover:shadow-2xl hover:scale-105 "
    >
    
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 text-left bg-white hover:bg-gray-50 focus:outline-none"
      >
        <span className="text-[19px] font-medium text-black">{title}</span>
        <svg
          className={`w-5 h-5 text-gray-600 transform transition-transform duration-300 ${
            isOpen ? "rotate-45" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path d="M12 4v16m8-8H4" />
        </svg>
      </button>

 
      <div
        className={`transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-40 p-4" : "max-h-0 p-0"
        }`}
      >
        <p className="text-gray-600 text-[16px]">{description}</p>
      </div>
    </div>
  );
};

export default FaBox;
