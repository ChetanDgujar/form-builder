export const formTemplates = [
  {
    id: 'job-application',
    category: 'Career',
    title: 'Job Application Portal',
    heroTitle: 'Reusable workflows for jobs, internships, hackathons, and opportunity forms.',
    description: 'Switch templates without losing the polished multi-step experience.',
    successTitle: 'Application Submitted',
    successMessage: 'Your application was submitted and the local draft was cleared.',
    steps: [
      {
        id: 'personal',
        title: 'Personal Details',
        description: 'Capture the applicant basics.',
        fields: [
          { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter full name', required: true },
          { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: true },
          { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
        ],
      },
      {
        id: 'education',
        title: 'Education Details',
        description: 'Collect education and role interests.',
        fields: [
          {
            name: 'education',
            label: 'Highest Qualification',
            type: 'select',
            required: true,
            options: [
              { label: 'Select qualification', value: '' },
              { label: 'High School', value: 'High School' },
              { label: "Bachelor's Degree", value: "Bachelor's Degree" },
              { label: "Master's Degree", value: "Master's Degree" },
            ],
          },
          { name: 'desiredRole', label: 'Desired Role', type: 'text', placeholder: 'Frontend Developer', required: true },
          { name: 'skills', label: 'Key Skills', type: 'text', placeholder: 'React, Tailwind, APIs', required: true },
        ],
      },
      {
        id: 'experience',
        title: 'Work Experience',
        description: 'Show company details only for experienced applicants.',
        fields: [
          {
            name: 'hasExperience',
            label: 'Are you experienced?',
            type: 'radio',
            required: true,
            options: [
              { label: 'Yes', value: 'yes' },
              { label: 'No', value: 'no' },
            ],
          },
          {
            name: 'companyName',
            label: 'Company Name',
            type: 'text',
            placeholder: 'Previous company',
            required: true,
            conditional: { field: 'hasExperience', operator: 'equals', value: 'yes' },
          },
          {
            name: 'yearsOfExperience',
            label: 'Years of Experience',
            type: 'number',
            placeholder: '2',
            required: true,
            min: 0,
            conditional: { field: 'hasExperience', operator: 'equals', value: 'yes' },
          },
        ],
      },
    ],
  },
  {
    id: 'college-admission',
    category: 'Education',
    title: 'College Admission Form',
    heroTitle: 'Student onboarding flows with scholarship-aware branching.',
    description: 'Handle admissions, course selection, and academic intake from one wizard.',
    successTitle: 'Admission Form Submitted',
    successMessage: 'The admission form was submitted and the local draft was cleared.',
    steps: [
      {
        id: 'student',
        title: 'Student Info',
        description: 'Basic student profile information.',
        fields: [
          { name: 'studentName', label: 'Student Name', type: 'text', placeholder: 'Enter full name', required: true },
          { name: 'studentEmail', label: 'Email Address', type: 'email', placeholder: 'student@example.com', required: true },
          { name: 'studentPhone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
        ],
      },
      {
        id: 'records',
        title: 'Academic Records',
        description: 'Ask for scholarship documents only when needed.',
        fields: [
          { name: 'previousSchool', label: 'Previous School', type: 'text', placeholder: 'School or college name', required: true },
          { name: 'gpa', label: 'GPA / Percentage', type: 'text', placeholder: '8.8 CGPA or 92%', required: true },
          {
            name: 'applyingScholarship',
            label: 'Applying for scholarship?',
            type: 'radio',
            required: true,
            options: [
              { label: 'Yes', value: 'yes' },
              { label: 'No', value: 'no' },
            ],
          },
          {
            name: 'scholarshipDocuments',
            label: 'Scholarship Documents',
            type: 'textarea',
            placeholder: 'List scholarship documents',
            required: true,
            conditional: { field: 'applyingScholarship', operator: 'equals', value: 'yes' },
          },
        ],
      },
      {
        id: 'course',
        title: 'Course Selection',
        description: 'Finalize course and study mode.',
        fields: [
          {
            name: 'course',
            label: 'Preferred Course',
            type: 'select',
            required: true,
            options: [
              { label: 'Select course', value: '' },
              { label: 'Computer Science', value: 'Computer Science' },
              { label: 'Business', value: 'Business' },
              { label: 'Design', value: 'Design' },
            ],
          },
          {
            name: 'studyMode',
            label: 'Study Mode',
            type: 'radio',
            required: true,
            options: [
              { label: 'Full Time', value: 'full-time' },
              { label: 'Part Time', value: 'part-time' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'loan-application',
    category: 'Finance',
    title: 'Loan Application System',
    heroTitle: 'Risk-aware loan journeys with guarantor logic built in.',
    description: 'Useful for lending workflows, income checks, and approval screens.',
    successTitle: 'Loan Request Submitted',
    successMessage: 'The loan form was submitted and the local draft was cleared.',
    steps: [
      {
        id: 'personal',
        title: 'Personal Info',
        description: 'Capture the applicant basics.',
        fields: [
          { name: 'applicantName', label: 'Applicant Name', type: 'text', placeholder: 'Enter full name', required: true },
          { name: 'applicantEmail', label: 'Email Address', type: 'email', placeholder: 'applicant@example.com', required: true },
          { name: 'applicantPhone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
        ],
      },
      {
        id: 'income',
        title: 'Income Details',
        description: 'Ask for guarantor details if salary is below threshold.',
        fields: [
          { name: 'monthlySalary', label: 'Monthly Salary', type: 'number', placeholder: '25000', required: true, min: 0 },
          {
            name: 'guarantorName',
            label: 'Guarantor Name',
            type: 'text',
            placeholder: 'Required if salary is below 30000',
            required: true,
            conditional: { field: 'monthlySalary', operator: 'lt', value: 30000 },
          },
          {
            name: 'guarantorPhone',
            label: 'Guarantor Phone',
            type: 'tel',
            placeholder: '+91 98765 43210',
            required: true,
            conditional: { field: 'monthlySalary', operator: 'lt', value: 30000 },
          },
        ],
      },
      {
        id: 'loan',
        title: 'Loan Amount',
        description: 'Capture final loan details.',
        fields: [
          { name: 'loanAmount', label: 'Requested Loan Amount', type: 'number', placeholder: '500000', required: true, min: 1000 },
          { name: 'loanPurpose', label: 'Loan Purpose', type: 'textarea', placeholder: 'Explain the loan purpose', required: true },
        ],
      },
    ],
  },
  {
    id: 'insurance-registration',
    category: 'Insurance',
    title: 'Insurance Registration Form',
    heroTitle: 'Medical disclosures and policy details in a cleaner registration flow.',
    description: 'Collect policy and medical details with conditional follow-up questions.',
    successTitle: 'Insurance Registration Submitted',
    successMessage: 'The insurance form was submitted and the local draft was cleared.',
    steps: [
      {
        id: 'personal',
        title: 'Personal Info',
        description: 'Basic policy-holder details.',
        fields: [
          { name: 'policyHolderName', label: 'Policy Holder Name', type: 'text', placeholder: 'Enter full name', required: true },
          { name: 'policyEmail', label: 'Email Address', type: 'email', placeholder: 'holder@example.com', required: true },
          { name: 'policyPhone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
        ],
      },
      {
        id: 'medical',
        title: 'Medical History',
        description: 'Show extra questions only for existing illness.',
        fields: [
          {
            name: 'hasIllness',
            label: 'Existing illness?',
            type: 'radio',
            required: true,
            options: [
              { label: 'Yes', value: 'yes' },
              { label: 'No', value: 'no' },
            ],
          },
          {
            name: 'illnessDetails',
            label: 'Illness Details',
            type: 'textarea',
            placeholder: 'Describe the illness',
            required: true,
            conditional: { field: 'hasIllness', operator: 'equals', value: 'yes' },
          },
        ],
      },
      {
        id: 'policy',
        title: 'Policy Details',
        description: 'Choose the plan and nominee.',
        fields: [
          {
            name: 'planType',
            label: 'Plan Type',
            type: 'select',
            required: true,
            options: [
              { label: 'Select plan', value: '' },
              { label: 'Basic', value: 'Basic' },
              { label: 'Premium', value: 'Premium' },
              { label: 'Family Floater', value: 'Family Floater' },
            ],
          },
          { name: 'nomineeName', label: 'Nominee Name', type: 'text', placeholder: 'Enter nominee name', required: true },
        ],
      },
    ],
  },
  {
    id: 'ecommerce-checkout',
    category: 'Commerce',
    title: 'E-commerce Checkout',
    heroTitle: 'Shipping, payment, and review flows that adapt to the chosen payment method.',
    description: 'Great for checkout experiences with dynamic card-only fields.',
    successTitle: 'Order Placed',
    successMessage: 'The checkout was completed and the local draft was cleared.',
    steps: [
      {
        id: 'shipping',
        title: 'Shipping Details',
        description: 'Collect delivery information.',
        fields: [
          { name: 'customerName', label: 'Customer Name', type: 'text', placeholder: 'Enter full name', required: true },
          { name: 'shippingEmail', label: 'Email Address', type: 'email', placeholder: 'buyer@example.com', required: true },
          { name: 'shippingAddress', label: 'Shipping Address', type: 'textarea', placeholder: 'Street, city, state, ZIP', required: true },
        ],
      },
      {
        id: 'payment',
        title: 'Payment Details',
        description: 'Show card fields only when card is selected.',
        fields: [
          {
            name: 'paymentMethod',
            label: 'Payment Method',
            type: 'radio',
            required: true,
            options: [
              { label: 'Card', value: 'card' },
              { label: 'UPI', value: 'upi' },
              { label: 'Cash on Delivery', value: 'cod' },
            ],
          },
          {
            name: 'cardNumber',
            label: 'Card Number',
            type: 'text',
            placeholder: '1234 5678 9012 3456',
            required: true,
            conditional: { field: 'paymentMethod', operator: 'equals', value: 'card' },
          },
          {
            name: 'cardExpiry',
            label: 'Card Expiry',
            type: 'text',
            placeholder: 'MM/YY',
            required: true,
            conditional: { field: 'paymentMethod', operator: 'equals', value: 'card' },
          },
        ],
      },
      {
        id: 'review',
        title: 'Order Review',
        description: 'Store optional delivery notes.',
        fields: [
          { name: 'deliveryInstructions', label: 'Delivery Instructions', type: 'textarea', placeholder: 'Optional instructions' },
        ],
      },
    ],
  },
  {
    id: 'hospital-registration',
    category: 'Healthcare',
    title: 'Hospital / Patient Registration',
    heroTitle: 'Patient intake flows with medical history and emergency contact sections.',
    description: 'Designed for hospital registration desks and patient onboarding.',
    successTitle: 'Patient Registration Submitted',
    successMessage: 'The patient form was submitted and the local draft was cleared.',
    steps: [
      {
        id: 'patient',
        title: 'Patient Details',
        description: 'Basic patient profile information.',
        fields: [
          { name: 'patientName', label: 'Patient Name', type: 'text', placeholder: 'Enter full name', required: true },
          { name: 'patientEmail', label: 'Email Address', type: 'email', placeholder: 'patient@example.com', required: true },
          { name: 'patientPhone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
        ],
      },
      {
        id: 'history',
        title: 'Medical History',
        description: 'Show allergy details only when allergies exist.',
        fields: [
          {
            name: 'hasAllergies',
            label: 'Do you have allergies?',
            type: 'radio',
            required: true,
            options: [
              { label: 'Yes', value: 'yes' },
              { label: 'No', value: 'no' },
            ],
          },
          {
            name: 'allergyDetails',
            label: 'Allergy Details',
            type: 'textarea',
            placeholder: 'List allergies and reactions',
            required: true,
            conditional: { field: 'hasAllergies', operator: 'equals', value: 'yes' },
          },
        ],
      },
      {
        id: 'emergency',
        title: 'Emergency Contact',
        description: 'Collect emergency contact information.',
        fields: [
          { name: 'emergencyContactName', label: 'Emergency Contact Name', type: 'text', placeholder: 'Enter contact name', required: true },
          { name: 'emergencyContactPhone', label: 'Emergency Contact Phone', type: 'tel', placeholder: '+91 98765 43210', required: true },
        ],
      },
    ],
  },
  {
    id: 'event-registration',
    category: 'Events',
    title: 'Event Registration System',
    heroTitle: 'Flexible event and hackathon registrations with VIP branching.',
    description: 'Use this for events, hackathons, workshops, and conference signups.',
    successTitle: 'Event Registration Submitted',
    successMessage: 'The event form was submitted and the local draft was cleared.',
    steps: [
      {
        id: 'basic',
        title: 'Basic Details',
        description: 'Attendee identity and contact details.',
        fields: [
          { name: 'attendeeName', label: 'Attendee Name', type: 'text', placeholder: 'Enter full name', required: true },
          { name: 'attendeeEmail', label: 'Email Address', type: 'email', placeholder: 'attendee@example.com', required: true },
          { name: 'attendeePhone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
        ],
      },
      {
        id: 'ticket',
        title: 'Ticket Selection',
        description: 'VIP ticket holders get extra preference fields.',
        fields: [
          {
            name: 'ticketType',
            label: 'Ticket Type',
            type: 'radio',
            required: true,
            options: [
              { label: 'Standard', value: 'standard' },
              { label: 'VIP', value: 'vip' },
            ],
          },
          {
            name: 'mealPreference',
            label: 'Meal Preference',
            type: 'select',
            required: true,
            options: [
              { label: 'Select preference', value: '' },
              { label: 'Vegetarian', value: 'Vegetarian' },
              { label: 'Non-Vegetarian', value: 'Non-Vegetarian' },
              { label: 'Vegan', value: 'Vegan' },
            ],
            conditional: { field: 'ticketType', operator: 'equals', value: 'vip' },
          },
          {
            name: 'eventNotes',
            label: 'Preferences',
            type: 'textarea',
            placeholder: 'Hackathon team name, lounge requests, accessibility notes',
            conditional: { field: 'ticketType', operator: 'equals', value: 'vip' },
          },
        ],
      },
      {
        id: 'payment',
        title: 'Payment',
        description: 'Choose a payment option.',
        fields: [
          {
            name: 'paymentChoice',
            label: 'Payment Option',
            type: 'select',
            required: true,
            options: [
              { label: 'Select payment option', value: '' },
              { label: 'Card', value: 'Card' },
              { label: 'UPI', value: 'UPI' },
              { label: 'Invoice', value: 'Invoice' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'survey-feedback',
    category: 'Research',
    title: 'Survey / Feedback System',
    heroTitle: 'Adaptive surveys with follow-up questions based on earlier answers.',
    description: 'Good for surveys, feedback forms, and post-event research.',
    successTitle: 'Feedback Submitted',
    successMessage: 'The survey was submitted and the local draft was cleared.',
    steps: [
      {
        id: 'respondent',
        title: 'User Info',
        description: 'Know who is responding.',
        fields: [
          { name: 'respondentName', label: 'Respondent Name', type: 'text', placeholder: 'Enter full name', required: true },
          { name: 'respondentEmail', label: 'Email Address', type: 'email', placeholder: 'respondent@example.com', required: true },
        ],
      },
      {
        id: 'feedback',
        title: 'Feedback Questions',
        description: 'Branch to follow-up questions from the main answer.',
        fields: [
          {
            name: 'satisfaction',
            label: 'How was your experience?',
            type: 'radio',
            required: true,
            options: [
              { label: 'Excellent', value: 'excellent' },
              { label: 'Average', value: 'average' },
              { label: 'Poor', value: 'poor' },
            ],
          },
          {
            name: 'favoriteFeature',
            label: 'Favorite Feature',
            type: 'text',
            placeholder: 'What stood out the most?',
            required: true,
            conditional: { field: 'satisfaction', operator: 'equals', value: 'excellent' },
          },
          {
            name: 'improvementAreas',
            label: 'What should we improve?',
            type: 'textarea',
            placeholder: 'Share what can be better',
            required: true,
            conditional: { field: 'satisfaction', operator: 'notEquals', value: 'excellent' },
          },
        ],
      },
    ],
  },
];

export function getTemplateById(templateId) {
  return formTemplates.find((template) => template.id === templateId) ?? formTemplates[0];
}

export function buildInitialValues(template) {
  return template.steps.reduce((accumulator, step) => {
    step.fields.forEach((field) => {
      accumulator[field.name] = '';
    });
    return accumulator;
  }, {});
}
