

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-20 py-6 bg-[#171C2F] border-b border-[#232F49] z-50">

      {/* Logo */}
      <a href="#hero_section">
        <h1 className="text-3xl font-bold text-white tracking-wide hover:text-[#F99F84] transition-all duration-300 hover:translate-1">
          Portfolio.
        </h1>
      </a>

      {/* Navigation Links */}
      <ul className="flex gap-10 text-lg text-white">

        <li>
          <a
            href="#hero_section"
            className="text-2xl hover:text-[#F99F84] hover:underline underline-offset-8 decoration-2 transition-all duration-300"
          >
            Home
          </a>
        </li>

        <li>
          <a
            href="#about_me"
            className="text-2xl hover:text-[#F99F84] hover:underline underline-offset-8 decoration-2 transition-all duration-300"
          >
            About
          </a>
        </li>

        <li>
          <a
            href="#skills"
            className="text-2xl hover:text-[#F99F84] hover:underline underline-offset-8 decoration-2 transition-all duration-300"
          >
            Skills
          </a>
        </li>

        <li>
          <a
            href="#services"
            className="text-2xl hover:text-[#F99F84] hover:underline underline-offset-8 decoration-2 transition-all duration-300"
          >
            Services
          </a>
        </li>

        <li>
          <a
            href="#projects"
            className="text-2xl hover:text-[#F99F84] hover:underline underline-offset-8 decoration-2 transition-all duration-300"
          >
            Projects
          </a>
        </li>

        <li>
          <a
            href="#contact"
            className="text-2xl hover:text-[#F99F84] hover:underline underline-offset-8 decoration-2 transition-all duration-300"
          >
            Contact
          </a>
        </li>

      </ul>

      {/* Social Links */}
      <div className="p-1">
        <ul className="flex gap-5 text-white">

          {/* Facebook */}
          <li>
            <a
              href="https://www.facebook.com/profile.php?id=61595386224999"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="dock-icon block"><img
                src="/facebook.png"
                alt="Facebook"
                className="w-10 rounded-full object-cover"/>
            </a>
          </li>

          {/* LinkedIn */}
          <li>
            <a href="https://www.linkedin.com/in/abdullah-aqib-2a56a6450/" target="_blank" rel="noopener noreferrer"
              aria-label="LinkedIn" className="dock-icon block">
              <img
                src="/linked_in.png"
                alt="LinkedIn"
                className="w-10 rounded-full object-cover"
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
                className="w-10 rounded-full object-cover"
              />
            </a>
          </li>

        </ul>
      </div>

    </nav>
  );
}

export default Navbar;
