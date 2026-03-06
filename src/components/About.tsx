import { motion } from "framer-motion"
import { FaServer, FaCode, FaProjectDiagram } from "react-icons/fa"

const About = () => {
  return (
    <section id="about" className="py-32 px-6 max-w-6xl mx-auto">

      <motion.h2
        initial={{opacity:0,y:20}}
        whileInView={{opacity:1,y:0}}
        transition={{duration:0.6}}
        className="text-3xl font-bold text-center mb-16"
      >
        About Me
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8">

        <motion.div
          whileHover={{y:-5}}
          className="p-8 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl"
        >
          <FaCode className="text-purple-400 text-3xl mb-4"/>

          <h3 className="text-lg font-semibold mb-3">
            Full Stack Development
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed">
            I specialize in building modern web applications using
            Laravel, Node.js, Vue.js and React. My focus is creating
            reliable systems that support real-world business
            operations and high user activity.
          </p>
        </motion.div>


        <motion.div
          whileHover={{y:-5}}
          className="p-8 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl"
        >
          <FaServer className="text-purple-400 text-3xl mb-4"/>

          <h3 className="text-lg font-semibold mb-3">
            Scalable Systems
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed">
            I design backend systems capable of handling high-volume
            transactional workflows including payment gateway
            integrations, POS machines, and real-time data processing.
          </p>
        </motion.div>


        <motion.div
          whileHover={{y:-5}}
          className="p-8 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl"
        >
          <FaProjectDiagram className="text-purple-400 text-3xl mb-4"/>

          <h3 className="text-lg font-semibold mb-3">
            Architecture Mindset
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed">
            With over 13 years of experience, I enjoy designing
            maintainable systems using modular architecture,
            REST APIs, caching strategies, and modern development
            practices.
          </p>
        </motion.div>

      </div>

      <div className="mt-16 text-gray-400 text-center max-w-3xl mx-auto leading-relaxed">

        I have worked on enterprise platforms across education and healthcare
        industries. These systems support complex workflows including
        financial transactions, real-time updates, and multi-system
        integrations. My goal is always to build software that is reliable,
        scalable, and maintainable.

      </div>

    </section>
  )
}

export default About