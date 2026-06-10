"use client";

import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Talk to our team"
        description="Questions about a property, payment plan, or site visit? Reach us by phone, email, or the form below."
      />

      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10">
            <div className="space-y-4 sm:space-y-6">
              <div className="surface-card p-5 sm:p-6">
                <h2 className="font-heading text-lg sm:text-xl font-semibold text-text mb-5">
                  Office & hours
                </h2>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="font-medium text-text mb-1">Accra office</dt>
                    <dd className="text-text-muted">East Legon, Accra, Ghana</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-text mb-1">Phone</dt>
                    <dd className="text-text-muted space-y-0.5">
                      <a href="tel:+233301234567" className="block hover:text-primary">
                        +233 30 123 4567
                      </a>
                      <a href="tel:+233249876543" className="block hover:text-primary">
                        +233 24 987 6543
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-text mb-1">Email</dt>
                    <dd className="text-text-muted space-y-0.5">
                      <a href="mailto:info@bluerosegh.com" className="block hover:text-primary break-all">
                        info@bluerosegh.com
                      </a>
                      <a href="mailto:sales@bluerosegh.com" className="block hover:text-primary break-all">
                        sales@bluerosegh.com
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-text mb-1">Hours</dt>
                    <dd className="text-text-muted">
                      Mon – Fri, 8:00 AM – 5:30 PM
                      <br />
                      Sat, 9:00 AM – 2:00 PM
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="surface-card p-5 sm:p-6 text-sm text-text-muted leading-relaxed">
                <p className="font-medium text-text mb-2">Site visits</p>
                <p>
                  Visits to Kasoa and Budumburam developments are arranged by appointment.
                  Mention your preferred property when you call or use the booking form.
                </p>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6 sm:space-y-8">
              <div className="surface-card p-5 sm:p-8">
                <h2 className="font-heading text-lg sm:text-xl font-semibold text-text mb-5">
                  Send a message
                </h2>
                <form className="space-y-4 sm:space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="form-label">Full name</label>
                      <input type="text" placeholder="Your full name" className="form-field" />
                    </div>
                    <div>
                      <label className="form-label">Email</label>
                      <input type="email" placeholder="you@email.com" className="form-field" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="form-label">Phone</label>
                      <input type="tel" placeholder="+233 XX XXX XXXX" className="form-field" />
                    </div>
                    <div>
                      <label className="form-label">Subject</label>
                      <select className="form-field">
                        <option>General inquiry</option>
                        <option>Property information</option>
                        <option>Payment plan</option>
                        <option>Investment</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Message</label>
                    <textarea rows={5} placeholder="Tell us what you are looking for..." className="form-textarea" />
                  </div>
                  <Button type="submit" className="w-full sm:w-auto">Send message</Button>
                </form>
              </div>

              <div id="site-visit" className="surface-card p-5 sm:p-8 scroll-mt-24">
                <h2 className="font-heading text-lg sm:text-xl font-semibold text-text mb-2">
                  Book a site visit
                </h2>
                <p className="text-sm text-text-muted mb-5 sm:mb-6">
                  Pick a development and date. Our sales team will confirm by phone.
                </p>
                <form className="space-y-4 sm:space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="form-label">Full name</label>
                      <input type="text" placeholder="Your full name" className="form-field" />
                    </div>
                    <div>
                      <label className="form-label">Phone</label>
                      <input type="tel" placeholder="+233 XX XXX XXXX" className="form-field" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="form-label">Property</label>
                      <select className="form-field">
                        <option>BlueRose Gardens</option>
                        <option>BlueRose Heights</option>
                        <option>BlueRose Residence</option>
                        <option>BlueRose Villas</option>
                        <option>BlueRose Court</option>
                        <option>BlueRose Greens</option>
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Preferred date</label>
                      <input type="date" className="form-field" />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Notes</label>
                    <textarea rows={3} placeholder="Any questions for the visit..." className="form-textarea min-h-[96px]" />
                  </div>
                  <Button type="submit" className="w-full sm:w-auto">
                    Request site visit
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
