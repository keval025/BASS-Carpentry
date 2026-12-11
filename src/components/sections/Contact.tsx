import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { contact, site } from "@/content/site";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MaskText";
import ContactForm from "@/components/sections/ContactForm";
import Joint from "@/components/ui/Joinery";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad blueprint-faint relative">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <SectionHeading id="contact-title" label="SEC. 09 — 8.5″ × 11″" title={contact.title} />
          <Reveal className="mt-8">
            <p className="max-w-md text-lg leading-relaxed text-charcoal/85">{contact.intro}</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <ul className="space-y-5 text-walnut">
              <li className="flex items-start gap-4">
                <Phone size={20} className="mt-1 text-honey-dark" aria-hidden="true" />
                <a href={`tel:${site.phoneHref}`} className="font-serif text-2xl hover:text-honey-dark">{site.phone}</a>
              </li>
              <li className="flex items-start gap-4">
                <Mail size={20} className="mt-1 text-honey-dark" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="font-serif text-2xl hover:text-honey-dark">{site.email}</a>
              </li>
              <li className="flex items-start gap-4">
                <MapPin size={20} className="mt-1 text-honey-dark" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.region} {site.address.postalCode}
                </address>
              </li>
              <li className="flex items-start gap-4">
                <Clock size={20} className="mt-1 text-honey-dark" aria-hidden="true" />
                <dl className="label-mono space-y-1 text-walnut">
                  {site.hours.map((h) => (
                    <div key={h.days} className="flex gap-4">
                      <dt className="w-24">{h.days}</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            </ul>
          </Reveal>
          <Joint type="dovetail" className="mt-12 h-24 w-36 text-walnut/30" />
        </div>
        <div className="lg:col-span-7">
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
