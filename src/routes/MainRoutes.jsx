import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../includes/navbar";
import Home from "../Pages/home";
import Project from "../Pages/project";
import About from "../Pages/about";
import Skills from "../Pages/skills";
import Contact from "../Pages/contact";
import Footer from "../includes/footer";

const MainRoutes = () => {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet>
          <Home />
          <Project />
          <About />
          <Skills />
          <Contact />
        </Outlet>
      </main>
      <Footer />
    </div>
  );
};

export default MainRoutes;
