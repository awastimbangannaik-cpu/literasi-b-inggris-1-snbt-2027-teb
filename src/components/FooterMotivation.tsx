import { Sparkles } from 'lucide-react';

interface FooterMotivationProps {
  message: string;
}

export function FooterMotivation({ message }: FooterMotivationProps) {
  return (
    <footer className="mt-8 w-full border-t border-slate-200 bg-[#061124] px-4 py-3.5 text-slate-200">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-cyan-200">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-400" aria-hidden="true" />
          <span>{message}</span>
        </div>
        <span className="text-[11px] text-slate-400 whitespace-nowrap">
          LITERASI DALAM BAHASA INGGRIS GACOR MISTER JONAS 1
        </span>
      </div>
    </footer>
  );
}
