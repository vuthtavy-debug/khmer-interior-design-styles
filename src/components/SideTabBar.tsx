import {
  BedDouble,
  Bookmark,
  Calculator,
  CheckSquare,
  Compass,
  Home,
  Layers,
  Palette,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useRef, useState } from 'react';
import { TabId } from '../types/interior';

export interface NavTabConfig {
  id: TabId;
  labelKm: string;
  icon: typeof Home;
}

export const NAV_TABS: NavTabConfig[] = [
  { id: 'home', labelKm: 'ទំព័រដើម', icon: Home },
  { id: 'styles', labelKm: 'ស្ទីលតុបតែង', icon: Compass },
  { id: 'color-rule', labelKm: '៦០-៣០-១០', icon: Palette },
  { id: 'rooms', labelKm: 'បន្ទប់', icon: BedDouble },
  { id: 'materials', labelKm: 'សម្ភារៈ', icon: Layers },
  { id: 'budget', labelKm: 'ថវិកា', icon: Calculator },
  { id: 'checklist', labelKm: 'បញ្ជីការងារ', icon: CheckSquare },
  { id: 'saved', labelKm: 'រក្សាទុក', icon: Bookmark },
];

interface SideTabBarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  savedCount: number;
  isFramedMobile?: boolean;
}

interface HoveredTooltip {
  labelKm: string;
  top: number;
}

export function SideTabBar({
  activeTab,
  onSelectTab,
  savedCount,
  isFramedMobile = true,
}: SideTabBarProps) {
  const navRef = useRef<HTMLElement | null>(null);
  const [hoveredTooltip, setHoveredTooltip] = useState<HoveredTooltip | null>(
    null
  );

  const showTooltipForButton = (button: HTMLButtonElement, labelKm: string) => {
    const navEl = navRef.current;
    if (!navEl) return;
    const navRect = navEl.getBoundingClientRect();
    const btnRect = button.getBoundingClientRect();
    setHoveredTooltip({
      labelKm,
      top: btnRect.top - navRect.top + btnRect.height / 2,
    });
  };

  return (
    <nav
      ref={navRef}
      aria-label="ម៉ឺនុយទាំង ៨ នៅចំហៀង"
      onMouseLeave={() => setHoveredTooltip(null)}
      className={`relative shrink-0 bg-white/95 backdrop-blur-md border-r border-stone-200 flex flex-col py-2 px-1.5 z-30 ${
        isFramedMobile ? 'w-[58px]' : 'w-[58px] md:w-[64px]'
      }`}
    >
      <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col items-center gap-1.5 py-0.5">
        {NAV_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                onSelectTab(tab.id);
                setHoveredTooltip(null);
              }}
              onMouseEnter={(e) =>
                showTooltipForButton(e.currentTarget, tab.labelKm)
              }
              onMouseLeave={() => setHoveredTooltip(null)}
              onFocus={(e) =>
                showTooltipForButton(e.currentTarget, tab.labelKm)
              }
              onBlur={() => setHoveredTooltip(null)}
              title={tab.labelKm}
              aria-label={tab.labelKm}
              aria-current={isActive ? 'page' : undefined}
              className={`relative w-full min-h-[46px] flex items-center justify-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-amber-700 ${
                isActive
                  ? 'text-amber-900'
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100/80'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="active-side-tab-bg"
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-xl bg-amber-100/85 border border-amber-200/70 -z-10"
                />
              )}

              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-amber-700"
                />
              )}

              <div className="relative flex items-center justify-center">
                <Icon
                  className="w-[20px] h-[20px]"
                  strokeWidth={isActive ? 2.25 : 1.85}
                />
                {tab.id === 'saved' && savedCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-amber-700 text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                    {savedCount}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Desktop hover/focus Khmer tooltip (not clipped by inner scroll container) */}
      {hoveredTooltip && (
        <div
          role="tooltip"
          style={{ top: hoveredTooltip.top }}
          className="hidden [@media(hover:hover)]:flex pointer-events-none absolute left-[calc(100%+8px)] -translate-y-1/2 z-50 items-center"
        >
          <span className="px-2.5 py-1.5 rounded-lg bg-stone-900 text-white text-xs font-medium leading-[1.5] whitespace-nowrap shadow-lg">
            {hoveredTooltip.labelKm}
          </span>
        </div>
      )}
    </nav>
  );
}
