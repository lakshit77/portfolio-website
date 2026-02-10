import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-white/5">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-text-muted text-sm">
          &copy; {new Date().getFullYear()} Lakshit Ukani. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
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
              className="text-text-muted hover:text-accent-blue transition-colors"
            >
              <s.icon />
            </a>
          ))}
        </div>

        <p className="text-text-muted text-xs">
          Built with React & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
