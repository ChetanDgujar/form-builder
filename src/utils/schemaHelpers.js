export function evaluateCondition(condition, values) {
  if (!condition) {
    return true;
  }

  const currentValue = values[condition.field];

  switch (condition.operator ?? 'equals') {
    case 'lt':
      return Number(currentValue) < Number(condition.value);
    case 'notEquals':
      return currentValue !== condition.value;
    case 'equals':
    default:
      return currentValue === condition.value;
  }
}

export function shouldShowField(field, values) {
  return evaluateCondition(field.conditional, values);
}

export function getVisibleFields(step, values) {
  return step.fields.filter((field) => shouldShowField(field, values));
}

export function pruneHiddenFieldValues(steps, values) {
  const nextValues = { ...values };

  steps.forEach((step) => {
    step.fields.forEach((field) => {
      if (!shouldShowField(field, nextValues)) {
        nextValues[field.name] = '';
      }
    });
  });

  return nextValues;
}
