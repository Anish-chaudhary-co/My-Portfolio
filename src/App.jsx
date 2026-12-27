import "./App.css";

import Navbar from "./includes/navbar";
import Home from "./Pages/home";
import Project from "./Pages/project";
import About from "./Pages/about";
import Skills from "./Pages/skills";
import Contact from "./Pages/contact";
import Footer from "./includes/footer";

function App() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Home />
        <Project />
        <About />
        <Skills />
        <Contact />
        <a
          href="#home"
          className="fixed bottom-10 right-10 bg-white px-10 py-10 rounded-full"
        >
          UP
        </a>
      </main>
      <Footer />
    </>
  );
}

export default App;
