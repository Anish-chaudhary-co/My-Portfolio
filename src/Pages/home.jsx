import React from "react";
import Profile from "../assets/profile.png";

const home = ({ isOn }) => {
  return (
    <>
      <section id="home" className="spotlight h-screen pt-20 p-8 flex gap-50">
        <div className="flex flex-col mt-40 h-0 w-full border gap-8">
          <span className=" text-6xl font-bold">
            <h1 className="flex">
              Hi,I'm <p className="text-purple-500"> Anish </p>,
            </h1>
            <h1>a Frontend developer</h1>
          </span>
          <p>
            I build web apps with MySql,React and Node.js with clean code and
            simple interface.
          </p>
          <div
            className={`flex gap-4 ${isOn} ? "border border-white" : "border border-black"`}
          >
            <a
              href="#projects"
              className="px-10 py-2 border border-gray-300 rounded-3xl bg-purple-500"
            >
              View my projects
            </a>
            <a
              href="#contact"
              className="px-10 py-2 border border-gray-300 rounded-3xl bg-purple-500"
            >
              Get in touch
            </a>
          </div>
        </div>
        <div className="h-[500px] w-[600px] rounded-3xl overflow-hidden">
          <img
            src={Profile}
            alt="img"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </section>
    </>
  );
};

export default home;
