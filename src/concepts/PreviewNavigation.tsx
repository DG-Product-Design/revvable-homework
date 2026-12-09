import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icons';

interface PreviewNavigationProps {
  label: string;
  backTo: string;
  backLabel: string;
  children: ReactNode;
}

export function PreviewNavigation({ label, backTo, backLabel, children }: PreviewNavigationProps) {
  return (
    <nav
      aria-label={label}
      className="flex min-h-13 flex-wrap items-center gap-x-[1.1rem] border-b border-[#c6c9bf] bg-[#f2f3ee] px-[clamp(0.85rem,3vw,3.25rem)] font-sans text-[0.85rem] leading-[1.15] font-medium text-[#222820] [@media(width<=32rem)]:gap-x-[0.4rem] [@media(width<=32rem)]:px-[0.55rem] [@media(width<=32rem)]:text-[0.78rem] [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-offset-3 [&_a:focus-visible]:outline-[#196b63]"
    >
      <Link
        to={backTo}
        className="inline-flex min-h-11 items-center gap-[0.45rem] font-[650] underline-offset-[0.22em] hover:underline [@media(width<=32rem)]:gap-[0.2rem] [&_svg]:rotate-180 [@media(width<=23rem)]:[&_svg]:hidden"
      >
        <Icon name="arrow" size={17} /> {backLabel}
      </Link>
      {children}
    </nav>
  );
}
