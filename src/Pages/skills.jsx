import React from "react";

const languages = ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"];

const skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen bg-gray-800 text-white p-10 md:pl-50 md:pr-50 flex flex-col gap-4"
    >
      <h1 className="text-bold text-5xl font-bold">Technical Skills</h1>
      <p className="font-semibold">
        Technology I work with and learn continuously.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {languages.map((language) => (
          <div key={language} className="px-30 py-40 border">
            {language}
          </div>
        ))}
      </div>
    </section>
  );
};

export default skills;
