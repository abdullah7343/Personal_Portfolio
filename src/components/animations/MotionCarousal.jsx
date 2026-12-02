
import { useState } from "react";

function MotionCarousel({ slides = [], loop = true }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === slides.length - 1
        ? loop ? 0 : prev
        : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0
        ? loop ? slides.length - 1 : 0
        : prev - 1
    );
  };

  if (!slides.length) return null;

  const getIndex = (offset) => {
    return (currentIndex + offset + slides.length) % slides.length;
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto py-12">

      {/* CAROUSEL */}
      <div className="relative h-[430px] flex items-center justify-center overflow-hidden">

        {slides.map((slide, index) => {
          const position =
            ((index - currentIndex + slides.length + 1) %
              slides.length) - 1;

          const isCenter = position === 0;
          const isSide = Math.abs(position) === 1;
          const isVisible = isCenter || isSide;

          return (
            <div
              key={index}
              className="absolute w-[65%] max-w-[550px] transition-all duration-700 ease-in-out"
              style={{
                transform: `translateX(${position * 75}%) scale(${isCenter ? 1 : 0.78})`,
                opacity: isCenter ? 1 : isSide ? 0.55 : 0,
                filter: isCenter ? "blur(0px)" : "blur(2px)",
                zIndex: isCenter ? 10 : 5,
                pointerEvents: isCenter ? "auto" : "none",
              }}
            >
              <div className="min-h-[300px]">
                {slide}
              </div>
            </div>
          );
        })}

      </div>

      {/* PREVIOUS BUTTON */}
      <button
        onClick={prevSlide}
        aria-label="Previous service"
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#F99F84] text-white w-11 h-11 rounded-full transition-transform  duration-300 hover:scale-110 z-20"
      >
        &#10094;
      </button>

      {/* NEXT BUTTON */}
      <button
        onClick={nextSlide}
        aria-label="Next service"
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#F99F84] text-white w-11 h-11 rounded-full transition-transform  duration-300 hover:scale-110 z-20"
      >
        &#10095;
      </button>

      {/* DOTS */}
      <div className="flex justify-center gap-2 mt-5">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to service ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentIndex === index
                ? "w-7 bg-[#F99F84]"
                : "w-2 bg-gray-400"
            }`}
          />
        ))}
      </div>

    </div>
  );
}

export default MotionCarousel;
