import Image from "next/image";
import { navigationPrefetch } from "./navigation-prefetch";
import Link from "next/link";
import { officeAddress, officeEmail, officePhones } from "./contact/details";
import { getPage, navPages, orgName, socialLinks } from "./site-data";

const savings = getPage("savings");
const management = getPage("management");

const socialIcons = {
  facebook: (
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3Z" />
  ),
  youtube: (
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800ZM10 15V9l5.200 3L10 15Z" />
  ),
  tiktok: (
    <path d="M16.600 3h-3v11.500a2.600 2.600 0 1 1-2.600-2.600c.3 0 .5 0 .8.100V8.900a5.700 5.700 0 1 0 4.800 5.600V9.100a6.700 6.700 0 0 0 3.900 1.300V7.300A4 4 0 0 1 16.600 3Z" />
  ),
} as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link prefetch={false} href="/" className="site-footer__logo" aria-label={orgName}>
            <Image
              src="/janasagar_logo.webp"
              alt=""
              width={1600}
              height={1524}
              sizes="56px"
            />
            <span>{orgName}</span>
          </Link>
          <ul className="site-footer__social" aria-label="सामाजिक सञ्जाल">
            {socialLinks.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                    {socialIcons[s.id]}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className="site-footer__col" aria-label="पृष्ठहरू">
          <h2>पृष्ठहरू</h2>
          <ul>
            {navPages.map((page) => (
              <li key={page.id}>
                <Link prefetch={navigationPrefetch(page.path)} href={page.path}>{page.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="site-footer__col" aria-label={savings.label}>
          <h2>{savings.label}</h2>
          <ul>
            {savings.subItems?.slice(0, 6).map((sub) => (
              <li key={sub.slug}>
                <Link prefetch={false} href={`${savings.path}#${sub.slug}`}>{sub.label}</Link>
              </li>
            ))}
            <li>
              <Link prefetch={false} href={savings.path}>सबै बचत योजना</Link>
            </li>
          </ul>
        </nav>

        <nav className="site-footer__col" aria-label={management.label}>
          <h2>{management.label}</h2>
          <ul>
            {management.subItems?.slice(0, 6).map((sub) => (
              <li key={sub.slug}>
                <Link prefetch={false} href={`${management.path}#${sub.slug}`}>{sub.label}</Link>
              </li>
            ))}
            <li>
              <Link prefetch={false} href={management.path}>सबै समिति</Link>
            </li>
          </ul>
        </nav>
        <section className="site-footer__col site-footer__contact" aria-labelledby="footer-contact">
          <h2 id="footer-contact">सम्पर्क</h2>
          <address>
            <ul>
              <li>{officeAddress}</li>
              {officePhones.map(({ label, number }) => (
                <li key={number}><a href={`tel:${number}`}>{label}</a></li>
              ))}
              <li><a href={`mailto:${officeEmail}`}>{officeEmail}</a></li>
            </ul>
          </address>
        </section>
      </div>


      <div className="site-footer__legal">
        <p>© {orgName} सर्वाधिकार सुरक्षित।</p>
      </div>
    </footer>
  );
}
