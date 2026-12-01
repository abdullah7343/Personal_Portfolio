
function ScrollVelocity({
  children,
  direction = 1,
  duration = 40,
  className = "",
}) {
  return (
    <div className="w-full overflow-hidden">

      <div
        className={`velocity-track ${
          direction === 1
            ? "velocity-right"
            : "velocity-left"
        }`}
        style={{ "--velocity-duration": `${duration}s` }}
      >

        {/* ORIGINAL CARDS */}

        <div className={`velocity-group ${className}`}>
          {children}
        </div>

        {/* DUPLICATE CARDS */}

        <div className={`velocity-group ${className}`} aria-hidden="true">
          {children}
        </div>

      </div>

    </div>
  );
}

export default ScrollVelocity;
