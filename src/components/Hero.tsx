import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import GradientMesh from './effects/GradientMesh'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  // Parallax for scrolling
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  // Mouse Parallax for Portrait
  const springConfig = { damping: 25, stiffness: 150 }
  const mouseX = useSpring(0, springConfig)
  const mouseY = useSpring(0, springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      const x = (e.clientX / innerWidth - 0.5) * 20 // Max movement 10px each side
      const y = (e.clientY / innerHeight - 0.5) * 20
      mouseX.set(x)
      mouseY.set(y)
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-24 overflow-hidden"
    >
      <GradientMesh />

      <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Side Content */}
        <motion.div 
          style={{ y, opacity }}
          className="flex flex-col items-start gap-6"
        >
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 glass text-sm text-gray-300"
          >
            <span className="w-2 h-2 rounded-full bg-accent-orange animate-pulse" />
            Open for collaborations
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl font-semibold leading-[1.1] text-white"
          >
            Product Designer & Frontend Developer crafting intuitive experiences.
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-400 max-w-lg"
          >
            From concept to creation, I craft digital experiences that feel alive and drive meaningful results.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap items-center gap-4 mt-4"
          >
            <a 
              href="#projects"
              className="px-8 py-4 rounded-full bg-white text-black font-medium hover:scale-105 transition-transform"
            >
              View My Work
            </a>
            <a 
              href="#contact"
              className="px-8 py-4 rounded-full border border-white/20 glass text-white font-medium hover:bg-white/10 transition-colors"
            >
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side Portrait & Blur Effects */}
        <div className="relative h-[600px] w-full flex justify-end items-center">
          {/* Foreground Blur Layer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: 1,
              x: [-20, 20, -20],
              y: [-10, 10, -10]
            }}
            transition={{ 
              opacity: { duration: 2, delay: 0.5 },
              x: { duration: 15, repeat: Infinity, ease: "linear" },
              y: { duration: 20, repeat: Infinity, ease: "linear" }
            }}
            className="absolute top-1/4 right-[10%] w-[80%] h-[80%] rounded-full bg-gradient-to-tr from-accent-orange/40 to-transparent blur-[100px] z-20 pointer-events-none"
          />

          {/* Portrait Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{ x: mouseX, y: mouseY, scale }}
            className="relative z-10 w-[80%] h-full rounded-2xl overflow-hidden"
          >
            <img 
              src="/Headshot_2.jpeg" 
              alt="Professional Portrait" 
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </div>

      </div>
    </section>
  )
}
