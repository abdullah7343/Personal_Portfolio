
function ShimmerButton({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`relative isolate inline-flex items-center justify-center overflow-hidden
        rounded-full px-8 py-4
        text-white shadow-2xl transition-transform duration-300 hover:scale-105 
        active:scale-95 before:absolute before:-inset-full before:-z-10 
        before:animate-[spin_3s_linear_infinite] 
        before:bg-[conic-gradient(from_0deg,transparent_0deg,transparent_280deg,#ffffff_320deg,#BAFDC5_340deg,transparent_360deg)] 
        after:absolute after:inset-[1.5px] after:-z-10 after:rounded-full after:bg-[#000000] ${className}`}
    >
      <span className="relative z-10 text-sm font-medium tracking-tight lg:text-lg">
        {children}
      </span>
    </button>
  );
}

export default ShimmerButton;
