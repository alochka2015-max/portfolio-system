"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";

import { submitContact } from "@/app/actions/contact";
import { Field } from "@/components/Field/Field";
import {
  contactEmail,
  emptyValues,
  fieldIds,
  initialState,
  messageLimit,
  type FieldName,
  type FormState,
} from "@/lib/contact";

const order: FieldName[] = ["name", "email", "message"];

// The action may fail on the way (network, server): keep the typed values and show the failure.
async function send(previous: FormState, data: FormData): Promise<FormState> {
  try {
    return await submitContact(previous, data);
  } catch {
    const read = (key: string) => {
      const value = data.get(key);
      return typeof value === "string" ? value : "";
    };
    return {
      status: "failed",
      values: { ...emptyValues, name: read("name"), email: read("email"), message: read("message") },
      errors: {},
    };
  }
}

function SendButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex w-full items-center justify-center rounded-control bg-accent px-6 py-3 text-button text-canvas transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink enabled:cursor-pointer disabled:cursor-not-allowed disabled:bg-surface disabled:text-ink-muted lg:w-auto"
    >
      {pending ? "Sending…" : "Send message"}
    </button>
  );
}

export function ContactForm() {
  const [state, action] = useActionState(send, initialState);
  const summaryRef = useRef<HTMLDivElement>(null);
  const { values, errors } = state;
  const invalid = order.filter((name) => errors[name]);

  // After a failed check the focus moves to the error summary.
  useEffect(() => {
    if (state.status === "invalid") summaryRef.current?.focus();
  }, [state]);

  return (
    <div className="flex flex-col gap-6">
      {/* Always on the page, so screen readers announce what appears in it. */}
      <div role="status" className="flex flex-col gap-4">
        {state.status === "success" && (
          <p className="text-lead">
            Thank you, I got your message. I&apos;ll reply to your email within one business day.
          </p>
        )}
        {state.status === "failed" && (
          <p className="rounded-card border border-danger p-4 text-danger">
            Message not sent. Try again or write to me at{" "}
            <a href={`mailto:${contactEmail}`} className="underline">
              {contactEmail}
            </a>
          </p>
        )}
      </div>

      {state.status !== "success" && (
        <>
          {invalid.length > 0 && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              className="flex flex-col gap-3 rounded-card border border-danger p-4 text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <h3 className="text-button uppercase">Check the form</h3>
              <ul className="flex flex-col gap-2">
                {invalid.map((name) => (
                  <li key={name}>
                    <a
                      href={`#${fieldIds[name]}`}
                      className="underline"
                      onClick={(event) => {
                        event.preventDefault();
                        document.getElementById(fieldIds[name])?.focus();
                      }}
                    >
                      {errors[name]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <form action={action} noValidate className="flex flex-col gap-6">
            <Field
              id={fieldIds.name}
              name="name"
              label="Name"
              autoComplete="name"
              defaultValue={values.name}
              error={errors.name}
            />
            <Field
              id={fieldIds.email}
              name="email"
              type="email"
              label="Your email"
              autoComplete="email"
              defaultValue={values.email}
              error={errors.email}
            />
            <Field
              id={fieldIds.message}
              name="message"
              label="Message"
              multiline
              autoComplete="off"
              hint={`Up to ${messageLimit} characters`}
              defaultValue={values.message}
              error={errors.message}
            />

            {/* Trap for bots: hidden from the screen, the keyboard and screen readers. */}
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="contact-reference">Do not fill this field</label>
              <input id="contact-reference" name="reference" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="flex flex-col items-start gap-3 max-lg:items-stretch">
              <SendButton />
              <p className="text-caption text-ink-muted">I reply within one business day</p>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
