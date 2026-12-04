
function Navbar() {
  return (
    <nav 
      className="fixed top-0 left-0 w-full flex flex-wrap lg:flex-nowrap justify-between items-center px-4 sm:px-6 md:px-8 lg:px-10 xl:px-20 py-4 lg:py-6 bg-[#171C2F] border-b border-[#232F49] z-50">

      {/* Logo */}
      <a href="#hero_section">
        <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-wide hover:text-[#F99F84] transition-all duration-300 hover:translate-1">
          Portfolio.
        </h1>
      </a>

      {/* Navigation Links */}
      <ul className="flex flex-nowrap whitespace-nowrap justify-center items-center gap-x-2 sm:gap-x-3 md:gap-x-5 xl:gap-x-10 text-xs
               sm:text-sm md:text-base lg:text-lg text-white order-3 w-full min-w-0 lg:order-none lg:w-auto">
        <li>
          <a href="#hero_section"
            className="inline-block text-base md:text-lg lg:text-xl xl:text-2xl hover:text-[#F99F84] hover:underline underline-offset-8 decoration-2 transform hover:scale-110 transition-all duration-300 ease-in-out">
            Home
          </a>
        </li>

        <li>
          <a href="#about_me"
            className="inline-block text-base md:text-lg lg:text-xl xl:text-2xl hover:text-[#F99F84] hover:underline underline-offset-8 decoration-2 transform hover:scale-110 transition-all duration-300 ease-in-out">
            About
          </a>
        </li>

        <li>
          <a href="#skills"
            className="inline-block text-base md:text-lg lg:text-xl xl:text-2xl hover:text-[#F99F84] hover:underline underline-offset-8 decoration-2 transform hover:scale-110 transition-all duration-300 ease-in-out">
            Skills
          </a>
        </li>

        <li>
          <a href="#services"
            className="inline-block text-base md:text-lg lg:text-xl xl:text-2xl hover:text-[#F99F84] hover:underline underline-offset-8 decoration-2 transform hover:scale-110 transition-all duration-300 ease-in-out">
            Services
          </a>
        </li>

        <li>
          <a href="#projects"
            className="inline-block text-base md:text-lg lg:text-xl xl:text-2xl hover:text-[#F99F84] hover:underline underline-offset-8 decoration-2 transform hover:scale-110 transition-all duration-300 ease-in-out">
            Projects
          </a>
        </li>

        <li>
          <a href="#contact"
            className="inline-block text-base md:text-lg lg:text-xl xl:text-2xl hover:text-[#F99F84] hover:underline underline-offset-8 decoration-2 transform hover:scale-110 transition-all duration-300 ease-in-out">
            Contact
          </a>
        </li>

      </ul>

      {/* Social Links */}
      <div className="p-1 order-2 lg:order-none">
        <ul className="flex items-center gap-3 sm:gap-4 lg:gap-5 text-white">

          {/* Facebook */}
          <li>
            <a
              href="https://www.facebook.com/profile.php?id=61595386224999"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="dock-icon block"
            >
              <img
                src="/facebook.png"
                alt="Facebook"
                className="w-7 sm:w-8 md:w-9 lg:w-10 rounded-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </a>
          </li>

          {/* LinkedIn */}
          <li>
            <a
              href="https://www.linkedin.com/in/abdullah-aqib-2a56a6450/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="dock-icon block"
            >
              <img
                src="/linked_in.png"
                alt="LinkedIn"
                className="w-7 sm:w-8 md:w-9 lg:w-10 rounded-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </a>
          </li>

          {/* GitHub */}
          <li>
            <a
              href="https://github.com/abdullah7343"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="dock-icon block"
            >
              <img
                src="/Git.jpeg"
                alt="GitHub"
                className="w-7 sm:w-8 md:w-9 lg:w-10 rounded-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </a>
          </li>

        </ul>
      </div>

    </nav>
  );
}

export default Navbar;
