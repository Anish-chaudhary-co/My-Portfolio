import React from "react";
import {
  FaLinkedin,
  FaEnvelope,
  FaGithub,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaUser,
  FaComment,
} from "react-icons/fa";

const contact = ({ isOn }) => {
  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center gap-4 min-h-screen p-10"
    >
      <div className="flex flex-col md:flex-row gap-10 md:gap-50">
        <div>
          <p>Get in Touch</p>
          <p className="text-6xl md:text-7xl font-bold">Let's talk</p>
          <p className="text-6xl md:text-7xl font-bold text-purple-500">
            Contact
          </p>
          <p>Have a question or a project in mind? Feel free to reach out.</p>
          <p>I'd love to hear from you!</p>
          <div className="flex flex-col md:flex-row gap-8 mt-6">
            <div className="flex  p-2 rounded-xl bg-purple-500 transition-transform duration-300 hover:scale-120">
              <div className="flex items-center gap-4">
                <p className="h-10 w-10 bg-amber-300 text-white flex items-center justify-center border rounded-full">
                  <FaMapMarkerAlt size={30} />
                </p>
                <div className="text-slate-200">
                  <p className="font-semibold">Location</p>
                  <p>Nepal,Chitwan</p>
                </div>
              </div>
            </div>
            <div className=" border p-2 rounded-xl bg-purple-500 transition-transform duration-300 hover:scale-120">
              <div className="flex items-center gap-4">
                <p className="h-10 w-10 bg-amber-300 text-white flex items-center justify-center border rounded-full">
                  <FaEnvelope size={30} />
                </p>
                <div className="text-slate-200">
                  <p className="font-semibold">Email</p>
                  <p>anishuna777@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-10 mt-10">
            <a
              href="https://github.com/Anish-chaudhary-co"
              title="Github"
              className="px-2 py-2 border text-white bg-purple-500  rounded-full transform transition-transform duration-300 hover:scale-110"
            >
              <FaGithub size={30} />
            </a>
            <a
              href=""
              title="Linkedin"
              className="px-2 py-2 border text-white bg-purple-500  rounded-full transform transition-transform duration-300 hover:scale-110"
            >
              <FaLinkedin size={30} />
            </a>
            <a
              href=""
              title="Email"
              className="px-2 py-2 border text-white bg-purple-500  rounded-full transform transition-transform duration-300 hover:scale-110"
            >
              <FaEnvelope size={30} />
            </a>
          </div>
        </div>

        <div className="border p-6 rounded-2xl">
          <form action="" className="flex flex-col relative gap-4">
            <div className="flex flex-col gap-1 text-slate-500">
              <FaUser size={20} />
              <input
                type="text"
                placeholder="Name"
                className="border md:w-97 py-2 px-2 rounded-lg"
              />
            </div>
            <div className="flex flex-col gap-1 text-slate-500">
              <FaEnvelope size={20} />
              <input
                type="email"
                placeholder="Email"
                className="border md:w-97 py-2 px-2 rounded-lg"
              />
            </div>
            <div className="flex flex-col gap-4 text-slate-500">
              <FaComment size={20} />

              <textarea
                placeholder="Message"
                className="border md:w-97 h-40 p-2 rounded-lg"
              />
            </div>
            <button
              type="submit"
              className="py-2 px-2 font-bold bg-purple-500 text-white rounded-2xl flex items-center justify-center gap-4 hover:bg-purple-800"
            >
              <FaPaperPlane />
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default contact;
