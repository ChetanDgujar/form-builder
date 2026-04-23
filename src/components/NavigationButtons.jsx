function NavigationButtons({
  isFirstStep,
  isLastFormStep,
  onPrevious,
  isSubmitting,
}) {
  return (
    <div className="flex flex-col-reverse gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
      <button
        type="button"
        onClick={onPrevious}
        disabled={isFirstStep}
        className="btn-secondary disabled:cursor-not-allowed disabled:opacity-50"
      >
        Previous
      </button>

      <button type="submit" disabled={isSubmitting} className="btn-primary">
        {isLastFormStep ? 'Review Application' : 'Next Step'}
      </button>
    </div>
  );
}

export default NavigationButtons;
