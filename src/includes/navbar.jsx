import { useState } from "react";
import ToggleBtn from "../components/toggleBtn";

const topic = ["Projects", "Skills", "About", "Contact"];

const navbar = ({ isOn, handleToggle }) => {
  const [open, setOpen] = useState(true);
  const mobileNav = () => {
    setOpen(!open);
    console.log(open);
  };
  return (
    <>
      <div className="hidden w-full h-20 px-30 md:flex justify-between items-center shadow-indigo-500/50 shadow-lg">
        <div>Anish chaudhary</div>

        <ul className="md:flex gap-10 cursor-pointer">
          {topic.map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
        </ul>

        <div>
          <a
            href="#contact"
            className="px-10 text-xl font-semibold bg-purple-500 rounded-2xl"
          >
            Let's talk
          </a>
        </div>
        <ToggleBtn isOn={isOn} handleToggle={handleToggle} />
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
