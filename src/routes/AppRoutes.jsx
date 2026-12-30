import React from "react";
import { Routes, Route } from "react-router-dom";
import MainRoutes from "./MainRoutes";
import Home from "../Pages/home";
import Project from "../Pages/project";
import About from "../Pages/about";
import Skills from "../Pages/skills";
import Contact from "../Pages/contact";

export const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<MainRoutes />}>
          <Route path="home" element={<Home />} />
          <Route path="projects" element={<Project />} />
          <Route path="about" element={<About />} />
          <Route path="skills" element={<Skills />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </div>
  );
};
