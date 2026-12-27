import { useEffect, useState } from "react";

const toggleBtn = ({ isOn, handleToggle }) => {
  return (
    <button
      onClick={handleToggle}
      className={`w-15 h-5 border rounded-3xl flex items-center transition-colors duration-300 ${isOn ? "bg-white" : "bg-gray-300"}`}
    >
      <div
        className={`h-3 w-3 m-1 rounded-full transform transition-transform duration-300 ${isOn ? "translate-x-9 bg-gray-600" : "translate-x-0 bg-gray-800"} `}
      ></div>
    </button>
  );
};

export default toggleBtn;
