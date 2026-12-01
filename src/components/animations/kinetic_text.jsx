
import { useState } from "react";

function KineticText({ text, className = "" }) {
  const [letterStyles, setLetterStyles] = useState([]);

  const handleMouseMove = (e) => {
    const letters = e.currentTarget.querySelectorAll(".kinetic-letter");
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const styles = Array.from(letters).map((letter) => {
      const rect = letter.getBoundingClientRect();

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distance = Math.sqrt(
        (mouseX - centerX) ** 2 + (mouseY - centerY) ** 2
      );

      const maxDistance = 100;
      const strength = Math.max(0, 1 - distance / maxDistance);

      return {
        transform: `translateY(${-strength * 12}px) scale(${1 + strength * 0.35})`,
        fontWeight: strength > 0.4 ? 900 : 700,
      };
    });

    setLetterStyles(styles);
  };

  const resetAnimation = () => {
    setLetterStyles([]);
  };

  return (
    <span
      className={`inline-flex flex-wrap ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetAnimation}
    >
      {text.split("").map((letter, index) => (
        <span
          key={index}
          className="kinetic-letter inline-block"
          style={letterStyles[index] || {}}
        >
          {letter === " " ? "\u00A0" : letter}
        </span>
      ))}
    </span>
  );
}

export default KineticText;
