import React from "react";
import Profile from "../assets/profile.png";

const home = ({ isOn }) => {
  return (
    <>
      <section
        id="home"
        className="spotlight border min-h-screen p-10 md:pl-50 md:pr-50 md:pt-20 mt-20 md:mt-10 flex flex-col md:flex-row gap-6 md:gap-50"
      >
        <div className="px-1 py-1 mt-5 md:mt-20 md:h-[500px] md:w-[600px] border rounded-4xl border-indigo-500/50 overflow-hidden transition-transform duration-400 ease-in-out hover:scale-110">
          <img
            src={Profile}
            alt="img"
            className="h-full w-full object-cover object-center rounded-4xl"
          />
        </div>
        <div className="flex flex-col mt-20 md:mt-40 w-full gap-8">
          <span className=" text-4xl md:text-6xl font-bold">
            <h1 className="flex transition-transform duration-400 ease-in-out hover:scale-110">
              Hi,I'm <p className="text-purple-500"> Anish,</p>
            </h1>
            <h1 className="transition-transform duration-400 ease-in-out hover:scale-110">
              a Frontend developer
            </h1>
          </span>
          <p className="text-justify transition-transform duration-400 ease-in-out hover:scale-110">
            I'm a Frontend Developer passionate about building modern,
            responsive, and interactive web experiences. I turn ideas into
            reality through clean code, creative design, and continuous
            learning. I believe in pushing boundaries, embracing challenges, and
            getting better with every project I build.
          </p>
          <div
            className={`flex justify-between md:justify-start gap-4 px-4 md:px-10  ${isOn} ? "border border-white" : "border border-black"`}
          >
            <a
              href="#projects"
              className="px-3 md:px-10 py-2 border border-gray-300 rounded-3xl bg-purple-500 transition-transform duration-400 ease-in-out hover:scale-110"
            >
              View my projects
            </a>
            <a
              href="#contact"
              className="px-3 md:px-10 py-2 border border-gray-300 rounded-3xl bg-purple-500 transition-transform duration-400 ease-in-out hover:scale-110"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default home;
