import { motion } from "framer-motion";

export default function Preloader({ onComplete }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.5, duration: 0.5 }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-[100] bg-navy-900 flex items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center"
      >
        <div className="text-4xl font-extrabold bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent mb-3">
          LU
        </div>
        <div className="w-32 h-0.5 bg-navy-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-accent-blue to-accent-purple"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
