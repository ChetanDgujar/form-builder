import { motion } from 'framer-motion';
import { getVisibleFields } from '../utils/schemaHelpers';

function ReviewSection({ step, values, onEdit }) {
  const fields = getVisibleFields(step, values);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-3xl border border-white/12 bg-slate-950/25 p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-300/60">{step.id}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{step.title}</h3>
        </div>
        <button type="button" onClick={onEdit} className="btn-secondary px-4 py-2 text-xs">
          Edit Step
        </button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300/60">{field.label}</p>
            <p className="mt-2 text-sm font-medium text-white">
              {values[field.name] || 'Not provided'}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default ReviewSection;
