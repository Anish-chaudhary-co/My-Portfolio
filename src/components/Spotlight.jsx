import { use } from "react";
import { useEffect, useState, useRef } from "react";

const Spotlight = () => {
  //   useEffect(() => {
  //     window.addEventListener("mousemove", (e) => {
  //       //   console.log(e.clientX);
  //       //   console.log(e.clientY);

  //       const port = document.getElementById("portfolio");
  //       const rect = port.getBoundingClientRect();
  //       console.log("top : ", rect.top + window.scrollY);
  //       console.log("bottom : ", rect.bottom + window.scrollY);

  //       if (e.clientX < rect.left) {
  //         console.log("mouse is on left side");
  //       }
  //       if (e.clientX > rect.right) {
  //         console.log("mouse is on right side");
  //       }
  //     });
  //   }, []);

  const bodRef = useRef(null);

  return (
    <div>
      <div>Spotlight</div>
    </div>
  );
};

export default Spotlight;
