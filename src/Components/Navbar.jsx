
import { Link } from "react-router-dom";

const Navbar = () =>{
    return(
     <nav className="fixed top-0 left-0 w-full z-50 bg-[#08101b]/80 backdrop-blur-md border-b border-white/10">
  <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
    
    {/* Logo */}
    <h1 className="text-2xl font-bold text-white cursor-pointer tracking-wide">
      Himanshi Bhatt
    </h1>

    {/* Nav Links */}
    <ul className="hidden md:flex items-center gap-10 text-gray-300 font-medium">
      <li className="relative group cursor-pointer">
        <Link to="/" className="hover:text-white transition duration-300">
          Home
        </Link>
        <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#ff6b57] transition-all duration-300 group-hover:w-full"></span>
      </li>

      <li className="relative group cursor-pointer">
        <Link to="/about" className="hover:text-white transition duration-300">
          About
        </Link>
        <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#ff6b57] transition-all duration-300 group-hover:w-full"></span>
      </li>

      <li className="relative group cursor-pointer">
        <Link to="/skills" className="hover:text-white transition duration-300">
          Skills
        </Link>
        <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#ff6b57] transition-all duration-300 group-hover:w-full"></span>
      </li>

      <li className="relative group cursor-pointer">
        <Link to="/projects" className="hover:text-white transition duration-300">
          Projects
        </Link>
        <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#ff6b57] transition-all duration-300 group-hover:w-full"></span>
      </li>

      <li className="relative group cursor-pointer">
        <Link to="/experience" className="hover:text-white transition duration-300">
          Experience
        </Link>
        <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#ff6b57] transition-all duration-300 group-hover:w-full"></span>
      </li>



      <li className="relative group cursor-pointer">
        <Link to="/contact" className="hover:text-white transition duration-300">
          Contact
        </Link>
        <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#ff6b57] transition-all duration-300 group-hover:w-full"></span>
      </li>
    </ul>

  </div>
</nav>
    )
}
export default Navbar;