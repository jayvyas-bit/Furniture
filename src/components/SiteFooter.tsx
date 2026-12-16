import Link from "next/link";
import { BRAND } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="grid gap-12 px-5 py-14 md:grid-cols-4 md:px-[1.25rem]">
        <div className="md:col-span-2">
          <p className="sd-rise display text-[clamp(36px,5vw,72px)]">{BRAND.name}</p>
          <p className="mt-4 max-w-sm text-muted">{BRAND.tagline}.</p>
        </div>

        <div>
          <p className="label mb-4 text-muted">(Explore)</p>
          <ul>
            {[
              ["/collections", "Collections"],
              ["/about", "About"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="focus-ring -mx-2 flex min-h-11 items-center px-2 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label mb-4 text-muted">(Studio)</p>
          <address className="space-y-2 not-italic text-muted">
            <p>
              12 Placeholder Lane
              <br />
              Your City
            </p>
            <p><a href="mailto:hello@example.com" className="focus-ring -mx-2 inline-flex min-h-11 items-center px-2 hover:underline">hello@example.com</a></p>
          </address>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="px-5 py-5 text-[12px] text-muted md:px-[1.25rem]">
          © {BRAND.name}. Placeholder content.
        </p>
      </div>
    </footer>
  );
}
