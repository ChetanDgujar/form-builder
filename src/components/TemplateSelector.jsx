import { motion } from 'framer-motion';

function TemplateSelector({ templates, activeTemplateId, onSelect }) {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-slate-950/25 p-5 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-300/65">Templates</p>
          <h2 className="mt-2 text-xl font-bold text-white">Choose a workflow</h2>
        </div>
        <span className="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs text-slate-100">
          {templates.length} options
        </span>
      </div>

      <div className="mt-5 grid gap-3">
        {templates.map((template, index) => (
          <motion.button
            key={template.id}
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: index * 0.03 }}
            onClick={() => onSelect(template.id)}
            className={`rounded-3xl border p-4 text-left transition ${
              template.id === activeTemplateId
                ? 'border-cyan-300/55 bg-white/14'
                : 'border-white/10 bg-white/5 hover:bg-white/10'
            }`}
          >
            <p className="text-xs uppercase tracking-[0.25em] text-slate-300/60">{template.category}</p>
            <p className="mt-2 text-sm font-semibold text-white">{template.title}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export default TemplateSelector;
