import Instagram from "@/components/ui/InstagramIcon";
import { footer, navLinks, site } from "@/content/site";
import { Wordmark } from "@/components/sections/Navbar";
import FooterLinks from "@/components/sections/FooterLinks";

export default function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-charcoal pt-24 text-cream">
      <div className="container-x">
        <div className="grid gap-12 border-b border-cream/20 pb-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <Wordmark onDark />
            <p className="mt-6 max-w-xs text-cream/85">{footer.blurb}</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="label-mono text-honey-light">Quick links</h2>
            <FooterLinks links={navLinks} />
          </nav>
          <div className="md:col-span-3">
            <h2 className="label-mono text-honey-light">Contact</h2>
            <ul className="mt-5 space-y-3 text-cream/90">
              <li><a className="hover:text-honey" href={`tel:${site.phoneHref}`}>{site.phone}</a></li>
              <li><a className="hover:text-honey" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li>
                <a className="inline-flex items-center gap-2 hover:text-honey" href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                  <Instagram size={16} aria-hidden="true" /> {site.instagram.handle}
                </a>
              </li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h2 className="label-mono text-honey-light">Hours</h2>
            <dl className="mt-5 space-y-2 text-cream/90">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-cream/10 pb-2">
                  <dt>{h.days}</dt>
                  <dd className="text-cream/80">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 py-8">
          <p className="label-mono text-cream/75">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.name}. All rights reserved.
          </p>
          <p className="label-mono text-cream/75">Measured twice · Cut once</p>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap text-center font-serif font-light leading-[0.8] tracking-[-0.04em]"
        style={{
          fontSize: "clamp(4rem, 17.5vw, 20rem)",
          background: "linear-gradient(180deg, #C8924A 0%, #8A5A1E 55%, rgba(59,42,30,0.15) 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          paddingBottom: "0.08em",
        }}
      >
        Bass Carpentry
      </p>
    </footer>
  );
}
