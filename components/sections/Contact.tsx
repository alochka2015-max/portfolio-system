import { Sheet } from "@/components/Sheet/Sheet";

import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <Sheet>
        <div className="py-8 pr-4 pl-8">
          <div className="flex flex-col gap-8 pl-3 lg:grid lg:grid-cols-2 lg:items-start">
            <div className="flex flex-col items-start gap-6">
              <p className="rounded-control border border-ink px-4 py-2 text-caption uppercase">05 Contact</p>
              <h2 id="contact-title" className="font-display text-heading uppercase">
                Write to me
              </h2>
            </div>
            <ContactForm />
          </div>
        </div>
      </Sheet>
    </section>
  );
}
