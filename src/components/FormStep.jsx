import { AnimatePresence, motion } from 'framer-motion';
import FormField from './FormField';

function FormStep({ step, fields, register, errors }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step.id}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -24 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="space-y-6"
      >
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">{step.title}</p>
          <h3 className="text-3xl font-bold text-white">{step.description}</h3>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {fields.map((field) => (
            <div
              key={field.name}
              className={field.type === 'textarea' ? 'md:col-span-2' : undefined}
            >
              <FormField field={field} register={register} error={errors[field.name]} />
            </div>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default FormStep;
