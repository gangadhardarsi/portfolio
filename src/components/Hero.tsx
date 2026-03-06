import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1
          className="
font-bold
mb-6
text-4xl
sm:text-5xl
md:text-6xl
lg:text-7xl
leading-snug

bg-linear-to-r
from-purple-400
via-blue-400
to-purple-400

text-transparent
bg-clip-text

animate-gradient
"
        >
          Gangadhar Darsi
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
          Full Stack Developer with 13+ years building scalable enterprise
          platforms and payment-driven systems.
        </p>

        <div className="flex justify-center gap-6">
          <a
            href="#projects"
            className="px-6 py-3 rounded-xl
            bg-purple-600 hover:bg-purple-500 transition glow-purple"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-6 py-3 rounded-xl
            border border-white/20 hover:border-purple-400 transition"
          >
            Contact
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
