import profileImg from "../assets/WhatsApp Image 2026-03-18 at 11.26.10 AM.jpeg";
import { FaHtml5 } from "react-icons/fa6";
import { FaCss3Alt } from "react-icons/fa";
import { RiJavascriptLine } from "react-icons/ri";
import { FaJava } from "react-icons/fa";
import { FaAngular } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { TbBrandReactNative } from "react-icons/tb";
import { SiTailwindcss } from "react-icons/si";
import { FaGithub } from "react-icons/fa6";
import { FaSquareGitlab } from "react-icons/fa6";
const Hero = () =>{
    return(
         <section className="min-h-screen bg-[#08101b] text-white flex items-center justify-center px-6 lg:px-20 overflow-hidden">
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-14 items-center">
        
        {/* LEFT CONTENT */}
        <div className="space-y-7 z-10">
          
          {/* Small Intro */}
          {/* <div className="flex items-center gap-4">
            <div className="w-14 h-[2px] bg-[#ff6b57]"></div>

            <h3 className="text-2xl md:text-3xl font-semibold">
              Hello<span className="text-[#ff6b57]">.</span>
            </h3
          </div> */}

          {/* Name */}
          <h2 className="text-3xl md:text-5xl font-light text-gray-300">
            I'm{" "}
            <span className="text-white font-semibold">
              Himanshi Bhatt
            </span>
          </h2>

          {/* Role */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Software <br />
            Developer
          </h1>

          {/* Description */}
          <p className="text-gray-400 text-lg leading-8 max-w-xl">
            Passionate software developer focused on building
            modern, responsive and user-friendly web &
            mobile applications using React, React Native
            and Tailwind CSS.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 pt-4">
            
            {/* <button className="px-8 py-4 bg-[#ff6b57] rounded-xl font-semibold hover:scale-105 transition duration-300 hover:shadow-[0_0_30px_rgba(255,107,87,0.45)]">
              Got a project?
            </button> */}
          <a href="https://drive.google.com/file/d/1DwJnWijPmrAaSazBi68xjvuDp8LVRnHa/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
            <button className="px-8 py-4 border border-[#ff6b57] rounded-xl font-semibold hover:bg-[#ff6b57] transition duration-300">
              My Resume
            </button> 
             </a>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="relative flex justify-center items-center">
          
          {/* Glow Circle */}
          <div className="absolute w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-full border-[18px] border-[#ff6b57]/80 blur-[1px]"></div>

          {/* Glow Effect */}
          <div className="absolute w-[450px] h-[450px] rounded-full blur-3xl"></div>

          {/* Profile Image */}
          <img
            src={profileImg}
            alt="profile"
            className="relative z-10 w-[340px] h-[340px] md:w-[430px] md:h-[430px] rounded-full object-cover object-top drop-shadow-[0_0_35px_rgba(255,107,87,0.35)]"
          />

          {/* Decorative Arrow Left */}
          <div className="absolute left-0 top-1/2 text-[#ff6b57]/40 text-8xl font-thin hidden lg:block">
            &lt;
          </div>

          {/* Decorative Arrow Right */}
          <div className="absolute right-0 top-1/2 text-[#ff6b57]/40 text-8xl font-thin hidden lg:block">
            &gt;
          </div>
        </div>
      </div>

      {/* TECH STACK BAR */}
      <div className="absolute bottom-0 left-0 w-full border-t border-white/5 bg-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 lg:px-20 py-6 overflow-x-auto">
          <div className="flex items-center justify-between min-w-[900px] text-gray-500 text-lg font-medium">
            <FaHtml5 />
            <span>HTML5</span>
            <FaCss3Alt />
            <span>CSS3</span>
            <RiJavascriptLine />
            <span>JavaScript</span>
            <FaJava />
            <span>Java</span>
            <FaAngular />
            <span>Angular</span>
            <FaReact />
            <span>React</span>
            <TbBrandReactNative />
            <span>React Native</span>
            <SiTailwindcss />
            <span>Tailwind CSS</span>
            <FaGithub />
            <span>Git</span>
            <FaSquareGitlab />
            <span>GitLab</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;