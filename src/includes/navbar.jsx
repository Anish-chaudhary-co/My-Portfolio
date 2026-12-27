import Check from "../components/toggleBtn";
const navbar = () => {
  return (
    <>
      <div className="w-full h-20 px-30 flex justify-between items-center">
        <div>Anish chaudhary</div>

        <ul className="flex gap-10 cursor-pointer">
          <li>
            <a href="#home"></a>Home
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <div>
          <a
            href="#contact"
            className="px-10 text-2xl font-semibold bg-purple-500"
          >
            Let's talk
          </a>
        </div>
        <Check />
      </div>
      <hr className="ml-20 mr-20" />
    </>
  );
};

export default navbar;
