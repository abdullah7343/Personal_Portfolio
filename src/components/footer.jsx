import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#171C2F] text-white px-6 py-8">

      <div className="max-w-6xl mx-auto">

        {/* Top Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Logo / Name */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold">
              Abdullah <span className="text-[#F99F84]">Aqib</span>
            </h2>

            <p className="text-gray-300 mt-2 max-w-md">
              Turning ideas into modern, creative and responsive web experiences.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">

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

        </div>


          <div className="flex flex-col sm:flex-row  mt-10">

            <p className="text-gray-400 text-sm text-center">
              © {new Date().getFullYear()} Abdullah Aqib. All rights reserved.
            </p>

          </div>


      </div>

    </footer>
  );
};

export default Footer;