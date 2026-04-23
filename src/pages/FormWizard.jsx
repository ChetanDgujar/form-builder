import { useEffect, useMemo, useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import ProgressBar from '../components/ProgressBar';
import FormStep from '../components/FormStep';
import NavigationButtons from '../components/NavigationButtons';
import ReviewSection from '../components/ReviewSection';
import SuccessModal from '../components/SuccessModal';
import TemplateSelector from '../components/TemplateSelector';
import { buildInitialValues, formTemplates, getTemplateById } from '../data/formSchema';
import { getVisibleFields, pruneHiddenFieldValues } from '../utils/schemaHelpers';
import {
  clearPersistedForm,
  loadPersistedForm,
  loadSelectedTemplate,
  savePersistedForm,
  saveSelectedTemplate,
} from '../utils/storage';
import { createValidationSchema } from '../utils/validation';

function FormWizard() {
  const [templateId, setTemplateId] = useState(() => loadSelectedTemplate() ?? formTemplates[0].id);
  const [currentStep, setCurrentStep] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [bootstrapped, setBootstrapped] = useState(false);

  const template = useMemo(() => getTemplateById(templateId), [templateId]);
  const steps = template.steps;
  const reviewIndex = steps.length;
  const initialValues = useMemo(() => buildInitialValues(template), [template]);
  const activeStep = steps[currentStep];
  const validationSchema = useMemo(
    () => createValidationSchema(steps[Math.min(currentStep, steps.length - 1)]),
    [currentStep, steps],
  );

  const {
    register,
    handleSubmit,
    reset,
    watch,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: initialValues,
    resolver: yupResolver(validationSchema),
    mode: 'onTouched',
    shouldUnregister: false,
  });

  const values = watch();
  const visibleFields = activeStep ? getVisibleFields(activeStep, values) : [];
  const isReviewStep = currentStep === reviewIndex;

  useEffect(() => {
    saveSelectedTemplate(templateId);
  }, [templateId]);

  useEffect(() => {
    const stored = loadPersistedForm(templateId);
    const nextValues = stored?.values
      ? pruneHiddenFieldValues(steps, { ...initialValues, ...stored.values })
      : initialValues;

    reset(nextValues);
    setCurrentStep(
      typeof stored?.step === 'number' && stored.step >= 0 && stored.step <= reviewIndex
        ? stored.step
        : 0,
    );
    setBootstrapped(true);
  }, [initialValues, reset, reviewIndex, steps, templateId]);

  useEffect(() => {
    if (!bootstrapped) {
      return;
    }

    const isEmptyDraft =
      currentStep === 0 && JSON.stringify(values) === JSON.stringify(initialValues);

    if (isEmptyDraft) {
      clearPersistedForm(templateId);
      return;
    }

    savePersistedForm(templateId, { step: currentStep, values });
  }, [bootstrapped, currentStep, initialValues, templateId, values]);

  const onStepSubmit = () => {
    const sanitized = pruneHiddenFieldValues(steps, getValues());
    reset(sanitized, { keepErrors: false, keepTouched: true });
    setCurrentStep((step) => Math.min(step + 1, reviewIndex));
  };

  const onFinalSubmit = () => {
    clearPersistedForm(templateId);
    reset(initialValues);
    setCurrentStep(0);
    setShowSuccess(true);
  };

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-hero-mesh opacity-90" />
      <div className="pointer-events-none absolute -top-24 left-10 h-72 w-72 rounded-full bg-blush/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-lagoon/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center">
        <div className="grid w-full gap-8 xl:grid-cols-[0.95fr,1.3fr]">
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-6"
          >
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/25 p-8 backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.4em] text-cyan-200/75">{template.category}</p>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                {template.heroTitle}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-200/75">
                {template.description}
              </p>
            </div>

            <TemplateSelector
              templates={formTemplates}
              activeTemplateId={templateId}
              onSelect={(nextTemplateId) => {
                if (nextTemplateId !== templateId) {
                  setBootstrapped(false);
                  setShowSuccess(false);
                  setTemplateId(nextTemplateId);
                }
              }}
            />

            <ProgressBar
              currentStep={Math.min(currentStep, steps.length - 1)}
              totalSteps={steps.length}
              steps={steps}
              title={template.title}
            />
          </motion.aside>

          <GlassCard>
            {!isReviewStep ? (
              <form onSubmit={handleSubmit(onStepSubmit)} className="space-y-8">
                <FormStep
                  step={activeStep}
                  fields={visibleFields}
                  register={register}
                  errors={errors}
                />
                <NavigationButtons
                  isFirstStep={currentStep === 0}
                  isLastFormStep={currentStep === steps.length - 1}
                  onPrevious={() => setCurrentStep((step) => Math.max(step - 1, 0))}
                  isSubmitting={isSubmitting}
                />
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Review</p>
                  <h2 className="text-3xl font-bold text-white">Confirm your details</h2>
                  <p className="text-sm leading-6 text-slate-200/80">
                    Review every step before submitting the {template.title.toLowerCase()}.
                  </p>
                </div>

                {steps.map((step, index) => (
                  <ReviewSection
                    key={step.id}
                    step={step}
                    values={values}
                    onEdit={() => setCurrentStep(index)}
                  />
                ))}

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep((step) => Math.max(step - 1, 0))}
                    className="btn-secondary"
                  >
                    Previous
                  </button>
                  <button type="button" onClick={onFinalSubmit} className="btn-primary">
                    Submit Form
                  </button>
                </div>
              </motion.div>
            )}
          </GlassCard>
        </div>
      </div>

      <SuccessModal
        open={showSuccess}
        onClose={() => setShowSuccess(false)}
        title={template.successTitle}
        message={template.successMessage}
      />
    </div>
  );
}

export default FormWizard;
