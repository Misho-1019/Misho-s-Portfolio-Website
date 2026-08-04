import Link from "next/link";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-gold/20 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 w-full max-w-[1200px] items-center justify-between px-6 md:px-8">
        <Link
          href="#hero"
          className="font-serif text-2xl font-medium tracking-tighter text-cream"
        >
          Misho
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link font-serif text-xs uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="btn-ghost hidden shrink-0 border border-gold px-6 py-3 font-serif text-xs uppercase tracking-[0.2em] text-gold md:inline-flex"
        >
          Inquiry
        </a>
        <button className="text-gold md:hidden" aria-label="Open menu">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </button>
      </div>
    </header>
  );
}
