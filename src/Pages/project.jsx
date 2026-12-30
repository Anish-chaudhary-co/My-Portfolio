import React from "react";

const projects = [
  {
    id: 1,
    projectName: "TODO App",
    detail: "This is my project made with full creativity and consistency.",
    language: ["html", "TailwindCSS", "ReactJS", "php", "java", " mongodb"],
    githubLink: "sdfsdf",
    viewLink: "dfsdfsd",
  },
  {
    id: 2,
    projectName: "TODO App",
    detail: "This is my project made with full creativity and consistency.",
    language: ["html", "TailwindCSS", "ReactJS"],
    githubLink: "sdfsdf",
    viewLink: "dfsdfsd",
  },
  {
    id: 3,
    projectName: "TODO App",
    detail: "This is my project made with full creativity and consistency.",
    language: ["html", "TailwindCSS", "ReactJS"],
    githubLink: "sdfsdf",
    viewLink: "dfsdfsd",
  },
  {
    id: 5,
    projectName: "TODO App",
    detail: "This is my project made with full creativity and consistency.",
    language: ["html", "TailwindCSS", "ReactJS"],
    githubLink: "sdfsdf",
    viewLink: "dfsdfsd",
  },
];

const project = () => {
  return (
    <section
      id="projects"
      className="min-h-screen border p-10 md:pl-50 md:pr-50"
    >
      <div>
        <h1 className="text-4xl font-bold">
          <u>Projects</u>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col gap-2 border p-2 rounded-2xl bg-purple-50 transform transition-transform duration-300 hover:scale-110"
            >
              <div className=" h-70 border rounded-2xl">project 1</div>
              <h1 className="text-2xl font-bold">{project.projectName}</h1>
              <p>{project.detail}</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {project.language.map((language) => (
                  <div key={language}>
                    <p className="rounded-3xl text-center bg-indigo-600/60">
                      {language}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 item-center ">
                <a
                  href=""
                  className="bg-purple-500 w-full py-2 rounded-3xl font-bold text-center text-white hover:bg-purple-700"
                >
                  View Live
                </a>
                <a
                  href=""
                  className="bg-purple-500 w-full py-2 rounded-3xl font-bold text-center text-white hover:bg-purple-700"
                >
                  Github
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default project;
