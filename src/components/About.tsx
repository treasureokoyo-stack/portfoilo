import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const skills = [
  "React", "Next.js", "TypeScript", "Tailwind CSS", 
  "Framer Motion", "Figma", "Product Design", "UI/UX"
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-20%" })

  return (
    <section id="about" className="py-32 px-6 w-full max-w-7xl mx-auto">
      <div 
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
      >
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative h-[500px] w-full rounded-3xl overflow-hidden glass p-2"
        >
          <div className="w-full h-full rounded-2xl overflow-hidden relative">
             <div className="absolute inset-0 bg-accent-purple/10 mix-blend-overlay z-10" />
             <img 
               src="/Headshot_2.jpeg" 
               alt="About Portrait" 
               className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700"
             />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-white">About Me</h2>
          
          <div className="text-lg text-gray-400 space-y-4 mb-10">
            <p>
              I am a multidisciplinary designer and developer passionate about crafting digital experiences that are not only functional but visually captivating.
            </p>
            <p>
              With a background in both product design and frontend engineering, I bridge the gap between creative vision and technical execution.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-white mb-4">Tech Stack</h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className="px-5 py-2 rounded-full border border-white/10 glass text-sm text-gray-300"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
