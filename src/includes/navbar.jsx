import { useState } from "react";
import ToggleBtn from "../components/toggleBtn";

const topic = ["Home", "Projects", "Skills", "Blogs", "Contact"];

const navbar = ({ isOn, handleToggle }) => {
  const [open, setOpen] = useState(true);
  const mobileNav = () => {
    setOpen(!open);
    console.log(open);
  };
  return (
    <>
      <div
        className={`hidden w-full h-20 fixed z-50 px-50 md:flex justify-between items-center border-b border-slate-200 shadow-indigo-500/50 shadow-lg ${isOn ? "bg-black" : "bg-white"}`}
      >
        <div className="font-bold text-2xl text-purple-500">Anish </div>

        <ul className="md:flex gap-10 cursor-pointer">
          {topic.map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
        </ul>

        <div className="flex gap-4 items-center">
          <ToggleBtn isOn={isOn} handleToggle={handleToggle} />
          <a
            href="#contact"
            className="px-10 text-xl bg-purple-500 rounded-2xl"
          >
            Hire me
          </a>
        </div>
      </div>

      {/* mobile */}
      <div className="md:hidden w-full h-20 bg-amber-100 border absolute top-0">
        <button onClick={mobileNav} className="">
          ☰
        </button>
        <ul
          className={`flex flex-col gap-10 cursor-pointer border relative top-14 z-50 h-screen w-40 items-center pt-10 transform translate-transform duration-300 ease-in-out ${open ? "-translate-x-full" : "translate-x-0"}`}
        >
          {topic.map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default navbar;
