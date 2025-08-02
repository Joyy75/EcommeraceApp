import React from "react";
import { Link } from "react-router-dom";

const Breadcrumb = ({currentPageTitle}) => {
  return (
    <div className="w-full flex gap-3 mb-3">
      <Link
        to={"/"}
        className="text-gray-800 hover:text-pink-800 px-3  hover:scale-90"
      >
        Home{" "}
      </Link>
      <span className="text-gray-800 ">/</span>
      <p className="text-blue-500 hover:text-blue-700 hover:scale-90 cursor-pointer">
        {currentPageTitle}
      </p>
    </div>
  );
};

export default Breadcrumb;
