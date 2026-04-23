import { motion } from 'framer-motion';

function GlassCard({ children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-hero-mesh opacity-80" />
      <div className="pointer-events-none absolute -left-20 top-0 h-40 w-40 rounded-full bg-blush/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-lagoon/20 blur-3xl" />
      <div className="relative z-10">{children}</div>
    </motion.section>
  );
}

export default GlassCard;
