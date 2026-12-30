import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import ToggleBtn from "../components/toggleBtn";

import { FaTimes } from "react-icons/fa";

const topic = ["Home", "Projects", "About", "Skills", "Contact"];

const navbar = ({ isOn, handleToggle }) => {
  const [open, setOpen] = useState(true);
  const mobileNav = () => {
    setOpen(!open);
    console.log(open);
  };

  const [active, setActive] = useState(
    () => window.location.hash.slice(1) || "home",
  );
  useEffect(() => {
    const updateActive = () => {
      let current = "home";

      for (const item of topic) {
        const id = item.toLowerCase();
        const section = document.getElementById(id);

        if (!section) continue;

        if (section.getBoundingClientRect().top <= 81) {
          current = id;
        } else {
          break;
        }
      }

      setActive(current);
    };

    updateActive();

    window.addEventListener("scroll", updateActive);
    window.addEventListener("resize", updateActive);

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <>
      <div
        className={`hidden w-full h-20 fixed z-50 px-50 md:flex justify-between items-center border-b border-slate-200 shadow-indigo-500/50 shadow-lg ${isOn ? "bg-black" : "bg-white"}`}
      >
        <div className="font-bold text-2xl text-purple-500">Anish </div>

        <ul className="md:flex gap-10 cursor-pointer">
          {topic.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="relative group inline-block py-1"
              >
                {item}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-full bg-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center group-focus-visible:scale-x-100 ${active === item.toLowerCase() ? "scale-x-100" : "scale-x-0"}`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex gap-4 items-center">
          <ToggleBtn isOn={isOn} handleToggle={handleToggle} />
          <a
            href="#contact"
            className="px-10 text-xl bg-purple-500 rounded-2xl transition-transform duration-400 ease-in-out hover:scale-110"
          >
            Hire me
          </a>
        </div>
      </div>

      {/* mobile */}
      <div className="md:hidden">
        <div
          className={`flex justify-between fixed z-50 items-center px-4 w-full h-20 border-b shadow-indigo-500/50 shadow-2xl ${isOn ? "bg-black" : "bg-white"}`}
        >
          <p>Anish</p>
          <div className="flex gap-3">
            <button onClick={mobileNav} className="relative text-2xl">
              {open ? "☰" : <FaTimes />}
            </button>
          </div>
        </div>
        <ul
          className={`flex flex-col gap-10 font-bold fixed z-50 h-screen w-40 items-center pt-10 transform translate-transform duration-300 ease-in-out ${open ? "-translate-x-full" : "translate-x-0"} ${isOn ? "text-white bg-slate-800" : "text-black bg-slate-100"}`}
        >
          <ToggleBtn isOn={isOn} handleToggle={handleToggle} />
          {topic.map((item) => (
            <li key={item} onClick={() => setOpen(!open)}>
              <a
                href={`#${item.toLowerCase()}`}
                className="relative group inline-block py-2"
              >
                {item}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-full bg-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center group-focus-visible:scale-x-100 ${active === item.toLowerCase() ? "scale-x-100" : "scale-x-0"}`}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default navbar;
