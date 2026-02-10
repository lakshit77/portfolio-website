import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoChatbubbleEllipses, IoClose } from "react-icons/io5";

export default function Chatbot() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-3 w-72 bg-navy-800 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-accent-blue to-accent-purple px-4 py-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-white">
                Lakshit's Bot
              </span>
              <button
                onClick={() => setOpen(false)}
                className="text-white/80 hover:text-white cursor-pointer"
                aria-label="Close chat"
              >
                <IoClose size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3">
              <div className="bg-navy-900 rounded-xl rounded-tl-none px-3 py-2 text-sm text-text-secondary max-w-[90%]">
                Hey! Thanks for visiting my portfolio. Feel free to reach out
                via the contact form or connect with me on social media!
              </div>
              <div className="bg-navy-900 rounded-xl rounded-tl-none px-3 py-2 text-sm text-text-secondary max-w-[90%]">
                I'm currently open to freelance projects and collaborations.
              </div>
            </div>

            {/* Input (decorative) */}
            <div className="px-4 pb-4">
              <div className="flex items-center gap-2 bg-navy-900 rounded-xl px-3 py-2 border border-white/5">
                <span className="text-text-muted text-xs flex-1">
                  This is a demo chatbot...
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="w-12 h-12 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple text-white flex items-center justify-center shadow-lg cursor-pointer"
        aria-label="Toggle chat"
      >
        {open ? <IoClose size={20} /> : <IoChatbubbleEllipses size={20} />}
      </motion.button>
    </div>
  );
}
