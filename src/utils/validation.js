import * as yup from 'yup';
import { evaluateCondition } from './schemaHelpers';

const phoneRegex = /^(\+?\d{1,4}[\s-]?)?(?:\d[\s-]?){10,14}$/;

function buildFieldSchema(field) {
  switch (field.type) {
    case 'email':
      return yup.string().trim().required('Email is required').email('Enter a valid email address');
    case 'tel':
      return yup
        .string()
        .trim()
        .required('Phone number is required')
        .matches(phoneRegex, 'Enter a valid phone number');
    case 'number':
      return yup
        .number()
        .transform((value, originalValue) =>
          originalValue === '' || originalValue === null ? undefined : value,
        )
        .typeError(`${field.label} must be a number`)
        .required(`${field.label} is required`)
        .min(field.min ?? 0, `${field.label} cannot be below ${field.min ?? 0}`);
    default:
      return field.required
        ? yup.string().trim().required(`${field.label} is required`)
        : yup.string().trim();
  }
}

export function createValidationSchema(step) {
  const shape = {};

  step.fields.forEach((field) => {
    let fieldSchema = buildFieldSchema(field);

    if (field.conditional) {
      fieldSchema = fieldSchema.when(field.conditional.field, (dependentValue, schema) => {
        const values = { [field.conditional.field]: dependentValue?.[0] ?? dependentValue };
        const show = evaluateCondition(field.conditional, values);

        if (show) {
          return field.required ? schema.required(`${field.label} is required`) : schema;
        }

        return field.type === 'number'
          ? yup.number().transform(() => undefined).nullable().notRequired()
          : yup.string().nullable().notRequired();
      });
    }

    shape[field.name] = fieldSchema;
  });

  return yup.object(shape);
}
