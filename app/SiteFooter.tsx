import Image from "next/image";
import { navigationPrefetch } from "./navigation-prefetch";
import Link from "next/link";
import { officeAddress, officeEmail, officePhones } from "./contact/details";
import { featuredPlans, getPage, navPages, orgName, socialLinks } from "./site-data";

const savings = getPage("savings");
const management = getPage("management");

const socialIcons = {
  facebook: (
    <g>
      <circle cx="12" cy="12" r="12" fill="#0866ff" />
      <path fill="white" d="M16.67 15.47 17.2 12h-3.33V9.75c0-.95.47-1.88 1.96-1.88h1.51V4.92s-1.37-.23-2.67-.23C11.94 4.69 10.13 6.34 10.13 9.34V12H7.08v3.47h3.05v8.38a12 12 0 0 0 3.74 0v-8.38Z" />
    </g>
  ),
  youtube: (
    <g>
      <path fill="#ff0033" d="M23.5 6.2a3 3 0 0 0-2.12-2.12C19.5 3.58 12 3.58 12 3.58s-7.5 0-9.38.5A3 3 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3 3 0 0 0 2.12 2.12c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3 3 0 0 0 2.12-2.12C24 15.92 24 12 24 12s0-3.92-.5-5.8Z" />
      <path fill="white" d="M9.6 8.4v7.2l6.24-3.6Z" />
    </g>
  ),
  instagram: (
    <g fill="white">
      <defs>
        <radialGradient id="footer-instagram" cx="20%" cy="100%" r="115%">
          <stop stopColor="#ffdc80" />
          <stop offset=".25" stopColor="#fcaf45" />
          <stop offset=".5" stopColor="#f56040" />
          <stop offset=".72" stopColor="#e1306c" />
          <stop offset="1" stopColor="#833ab4" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#footer-instagram)" />
      <g stroke="white" strokeWidth="1.65" fill="none">
        <rect x="4.3" y="4.3" width="15.4" height="15.4" rx="4.5" />
        <circle cx="12" cy="12" r="3.9" />
      </g>
      <circle cx="17.1" cy="6.95" r="1.05" />
    </g>
  ),
  gmail: (
    <g>
      <path fill="#4285f4" d="M1.64 21h2.72V10.09L0 6.82v12.54C0 20.27.73 21 1.64 21Z" />
      <path fill="#34a853" d="M19.64 21h2.72c.91 0 1.64-.73 1.64-1.64V6.82l-4.36 3.27Z" />
      <path fill="#fbbc04" d="M19.64 3v7.09L24 6.82V4.64a2.45 2.45 0 0 0-3.93-1.96Z" />
      <path fill="#ea4335" d="M4.36 3 12 8.73 19.64 3v7.09L12 15.82l-7.64-5.73Z" />
      <path fill="#c5221f" d="M0 4.64v2.18l4.36 3.27V3l-.43-.32A2.45 2.45 0 0 0 0 4.64Z" />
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
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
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
