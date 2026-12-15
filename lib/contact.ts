export const messageLimit = 1000;
export const contactEmail = "alochka2015@gmail.com";

export const fieldIds = {
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
} as const;

export type FieldName = keyof typeof fieldIds;

export type FormValues = Record<FieldName, string>;
export type FormErrors = Partial<Record<FieldName, string>>;

export type FormState = {
  status: "idle" | "invalid" | "failed" | "success";
  values: FormValues;
  errors: FormErrors;
};

export const emptyValues: FormValues = { name: "", email: "", message: "" };
export const initialState: FormState = { status: "idle", values: emptyValues, errors: {} };

export const errorTexts = {
  nameEmpty: "Enter your name",
  emailEmpty: "Enter your email",
  emailFormat: "Enter your email in the format name@example.com",
  messageEmpty: "Write what you'd like to discuss",
  messageLong: `Message must be ${messageLimit} characters or fewer`,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Checks the fields. A field with only spaces counts as empty. Used on the server. */
export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = errorTexts.nameEmpty;
  const email = values.email.trim();
  if (!email) errors.email = errorTexts.emailEmpty;
  else if (!emailPattern.test(email)) errors.email = errorTexts.emailFormat;
  if (!values.message.trim()) errors.message = errorTexts.messageEmpty;
  else if (values.message.length > messageLimit) errors.message = errorTexts.messageLong;
  return errors;
}
