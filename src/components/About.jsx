import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">About Me</h2>

          <p className="mt-8 text-current/75 opacity-90 leading-relaxed text-base sm:text-lg font-light">
            I'm a Computer Science graduate from BRAC University with a strong interest in software engineering, artificial intelligence, and emerging technologies. Through independent projects and academic research, I've explored full-stack application development, AI integration, machine learning, and interactive 3D experiences. My work includes developing applications for fitness management, restaurant operations, and healthcare, along with an immersive astronomy platform. My undergraduate thesis focused on combining machine learning and causal inference to investigate food price forecasting and market shocks in Bangladesh, strengthening my analytical and problem-solving skills. I'm passionate about learning new technologies, transforming ideas into functional applications, and continuously improving my technical abilities. I'm currently seeking opportunities to begin my professional career, contribute to meaningful projects, and grow as a software developer.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
