import { useRef, useEffect } from "react";

const Spotlight = ({
  isOn,
  children,
  className = "p-6 md:p-20",
  color = "rgba(174, 172, 255, 1)",
  background = isOn ? "black" : "white",
  radius = 150,
}) => {
  const frameRef = useRef(null);

  const handleMove = (e) => {
    const element = e.currentTarget;
    const rect = element.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      element.style.setProperty("--mouse-x", `${x}px`);
      element.style.setProperty("--mouse-y", `${y}px`);
      frameRef.current = null;
    });
  };

  const handleLeave = (e) => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    e.currentTarget.style.removeProperty("--mouse-x");
    e.currentTarget.style.removeProperty("--mouse-y");
  };

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        backgroundColor: background,
        backgroundImage: `radial-gradient(
          circle ${radius}px at var(--mouse-x, 50%) var(--mouse-y, 50%),
          ${color},
          transparent 50%
        )`,
      }}
    >
      {children}
    </div>
  );
};

export default Spotlight;
