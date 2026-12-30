import React from "react";
// import { FaGithub, FaLinkedin, FaEnvelope } from "react-irons/fa";

const footer = () => {
  const date = new Date();
  const year = date.getFullYear();
  return (
    <div className="w-full border mt-20 text-center">
      <div>&copy; {year} Anish Chaudhary.All rights reserved.</div>
    </div>
  );
};

export default footer;
