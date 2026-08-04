interface SectionLabelProps {
  children: React.ReactNode;
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <span className="font-label-caps font-serif uppercase tracking-[0.2em] text-gold">
      {children}
    </span>
  );
}
