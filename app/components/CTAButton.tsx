interface CTAButtonProps {
  label: string;
  href: string;
}

export default function CTAButton({ label, href }: CTAButtonProps) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-black shadow-glow transition hover:-translate-y-0.5 hover:bg-gold-soft"
    >
      {label}
    </a>
  );
}
