import React from "react";
import image1 from "../assets/image.png";
import image2 from "../assets/myntra-clone.png";
import image3 from "../assets/movie-search.png";
import image4 from "../assets/iecpa.png";
const Project = () =>{
    const projects = [
        {
            title: "International ECP Association",
            techstack: ["Angular" , "Bootstrap"],
            description: "A responsive web application that provides information about the International ECP Association, including its mission, events, and resources.",
            githubLink: "https://github.com/Himanshi1312/iecpa-frontend",
            projectLink: "https://iecpa-front.kadamstag.xyz/",
            image: image4,
        },
        {
            title: "Myntra Clone",
            techstack: ["React" ,"Tailwind CSS"],
            description: "A responsive e-commerce website that mimics the design and functionality of Myntra. It features product listings, a shopping cart, and a checkout process.",
            githubLink: "https://github.com/Himanshi1312/Myntra-Clon-",
            projectLink: "http://127.0.0.1:5500/Myntra-Clone-main/myntra.html",
            image: image2,
        },
        {
            title: "Movie Search Web Application",
            techstack: ["React", "TMDB API"],
            description: "A web application that allows users to search for movies and view details about them.",
            githubLink: "https://github.com/Himanshi1312/Movie-Search-App",
            projectLink: "http://127.0.0.1:5500/Movie-Search-App-main/moviesearch.html",
            image: image3,
        },
         {
            title: "Weather Web Application",
            techstack: ["React" , "OpenWeatherMap API", "Tailwind CSS"],
            description: "A responsive web application that provides real-time weather information for any location. Users can search for cities and view current weather conditions, forecasts, and other relevant data.",
            githubLink: "https://github.com/Himanshi1312/Weather",
            projectLink: "http://127.0.0.1:5500/Weather-main/weather.html",
            image: image1,
        },

    ]
    return(
         <section className="bg-[#08101b] text-white px-6 lg:px-20 py-28">
      
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col items-center mb-24">
          
          <h2 className="text-5xl md:text-6xl font-bold">
            Projects
          </h2>

          <div className="w-[2px] h-16 bg-[#ff6b57] mt-6 relative">
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#ff6b57]"></span>
          </div>
        </div>

        {/* Projects */}
        <div className="space-y-32">

          {projects.map((project, index) => (
            <div
              key={index}
              className={`
                grid lg:grid-cols-2 gap-16 items-center
                ${index % 2 !== 0 ? "lg:grid-flow-dense" : ""}
              `}
            >
              
              {/* LEFT CONTENT */}
              <div
                className={`
                  space-y-6
                  ${index % 2 !== 0 ? "lg:col-start-2" : ""}
                `}
              >
                
                {/* Title */}
                <h3 className="text-4xl font-bold">
                  {project.title}
                </h3>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-3">
                  {project.techstack.map((item, i) => (
                    <span
                      key={i}
                      className="
                        px-4 py-2
                        rounded-full
                        bg-white/5
                        border border-white/10
                        text-sm
                        text-gray-300
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="text-gray-400 leading-8 text-lg max-w-xl">
                  {project.description}
                </p>

                {/* Buttons */}
                <div className="flex items-center gap-6 pt-4">

                  <button
                    className="
                      px-7 py-3
                      bg-[#ff6b57]
                      rounded-lg
                      font-medium
                      hover:scale-105
                      transition duration-300
                    "
                    onClick={() => window.open(project.githubLink, "_blank")}
                  >
                    View Github
                  </button>

                  <button
                    className="
                      flex items-center gap-2
                      text-white
                      border-b border-[#ff6b57]
                      pb-1
                      hover:text-[#ff6b57]
                      transition duration-300
                    " onClick={() => window.open(project.projectLink, "_blank")}
                  >
                    View Project ↗
                  </button>

                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div
                className={`
                  relative group
                  ${index % 2 !== 0 ? "lg:col-start-1" : ""}
                `}
              >

                {/* Border Frame */}
                <div className="
                  absolute -right-5 -bottom-5
                  w-full h-full
                  border border-[#ff6b57]/20
                "></div>

                {/* Image */}
                <div className="
                  overflow-hidden
                  rounded-2xl
                  border border-white/10
                  bg-white/5
                ">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="
                      w-full
                      h-[320px]
                      object-cover
                      group-hover:scale-105
                      transition duration-500
                    "
                  />
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    )
}
export default Project;