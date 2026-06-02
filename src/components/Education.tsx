import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const educationData = [
  {
    type: "Education",
    title: "Bachelor of Engineering in Computer Engineering",
    institution: "Redeemer's University Ede",
    year: "2022 - 2027",
    description: "Focus on bridging the gap between hardware and software."
  },
  {
    type: "Certification",
    title: "Product (UI/UX) Design",
    institution: "Ignitra",
    year: "2026",
    description: "Synthesizing UI (User Interface) and UX (User Experience) to shape how people interact with a Product."
  }
]

export default function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-20%" })

  return (
    <section id="education" className="py-32 px-6 w-full max-w-7xl mx-auto">
      <div className="mb-20 md:mb-24 flex flex-col items-start">
        <h2 className="text-4xl md:text-5xl font-semibold text-white mb-4">Education & Certifications</h2>
        <p className="text-gray-400 text-lg max-w-xl">My academic background and continuous learning journey.</p>
      </div>

      <div 
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
      >
        {educationData.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="glass p-8 rounded-3xl border border-white/10 hover:bg-white/[0.08] transition-colors relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-gray-300 border border-white/10">
                  {item.type}
                </span>
                <span className="text-sm text-gray-500 font-medium">{item.year}</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">{item.title}</h3>
              <h4 className="text-lg text-accent-orange/90 mb-4">{item.institution}</h4>
              <p className="text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
