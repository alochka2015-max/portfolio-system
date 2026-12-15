"use server";

import { validate, type FormState, type FormValues } from "@/lib/contact";

const text = (data: FormData, key: string) => {
  const value = data.get(key);
  return typeof value === "string" ? value : "";
};

/**
 * Checks the contact form on the server and returns the typed values with the errors,
 * so the fields can show them again. For now it does not send a letter.
 */
export async function submitContact(_previous: FormState, data: FormData): Promise<FormState> {
  const values: FormValues = {
    name: text(data, "name"),
    email: text(data, "email"),
    message: text(data, "message"),
  };

  // Hidden trap for bots: a person never sees it. Answer as on success and do nothing.
  if (text(data, "reference")) return { status: "success", values, errors: {} };

  const errors = validate(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  // The letter is not sent yet: this is the next step.
  return { status: "success", values, errors: {} };
}
