import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-navy-800/40">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Get in{" "}
            <span className="bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full mb-10" />
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-3 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full px-4 py-3 bg-navy-900 border border-white/5 rounded-xl text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-accent-blue/50 transition-colors"
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                className="w-full px-4 py-3 bg-navy-900 border border-white/5 rounded-xl text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-accent-blue/50 transition-colors"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="w-full px-4 py-3 bg-navy-900 border border-white/5 rounded-xl text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-accent-blue/50 transition-colors"
            />
            <textarea
              rows={5}
              placeholder="Your Message"
              required
              className="w-full px-4 py-3 bg-navy-900 border border-white/5 rounded-xl text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-accent-blue/50 transition-colors resize-none"
            />
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple text-white font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              <FiSend size={14} />
              {submitted ? "Message Sent!" : "Send Message"}
            </button>
          </motion.form>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-2 space-y-6"
          >
            <p className="text-text-secondary text-sm leading-relaxed">
              Have a project in mind or just want to say hi? Feel free to reach
              out. I'm always open to discussing new opportunities.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-text-secondary text-sm">
                <FiMail className="text-accent-blue" />
                <span>hello@lakshitukani.dev</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary text-sm">
                <FiMapPin className="text-accent-blue" />
                <span>Mumbai, India</span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5">
              <p className="text-text-muted text-xs mb-3">Find me on</p>
              <div className="flex gap-4">
                {[
                  { icon: FaGithub, href: "https://github.com/", label: "GitHub" },
                  { icon: FaLinkedin, href: "https://linkedin.com/in/", label: "LinkedIn" },
                  { icon: FaYoutube, href: "https://youtube.com/", label: "YouTube" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="text-text-muted hover:text-accent-blue transition-colors text-lg"
                  >
                    <s.icon />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
