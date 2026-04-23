import { AnimatePresence, motion } from 'framer-motion';

function SuccessModal({ open, onClose, title, message }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 px-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="glass-panel w-full max-w-md rounded-[2rem] p-8 text-center"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-lagoon to-cyan-300 text-2xl text-slate-950">
              ✓
            </div>
            <h3 className="mt-6 text-2xl font-bold text-white">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-200/80">{message}</p>
            <button type="button" onClick={onClose} className="btn-primary mt-6 w-full">
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SuccessModal;
