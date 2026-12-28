import "./App.css";
import { useState } from "react";

import Navbar from "./includes/navbar";
import Home from "./Pages/home";
import Project from "./Pages/project";
import About from "./Pages/about";
import Skills from "./Pages/skills";
import Contact from "./Pages/contact";
import Footer from "./includes/footer";

import Spotlight from "./components/Spotlight";

function App() {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn(!isOn);
  };

  return (
    <>
      <Spotlight />
      <div
        id="portfolio"
        className={`${isOn ? "bg-black text-white" : "bg-white text-black"}`}
      >
        <Navbar isOn={isOn} handleToggle={handleToggle} />
        <main className="relative">
          <Home />
          <Project />
          <About />
          <Skills />
          <Contact />
          <a
            href="#home"
            className={`fixed bottom-10 right-10 px-10 py-10 rounded-full ${isOn ? "bg-black text-white" : "bg-white text-black"}`}
          >
            UP
          </a>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
