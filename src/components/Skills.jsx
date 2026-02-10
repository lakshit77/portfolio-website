import { motion } from "framer-motion";
import skills from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-navy-800/40">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Skills &{" "}
            <span className="bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full mb-12" />
        </motion.div>

        <div className="space-y-10">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: gi * 0.1 }}
            >
              <h3 className="text-sm uppercase tracking-widest text-text-muted mb-4">
                {group.category}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-3 bg-navy-900 border border-white/5 rounded-xl px-4 py-3 hover:border-accent-blue/30 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <skill.icon className="text-lg text-text-muted group-hover:text-accent-blue transition-colors" />
                    <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
