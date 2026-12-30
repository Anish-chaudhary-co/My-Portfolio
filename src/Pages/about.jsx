import React from "react";
import Profile from "../assets/Profile.png";

const about = () => {
  return (
    <section
      id="about"
      className="min-h-screen p-10 md:pl-50 md:pr-50 bg-gray-800 text-white flex flex-col md:flex-row items-center justify-center gap-15"
    >
      <div className="md:h-[30rem] md:w-[60rem] p-2 border rounded-2xl overflow-hidden">
        <img
          src={Profile}
          alt="img"
          className="h-full w-full object-cover object-center rounded-2xl"
        />
      </div>
      <div className="flex flex-col gap-8">
        <h1 className="text-5xl font-bold">-About Me</h1>
        <p>The Developer Behind the Code</p>
        <p>
          Hey! I'm Anish,a passionate Frontend Developer who enjoys bringing
          ideas to life through technology. I specialize in building responsive,
          interactive, and user-friendly web applications using React.js,
          JavaScript, and Tailwind CSS.
        </p>
        <p>
          I believe development is more than writing code. It's about
          understanding problems, creating effective solutions, and delivering
          experiences that make a difference.
        </p>
        <p>
          I'm continuously improving my skills, exploring new technologies, and
          challenging myself through real-world projects. My mindset is simple:
          stay curious, work consistently, embrace challenges, and never stop
          growing.
        </p>
        <button className="w-40 py-1  rounded-3xl bg-purple-500 text-white font-bold">
          Learn More..
        </button>
      </div>
    </section>
  );
};

export default about;
