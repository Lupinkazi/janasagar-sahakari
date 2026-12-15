import Image from "next/image";
import { navigationPrefetch } from "./navigation-prefetch";
import Link from "next/link";
import { officeAddress, officeEmail, officePhones } from "./contact/details";
import { featuredPlans, getPage, navPages, orgName, socialLinks } from "./site-data";

const savings = getPage("savings");
const management = getPage("management");

const socialIcons = {
  facebook: (
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3Z" />
  ),
  youtube: (
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800ZM10 15V9l5.200 3L10 15Z" />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="18" cy="6" r=".5" />
    </g>
  ),
  gmail: (
    <g>
      <path fill="#4285f4" d="M1 8v11q0 1 1 1h3V11Z" />
      <path fill="#34a853" d="M23 8v11q0 1-1 1h-3V11Z" />
      <path fill="#ea4335" d="M5 5l7 5.25L19 5v6l-7 5.25L5 11Z" />
      <path fill="#c5221f" d="M1 8V6a2.5 2.5 0 0 1 4-1v6Z" />
      <path fill="#fbbc04" d="M23 8V6a2.5 2.5 0 0 0-4-1v6Z" />
    </g>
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
            {([...socialLinks,
              { id: "instagram", label: "Search Instagram for Janasagar", href: "https://www.instagram.com/explore/search/keyword/?q=janasagar" },
              { id: "youtube", label: "Search YouTube for Janasagar", href: "https://www.youtube.com/results?search_query=Janasagar+Sahakari" },
              { id: "gmail", label: "Gmail: " + officeEmail, href: `mailto:${officeEmail}` },
            ] as const).map((s) => (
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
          <h2>लोकप्रिय योजना</h2>
          <ul>
            {featuredPlans.map((item) => (
              <li key={item.id}>
                <a href={`${savings.path}#${item.id}`}>{item.label}</a>
              </li>
            ))}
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
