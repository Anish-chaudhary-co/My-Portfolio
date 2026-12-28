import React from "react";
import Profile from "../assets/profile.png";
import { useRef, useState } from "react";

const home = () => {
  const boxRef = useRef(null);

  const handleMouse = (e) => {
    const rect = boxRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    console.log(x, y);

    boxRef.current.style.setProperty("--mouse-x", `${x}px`);
    boxRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <>
      <style>{`
.spotlight {
  --mouse-x: 100%;
  --mouse-y: 100%;

  background: radial-gradient(
    circle 150px at var(--mouse-x) var(--mouse-y),
    rgba(59, 130, 246, 0.35),
    transparent 10%
  ), #111827;
}
      `}</style>
      <section
        ref={boxRef}
        onMouseMove={handleMouse}
        id="home"
        className="spotlight bg-gray-400 text-white p-10 flex gap-50"
      >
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
        <div className="h-80 w-80 rounded-full border overflow-hidden">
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
