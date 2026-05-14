import { MonitorSmartphone, Smartphone, Database } from "lucide-react";
const About = ()=>{
    return(
       <section className="bg-[#08101b] text-white px-6 lg:px-20 py-24">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-start">
        
        {/* LEFT SIDE */}
        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-5 top-4 h-[85%] w-[2px] bg-[#ff6b57]/40"></div>

          <div className="space-y-14">

            {/* Card 1 */}
            <div className="flex items-start gap-6 relative">
              
              {/* Dot */}
              <div className="absolute left-[14px] top-4 w-3 h-3 rounded-full bg-[#ff6b57]"></div>

              {/* Icon */}
              <div className="min-w-[60px] h-[60px] rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center ml-10">
                <MonitorSmartphone size={28} className="text-[#ff6b57]" />
              </div>

              {/* Content */}
              <div>
                <h3 className="text-2xl font-semibold mb-2">
                  Web Development
                </h3>

                <p className="text-gray-400 leading-7">
                  Creating responsive and modern websites
                  using React, Tailwind CSS and JavaScript.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex items-start gap-6 relative">
              
              <div className="absolute left-[14px] top-4 w-3 h-3 rounded-full bg-[#ff6b57]"></div>

              <div className="min-w-[60px] h-[60px] rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center ml-10">
                <Smartphone size={28} className="text-[#ff6b57]" />
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-2">
                  App Development
                </h3>

                <p className="text-gray-400 leading-7">
                  Building smooth and user-friendly mobile
                  applications with React Native.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex items-start gap-6 relative">
              
              <div className="absolute left-[14px] top-4 w-3 h-3 rounded-full bg-[#ff6b57]"></div>

              <div className="min-w-[60px] h-[60px] rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center ml-10">
                <Database size={28} className="text-[#ff6b57]" />
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-2">
                  Backend & Database
                </h3>

                <p className="text-gray-400 leading-7">
                  Working with APIs, Firebase and MongoDB
                  for scalable application development.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div>

          {/* Heading */}
          <h2 className="text-5xl font-bold mb-8">
            About me
          </h2>

          {/* Description */}
          <p className="text-gray-400 leading-8 text-lg mb-12 max-w-2xl">
            I am a passionate Software Developer Intern focused on
            building responsive web and mobile applications with
            modern technologies like React, React Native and
            Tailwind CSS.

            <br /><br />

            I enjoy creating clean UI designs, solving real-world
            problems and continuously learning new technologies
            to improve my development skills.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8">

            <div>
              <h3 className="text-5xl font-bold text-white">
                10<span className="text-[#ff6b57]">+</span>
              </h3>

              <p className="text-gray-500 mt-3 leading-7">
                Completed <br /> Projects
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-white">
                6<span className="text-[#ff6b57]">+</span>
              </h3>

              <p className="text-gray-500 mt-3 leading-7">
                Months of <br /> Experience
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-white">
                100<span className="text-[#ff6b57]">%</span>
              </h3>

              <p className="text-gray-500 mt-3 leading-7">
                Passion for <br /> Learning
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
    )
}

export default About;