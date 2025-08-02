import React from "react";
import useCategoryStore from "../store/useCategoryStore";

const CategoryButton = ({ category: { id, name, isActive } }) => {
  const { activeCategory } = useCategoryStore();
  const handleClick = () => {
    activeCategory(id);
  };
  return (
    <button
      onClick={handleClick}
      className={`${
        isActive &&
        "bg-gradient-to-br from-blue-300 to-amber-100 hover:scale-95 bg-slate-600 text-black border-gray-300"
      } shadow-inner shadow-slate-400 bg-yellow-100 border-gray-300 px-4 text-nowrap py-2 me-2 category-button rounded-xl hover:bg-gradient-to-brbg-slate-600  transition-all duration-300`}
    >
      {name}
    </button>
  );
};

export default CategoryButton;
