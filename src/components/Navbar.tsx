import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  FaUser,
  FaCode,
  FaProjectDiagram,
  FaBriefcase,
  FaEnvelope,
  FaLinkedin
} from "react-icons/fa"

import { HiMenu, HiX } from "react-icons/hi"

const navItems = [
  { label: "About", icon: <FaUser />, href: "#about" },
  { label: "Skills", icon: <FaCode />, href: "#skills" },
  { label: "Projects", icon: <FaProjectDiagram />, href: "#projects" },
  { label: "Experience", icon: <FaBriefcase />, href: "#experience" },
  { label: "Contact", icon: <FaEnvelope />, href: "#contact" }
]

const Navbar = () => {

  const [menuOpen,setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full backdrop-blur-xl bg-black/30 border-b border-white/10 z-50">

      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="font-bold text-lg tracking-wide">
          Gangadhar<span className="text-purple-400">.</span>
        </h1>

        {/* Desktop Nav */}

        <div className="hidden md:flex items-center gap-6">

          {navItems.map((item)=>(
            <a
              key={item.label}
              href={item.href}
              className="group relative flex items-center gap-2 text-sm text-gray-300 hover:text-white transition"
            >

              <span className="text-purple-400">
                {item.icon}
              </span>

              {item.label}

              <span
                className="
                absolute
                left-0
                -bottom-1
                w-0
                h-[2px]
                bg-gradient-to-r from-purple-400 to-blue-400
                group-hover:w-full
                transition-all duration-300
                "
              />

            </a>
          ))}

          {/* LinkedIn Icon */}

          <a
            href="https://www.linkedin.com/in/gangadhar-darsi/"
            target="_blank"
            rel="noopener noreferrer"
            className="
            flex items-center justify-center
            w-9 h-9
            rounded-lg
            bg-white/5
            border border-white/10
            hover:border-purple-500
            hover:bg-purple-500/10
            transition
            "
          >
            <FaLinkedin className="text-purple-400"/>
          </a>

        </div>

        {/* Mobile Menu Button */}

        <button
          className="md:hidden text-2xl"
          onClick={()=>setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX/> : <HiMenu/>}
        </button>

      </div>

      {/* Mobile Menu */}

      <AnimatePresence>

        {menuOpen && (

          <motion.div
            initial={{opacity:0,y:-20}}
            animate={{opacity:1,y:0}}
            exit={{opacity:0,y:-20}}
            className="md:hidden bg-black/90 backdrop-blur-xl border-t border-white/10"
          >

            <div className="flex flex-col items-center gap-6 py-6">

              {navItems.map((item)=>(
                <a
                  key={item.label}
                  href={item.href}
                  onClick={()=>setMenuOpen(false)}
                  className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition"
                >

                  {item.icon}

                  {item.label}

                </a>
              ))}

              <a
                href="https://www.linkedin.com/in/gangadhar-darsi/"
                target="_blank"
                className="flex items-center gap-2 text-gray-300 hover:text-purple-400"
              >
                <FaLinkedin/>
                LinkedIn
              </a>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </nav>
  )
}

export default Navbar