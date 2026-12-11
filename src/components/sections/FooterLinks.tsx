"use client";
import { scrollToHash } from "@/lib/utils";

export default function FooterLinks({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            onClick={(e) => {
              e.preventDefault();
              scrollToHash(l.href);
            }}
            className="text-cream/90 hover:text-honey"
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
