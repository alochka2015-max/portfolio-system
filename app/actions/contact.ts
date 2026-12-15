"use server";

import { Resend } from "resend";

import { contactEmail, validate, type FormState, type FormValues } from "@/lib/contact";

const text = (data: FormData, key: string) => {
  const value = data.get(key);
  return typeof value === "string" ? value : "";
};

// Line breaks in the name must not leak into the subject.
const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

/** Sends the letter. Throws on any problem: no key, an exception or an error in the answer. */
async function sendLetter({ name, email, message }: FormValues) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to: contactEmail,
    replyTo: email.trim(),
    subject: `Заявка з сайту від ${oneLine(name)}`,
    text: `Ім'я: ${oneLine(name)}\nПошта: ${email.trim()}\n\nПовідомлення:\n${message}`,
  });
  if (error) throw new Error(`Resend: ${error.name}: ${error.message}`);
}

/**
 * Checks the contact form on the server, then sends the letter through Resend.
 * Returns the typed values with the errors, so the fields can show them again.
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

  try {
    await sendLetter(values);
  } catch (error) {
    // Only the message is logged, never the key.
    console.error("Contact form: letter not sent.", error instanceof Error ? error.message : "Unknown error");
    return { status: "failed", values, errors: {} };
  }

  return { status: "success", values, errors: {} };
}
