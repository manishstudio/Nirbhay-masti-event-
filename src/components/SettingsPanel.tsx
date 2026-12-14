import { useEffect, useRef, useState } from 'react';
import { Check, Pause, Play, Settings, X } from 'lucide-react';
import { MotionPreference, ThemeName } from '../data/siteContent';

interface SettingsPanelProps {
  theme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
  motionPreference: MotionPreference;
  onMotionChange: (pref: MotionPreference) => void;
}

const THEME_OPTIONS: {
  id: ThemeName;
  name: string;
  subtitle: string;
  swatches: [string, string, string];
}[] = [
  {
    id: 'midnight',
    name: 'Midnight Studio',
    subtitle: 'Black · Orange · Cyan',
    swatches: ['#05060A', '#F97316', '#22D3EE'],
  },
  {
    id: 'festive',
    name: 'Royal Festive',
    subtitle: 'Purple · Orange · Gold',
    swatches: ['#240B4F', '#EA580C', '#FACC15'],
  },
];

export function SettingsPanel({
  theme,
  onThemeChange,
  motionPreference,
  onMotionChange,
}: SettingsPanelProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end"
    >
      {/* Glassmorphic Settings Popover */}
      {open && (
        <div
          id="appearance-settings-panel"
          role="dialog"
          aria-label="Appearance and motion settings"
          className="mb-3 w-72 rounded-2xl border border-[#240B4F]/15 bg-white/95 p-4 shadow-2xl shadow-[#170636]/20 backdrop-blur-xl sm:w-80 midnight:border-white/14 midnight:bg-[#0D111B]/95 midnight:shadow-black/75"
        >
          <div className="flex items-center justify-between border-b border-[#240B4F]/10 pb-3 midnight:border-white/10">
            <h2 className="font-display text-sm font-bold text-[#1C0D38] midnight:text-white">
              Display Settings
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close settings"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#52436E] transition-colors hover:bg-[#F8F6FC] hover:text-[#1C0D38] midnight:text-[#94A3B8] midnight:hover:bg-white/10 midnight:hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Theme Swatch Picker */}
          <div className="mt-3.5">
            <p className="text-xs font-semibold text-[#6B5A87] midnight:text-[#94A3B8]">
              Color Theme
            </p>
            <div className="mt-2 space-y-2">
              {THEME_OPTIONS.map((option) => {
                const isSelected = theme === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onThemeChange(option.id)}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] midnight:focus-visible:outline-[#22D3EE] ${
                      isSelected
                        ? 'border-[#EA580C] bg-[#FFF7ED] midnight:border-[#22D3EE] midnight:bg-[#141B2B]'
                        : 'border-[#240B4F]/12 bg-white hover:border-[#240B4F]/30 midnight:border-white/10 midnight:bg-[#0A0D14] midnight:hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="flex items-center -space-x-1"
                      >
                        {option.swatches.map((hex) => (
                          <span
                            key={hex}
                            style={{ backgroundColor: hex }}
                            className="h-4 w-4 rounded-full border border-white/70 shadow-xs midnight:border-[#0D111B]"
                          />
                        ))}
                      </span>
                      <span>
                        <span className="block text-xs font-bold text-[#1C0D38] midnight:text-white">
                          {option.name}
                        </span>
                        <span className="block text-[11px] text-[#6B5A87] midnight:text-[#94A3B8]">
                          {option.subtitle}
                        </span>
                      </span>
                    </div>

                    {isSelected && (
                      <Check
                        className="h-4 w-4 shrink-0 text-[#EA580C] midnight:text-[#22D3EE]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Loop Animations Control */}
          <div className="mt-4 border-t border-[#240B4F]/10 pt-3.5 midnight:border-white/10">
            <p className="text-xs font-semibold text-[#6B5A87] midnight:text-[#94A3B8]">
              Flow Animations
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-xl border border-[#240B4F]/10 bg-[#F8F6FC] p-1 midnight:border-white/10 midnight:bg-[#070910]">
              <button
                type="button"
                onClick={() => onMotionChange('smooth')}
                aria-pressed={motionPreference === 'smooth'}
                className={`inline-flex min-h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  motionPreference === 'smooth'
                    ? 'bg-[#240B4F] text-white midnight:bg-[#EA580C] midnight:text-white'
                    : 'text-[#52436E] hover:text-[#1C0D38] midnight:text-[#94A3B8] midnight:hover:text-white'
                }`}
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Smooth</span>
              </button>
              <button
                type="button"
                onClick={() => onMotionChange('reduced')}
                aria-pressed={motionPreference === 'reduced'}
                className={`inline-flex min-h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  motionPreference === 'reduced'
                    ? 'bg-[#240B4F] text-white midnight:bg-[#22D3EE] midnight:text-[#05060A]'
                    : 'text-[#52436E] hover:text-[#1C0D38] midnight:text-[#94A3B8] midnight:hover:text-white'
                }`}
              >
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Paused</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Discreet Premium Settings Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="appearance-settings-panel"
        aria-label="Open display settings"
        className="group inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#240B4F]/15 bg-white/95 text-[#1C0D38] shadow-lg shadow-[#170636]/15 backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-[#EA580C]/60 hover:text-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] midnight:border-white/15 midnight:bg-[#10141F]/95 midnight:text-white midnight:shadow-black/60 midnight:hover:border-[#22D3EE]/60 midnight:hover:text-[#22D3EE] midnight:focus-visible:outline-[#22D3EE]"
      >
        <Settings
          className={`h-5 w-5 transition-transform duration-300 ${
            open ? 'rotate-90' : 'group-hover:rotate-45'
          }`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
