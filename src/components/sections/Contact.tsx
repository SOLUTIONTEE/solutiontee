"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

const inputClasses =
  "mt-1 w-full rounded-md border border-slate/25 bg-white px-3 py-2.5 text-sm text-navy placeholder:text-slate/50 focus:border-blue focus:outline-none";

export default function Contact() {
  // TODO: wire this up to a real submission endpoint before launch.
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="bg-white">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Visit, call or write to us"
            description="Our centre is in Ipaja, Alimosho, Lagos State — reach out for enrollment, exam registration or a course consultation."
          />

          <dl className="mt-8 space-y-5">
            <div>
              <dt className="text-sm font-semibold text-navy">Location</dt>
              <dd className="mt-1 text-sm text-slate">{siteConfig.location.addressLine}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-navy">Phone</dt>
              {/* TODO: confirm real contact details before launch */}
              <dd className="mt-1 text-sm text-slate">{siteConfig.contact.phone}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-navy">WhatsApp</dt>
              {/* TODO: confirm real contact details before launch */}
              <dd className="mt-1 text-sm text-slate">{siteConfig.contact.whatsapp}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-navy">Email</dt>
              {/* TODO: confirm real contact details before launch */}
              <dd className="mt-1 text-sm text-slate">{siteConfig.contact.email}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-lg border border-slate/15 p-6 sm:p-8">
          {submitted ? (
            <p className="text-navy" role="status">
              Thanks — your message has been noted. We&apos;ll get back to you shortly.
            </p>
          ) : (
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-navy">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm font-medium text-navy">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className={inputClasses}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-medium text-navy">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={inputClasses}
                />
              </div>

              <div>
                <label htmlFor="interest" className="text-sm font-medium text-navy">
                  I&apos;m interested in
                </label>
                <select id="interest" name="interest" className={inputClasses} defaultValue="General">
                  <option value="Education">Education</option>
                  <option value="Technology">Technology</option>
                  <option value="General">General</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="text-sm font-medium text-navy">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className={inputClasses}
                />
              </div>

              <Button type="submit" variant="amber" className="w-full">
                Send message
              </Button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
