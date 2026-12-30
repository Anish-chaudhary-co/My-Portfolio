import "./App.css";
import { useState } from "react";

import Navbar from "./includes/navbar";
import Home from "./Pages/home";
import Project from "./Pages/project";
import About from "./Pages/about";
import Skills from "./Pages/skills";
import Blogs from "./Pages/Blogs";
import Contact from "./Pages/contact";
import Footer from "./includes/footer";

// import Spotlight from "./components/Spotlight";
// import { AppRoutes } from "./routes/AppRoutes";

function App() {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn(!isOn);
    ``;
  };

  return (
    <>
      <div
        id="portfolio"
        className={`${isOn ? "bg-black text-white" : "bg-white text-black"}`}
      >
        <Navbar isOn={isOn} handleToggle={handleToggle} />
        {/* <Spotlight isOn={isOn}> */}
        <main className="flex flex-col gap-10 relative">
          <Home isOn={isOn} />
          <Project isOn={isOn} />
          <About isOn={isOn} />
          <Skills isOn={isOn} />
          <Contact isOn={isOn} />
          <a
            href="#home"
            className={`fixed bottom-10 right-10 px-10 py-10 rounded-full ${isOn ? "bg-white text-black" : "bg-white"}`}
          >
            UP
          </a>
        </main>
        <Footer />
        {/* </Spotlight> */}
      </div>
    </>
  );
}

export default App;
