import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-20%" })

  return (
    <section id="contact" className="py-32 px-6 w-full max-w-7xl mx-auto relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-orange/5 to-transparent pointer-events-none" />
      
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start"
        >
          <h2 className="text-5xl md:text-6xl font-semibold text-white mb-6 leading-tight">
            Let's Build Something <span className="text-gradient">Great Together</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-md">
            I'm currently available for freelance work and open to new opportunities. Reach out to discuss your next project.
          </p>
          <div className="flex flex-col gap-4 text-gray-300">
            <a href="mailto:hello@example.com" className="text-2xl font-medium hover:text-white transition-colors">
              hello@example.com
            </a>
            <div className="flex gap-6 mt-4">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors">Dribbble</a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full glass p-8 rounded-3xl"
        >
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-gray-400">Name</label>
              <input 
                type="text" 
                id="name" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-accent-orange/50 transition-all"
                placeholder="John Doe"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-gray-400">Email</label>
              <input 
                type="email" 
                id="email" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-accent-orange/50 transition-all"
                placeholder="john@example.com"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-gray-400">Project</label>
              <textarea 
                id="message" 
                rows={4}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-accent-orange/50 transition-all resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button className="w-full py-4 rounded-xl bg-white text-black font-medium hover:scale-[1.02] transition-transform mt-4">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
