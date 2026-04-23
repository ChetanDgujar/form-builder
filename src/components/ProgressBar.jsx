import { motion } from 'framer-motion';

function ProgressBar({ currentStep, totalSteps, steps, title }) {
  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-300/70">Application Flow</p>
          <h2 className="mt-2 text-2xl font-bold text-white">{title}</h2>
        </div>
        <div className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-100">
          Step {currentStep + 1} of {totalSteps}
        </div>
      </div>

      <div className="h-3 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-lagoon via-cyan-300 to-glow"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        {steps.map((step, index) => {
          const active = index === currentStep;
          const completed = index < currentStep;

          return (
            <div
              key={step.id}
              className={`rounded-2xl border px-4 py-3 transition ${
                active
                  ? 'border-cyan-300/60 bg-white/16'
                  : completed
                    ? 'border-lagoon/30 bg-lagoon/10'
                    : 'border-white/10 bg-white/5'
              }`}
            >
              <p className="text-xs uppercase tracking-[0.25em] text-slate-300/60">Step {index + 1}</p>
              <p className="mt-2 text-sm font-semibold text-white">{step.title}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProgressBar;
