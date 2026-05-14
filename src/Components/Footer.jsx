import React from "react";
import { FaGithub , FaLinkedin , FaEnvelope } from "react-icons/fa";

const Footer = () =>{
    return(
      <footer className="bg-[#071522] text-white px-2 md:px-10 py-5">
      <div className="max-w-6xl mx-auto">

        {/* Bottom Footer */}
        <div className="border-t border-[#13293d] mt-16 pt-8 text-center">
          <h3 className="text-xl font-semibold mb-2">
            Himanshi Bhatt
          </h3>

          <p className="text-gray-400 text-sm mb-6">
            Designed with love, all rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex justify-center gap-5">
            <a
              href="mailto:himanshibhatt1312@gmail.com"
              className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center hover:bg-[#ff6b57] hover:border-[#ff6b57] transition-all duration-300"
            >
              <FaEnvelope />
            </a>

            <a
              href="https://github.com/Himanshi1312"
              className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center hover:bg-[#ff6b57] hover:border-[#ff6b57] transition-all duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/himanshi-bhatt-b05098307"
              className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center hover:bg-[#ff6b57] hover:border-[#ff6b57] transition-all duration-300"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>
    </footer>
    )
}

export default Footer;