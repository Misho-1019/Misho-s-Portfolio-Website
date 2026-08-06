interface FooterProps {
  githubUrl: string;
  email: string;
  upworkUrl?: string;
}

export function Footer({ githubUrl, email, upworkUrl }: FooterProps) {
  return (
    <footer className="w-full border-t border-gold/20 bg-bg py-20 md:py-32">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-8 px-6 md:flex-row md:px-8">
        <div className="font-serif text-2xl font-medium tracking-tighter text-cream">
          Misho
        </div>
        <p className="text-center font-sans text-base text-muted md:text-left">
          © {new Date().getFullYear()} Misho Todorov. Built with Next.js, React
          and Tailwind CSS.
        </p>
        <div className="flex gap-6">
          {upworkUrl && (
            <a
              href={upworkUrl}
              target="_blank"
              rel="noreferrer"
              className="font-serif text-xs uppercase tracking-[0.2em] text-gold transition-all duration-300 hover:-translate-y-[2px] hover:text-gold-light"
            >
              Upwork
            </a>
          )}
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="font-serif text-xs uppercase tracking-[0.2em] text-muted transition-all duration-300 hover:-translate-y-[2px] hover:text-gold"
          >
            GitHub
          </a>
          <a
            href={`mailto:${email}`}
            className="font-serif text-xs uppercase tracking-[0.2em] text-muted transition-all duration-300 hover:-translate-y-[2px] hover:text-gold"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
