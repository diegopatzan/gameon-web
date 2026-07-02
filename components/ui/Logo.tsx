// Logo horizontal inverso (para fondos oscuros). Ratio ~720:140.
export function Logo({ className = "h-7 w-auto" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- SVG estático
  return <img src="/logo.svg" alt="GameOn" className={className} />;
}
