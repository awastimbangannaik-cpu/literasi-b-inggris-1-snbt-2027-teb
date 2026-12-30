import { useEffect, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';

interface FullscreenControlProps {
  variant?: 'dark' | 'light';
}

export function FullscreenControl({ variant = 'light' }: FullscreenControlProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    setIsSupported(Boolean(document.fullscreenEnabled));

    const handleChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleChange);
    return () => document.removeEventListener('fullscreenchange', handleChange);
  }, []);

  const toggleFullscreen = async () => {
    if (typeof document === 'undefined') return;
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Some sandboxed iframes restrict fullscreen API gracefully
    }
  };

  if (!isSupported) {
    return null;
  }

  const baseClass =
    variant === 'dark'
      ? 'border-white/20 bg-white/5 text-slate-100 hover:bg-white/15 hover:border-cyan-300/50'
      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-blue-700 hover:border-blue-300';

  return (
    <button
      type="button"
      onClick={toggleFullscreen}
      aria-label={isFullscreen ? 'Keluar dari mode fullscreen' : 'Masuk ke mode fullscreen'}
      title={isFullscreen ? 'Keluar Fullscreen' : 'Mode Fullscreen'}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 cursor-pointer whitespace-nowrap ${baseClass}`}
    >
      {isFullscreen ? (
        <>
          <Minimize2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Keluar Fullscreen</span>
        </>
      ) : (
        <>
          <Maximize2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Fullscreen</span>
        </>
      )}
    </button>
  );
}
