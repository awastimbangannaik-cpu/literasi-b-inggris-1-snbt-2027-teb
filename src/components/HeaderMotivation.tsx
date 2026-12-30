import { Quote } from 'lucide-react';

interface HeaderMotivationProps {
  message: string;
  groupLabel: string;
}

export function HeaderMotivation({ message, groupLabel }: HeaderMotivationProps) {
  return (
    <div className="w-full border-b border-cyan-500/20 bg-gradient-to-r from-[#061124] via-[#0B2244] to-[#061124] px-4 py-2 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-2.5 text-xs sm:text-[13px]">
          <Quote className="h-3.5 w-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
          <p className="truncate font-medium text-cyan-50">{message}</p>
        </div>
        <span className="hidden shrink-0 text-[11px] font-medium tracking-wide text-cyan-300/90 md:inline whitespace-nowrap">
          {groupLabel}
        </span>
      </div>
    </div>
  );
}
