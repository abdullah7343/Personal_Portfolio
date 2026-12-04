
import { useState } from "react";

function FlipCard({ image, title, description, github, live }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="group w-full h-[480px] [perspective:1000px] overflow-hidden"
      onClick={(e) => {
        if (
          window.matchMedia("(hover: none)").matches &&
          !e.target.closest("a")
        ) {
          setIsFlipped((prev) => !prev);
        }
      }}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 ease-in-out [transform-style:preserve-3d] [@media(hover:hover)]:group-hover:[transform:rotateY(180deg)] [will-change:transform] ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >

        {/* Front Side */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl shadow-lg [backface-visibility:hidden]">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />

          <div className="absolute bottom-0 w-full bg-black/70 p-5 text-white">
            <h3 className="text-2xl font-bold">
              {title}
            </h3>
          </div>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center gap-5 p-8 rounded-3xl bg-[#000000] text-white [transform:rotateY(180deg)] [backface-visibility:hidden]">

          <h3 className="text-2xl font-bold">
            {title}
          </h3>

          <p className="leading-relaxed">
            {description}
          </p>

          {/* Project Links */}
          <div className="flex gap-5">

            {/* GitHub */}
            <a
              href="https://github.com/abdullah7343"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#F99F84] transition-colors duration-300"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6"
              >
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.21.43-2.2 1.14-2.97-.11-.28-.5-1.41.11-2.94 0 0 .93-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.22 2.66.11 2.94.71.77 1.14 1.76 1.14 2.97 0 4.27-2.6 5.21-5.08 5.49.4.34.75 1.01.75 2.04v3.04c0 .3.2.65.76.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              GitHub
            </a>

            {/* Live Demo */}
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#F99F84] transition-colors duration-300"
            >
              <span className="text-xl">↗</span>
              Live Demo
            </a>

          </div>
        </div>
      </div>
    </div>
  );
}

export default FlipCard;
