import { useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { twMerge } from 'tailwind-merge'

export default function Navbar() {
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50)
  })

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={twMerge(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-500 flex justify-center px-6",
        isScrolled ? "py-4" : "py-8"
      )}
    >
      <div className={twMerge(
        "flex items-center justify-between w-full max-w-5xl rounded-full px-6 transition-all duration-500",
        isScrolled ? "py-3 glass" : "py-2 bg-transparent"
      )}>
        <div className="font-heading font-medium tracking-tight text-white text-lg">
          Portfolio
        </div>
        <ul className="flex items-center gap-8 text-sm font-medium text-gray-300">
          <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
          <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
          <li><a href="#education" className="hover:text-white transition-colors">Education</a></li>
          <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
        </ul>
      </div>
    </motion.nav>
  )
}
