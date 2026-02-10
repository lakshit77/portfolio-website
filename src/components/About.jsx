import { motion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";

const stats = [
  { label: "Years Experience", value: "3+" },
  { label: "Projects Completed", value: "50+" },
  { label: "Happy Clients", value: "20+" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            About{" "}
            <span className="bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full mb-10" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-2 space-y-5"
          >
            <p className="text-text-secondary text-base md:text-lg leading-relaxed">
              I'm a passionate Freelance Developer from Mumbai, India,
              specializing in building modern web applications. I enjoy turning
              complex problems into simple, beautiful, and intuitive solutions.
            </p>
            <p className="text-text-secondary text-base md:text-lg leading-relaxed">
              With a strong foundation in React and the modern JavaScript
              ecosystem, I help startups and businesses bring their ideas to
              life. When I'm not coding, you'll find me exploring new
              technologies and contributing to open-source.
            </p>
            <div className="flex items-center gap-2 text-text-muted text-sm">
              <FiMapPin />
              <span>Mumbai, India</span>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex md:flex-col gap-6"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex-1 bg-navy-800 rounded-xl p-5 border border-white/5 text-center"
              >
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-text-muted text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
