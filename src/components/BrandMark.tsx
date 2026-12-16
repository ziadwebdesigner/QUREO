import { GraduationCap } from 'lucide-react';

interface BrandMarkProps {
  sizeClass?: string;
}

export function BrandMark({ sizeClass = 'w-14 h-14 rounded-2xl' }: BrandMarkProps) {
  return (
    <div
      className={`${sizeClass} flex items-center justify-center bg-[var(--accent-primary-soft)] border border-[var(--accent-primary-border)] text-[var(--accent-primary)] shrink-0`}
      aria-hidden="true"
    >
      <GraduationCap className="w-7 h-7" />
    </div>
  );
}
