import React from "react";
import { useRef, useState } from "react";

const home = () => {
  return (
    <section id="home" className=" bg-gray-400 text-white p-10 flex gap-50">
      <div className="flex flex-col gap-4">
        <h1 className="text-5xl font-bold">Hi,I'm Anish chaudhary,</h1>
        <h1 className="text-5xl font-bold">a Frontend developer</h1>
        <p>
          I build web apps with MySql,React and Node.js with clean code and
          simple interface.
        </p>
        <div className="flex gap-4">
          <a href="#projects" className="px-10 py-2 border rounded-3xl">
            View my projects
          </a>
          <a href="#contact" className="px-10 py-2 border rounded-3xl">
            Contact me
          </a>
        </div>
      </div>
      <div className="h-80 w-80 rounded-full border">Image</div>
    </section>
  );
};

export default home;
