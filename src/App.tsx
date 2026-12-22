import { Maximize2, Smartphone } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { OfflineBanner, PWAInstallButton } from './components/PWAInstallButton';
import { SideTabBar, NAV_TABS } from './components/SideTabBar';
import { StyleDetailSheet } from './components/StyleDetailSheet';
import { StylePickerWizard } from './components/StylePickerWizard';
import { BudgetTab } from './components/tabs/BudgetTab';
import { ChecklistTab } from './components/tabs/ChecklistTab';
import { ColorRuleTab } from './components/tabs/ColorRuleTab';
import { HomeTab } from './components/tabs/HomeTab';
import { MaterialsTab } from './components/tabs/MaterialsTab';
import { RoomsTab } from './components/tabs/RoomsTab';
import { SavedTab } from './components/tabs/SavedTab';
import { StylesTab } from './components/tabs/StylesTab';
import {
  CURATED_60_30_10_PRESETS,
  DEFAULT_CHECKLIST_ITEMS,
} from './data/interiorData';
import {
  ChecklistItem,
  ColorRulePalette,
  InteriorStyle,
  SavedCustomPalette,
  TabId,
} from './types/interior';

const STORAGE_KEYS = {
  savedStyles: 'khmer_interior_saved_styles_v1',
  savedPalettes: 'khmer_interior_saved_palettes_v1',
  checklist: 'khmer_interior_checklist_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedStyle, setSelectedStyle] = useState<InteriorStyle | null>(
    null
  );
  const [activePalette, setActivePalette] = useState<ColorRulePalette>(
    CURATED_60_30_10_PRESETS[0]
  );
  const [mobileShellOnDesktop, setMobileShellOnDesktop] = useState(true);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [budgetStyle, setBudgetStyle] = useState<InteriorStyle | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const [savedStyleIds, setSavedStyleIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.savedStyles, ['khmer-contemporary'])
  );
  const [savedPalettes, setSavedPalettes] = useState<SavedCustomPalette[]>(() =>
    readStorage<SavedCustomPalette[]>(STORAGE_KEYS.savedPalettes, [])
  );
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(() =>
    readStorage<ChecklistItem[]>(
      STORAGE_KEYS.checklist,
      DEFAULT_CHECKLIST_ITEMS
    )
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.savedStyles,
        JSON.stringify(savedStyleIds)
      );
    } catch {
      // ignore
    }
  }, [savedStyleIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.savedPalettes,
        JSON.stringify(savedPalettes)
      );
    } catch {
      // ignore
    }
  }, [savedPalettes]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.checklist,
        JSON.stringify(checklistItems)
      );
    } catch {
      // ignore
    }
  }, [checklistItems]);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSaveStyle = (styleId: string) => {
    setSavedStyleIds((prev) =>
      prev.includes(styleId)
        ? prev.filter((id) => id !== styleId)
        : [...prev, styleId]
    );
  };

  const handleApplyStyleTo603010 = (style: InteriorStyle) => {
    setActivePalette(style.palette);
    handleSelectTab('color-rule');
  };

  const handleCalculateBudget = (style: InteriorStyle) => {
    setBudgetStyle(style);
    handleSelectTab('budget');
  };

  const handleSaveCustomPalette = (palette: ColorRulePalette) => {
    const entry: SavedCustomPalette = {
      ...palette,
      id: `saved-${Date.now()}`,
      createdAt: Date.now(),
    };
    setSavedPalettes((prev) => [entry, ...prev]);
  };

  const handleRemovePalette = (paletteId: string) => {
    setSavedPalettes((prev) => prev.filter((p) => p.id !== paletteId));
  };

  const handleToggleChecklist = (id: string) => {
    setChecklistItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const handleAddChecklist = (
    phaseKm: ChecklistItem['phaseKm'],
    titleKm: string
  ) => {
    setChecklistItems((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, phaseKm, titleKm, done: false },
    ]);
  };

  const handleDeleteChecklist = (id: string) => {
    setChecklistItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetChecklist = () => {
    setChecklistItems(DEFAULT_CHECKLIST_ITEMS);
  };

  const currentTabConfig =
    NAV_TABS.find((t) => t.id === activeTab) ?? NAV_TABS[0];

  const isFramedMobile = mobileShellOnDesktop;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-dvh bg-stone-200/80 text-stone-900 flex flex-col ${
          isFramedMobile
            ? 'md:items-center md:justify-center md:py-4 md:px-4'
            : ''
        }`}
      >
        {/* Desktop View Mode Toggle (hidden on real phones < md) */}
        <div className="hidden md:flex items-center justify-between w-full max-w-[430px] mb-2.5 px-1">
          {isFramedMobile ? (
            <>
              <span className="text-xs font-medium text-stone-600">
                ទម្រង់ Mobile App (430px)
              </span>
              <button
                type="button"
                onClick={() => setMobileShellOnDesktop(false)}
                className="min-h-[36px] px-3 py-1 rounded-xl bg-white border border-stone-300 text-xs font-semibold text-stone-800 inline-flex items-center gap-1.5 hover:bg-stone-50 transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                ពង្រីកពេញអេក្រង់
              </button>
            </>
          ) : null}
        </div>

        {/* App Container Shell */}
        <div
          className={`@container relative w-full bg-stone-100 flex flex-col overflow-hidden ${
            isFramedMobile
              ? 'h-dvh md:h-[min(860px,calc(100dvh-5rem))] md:max-w-[430px] md:rounded-[36px] md:border-[6px] md:border-stone-800 md:shadow-2xl'
              : 'min-h-dvh'
          }`}
        >
          {/* Mobile App Top Bar */}
          <header className="shrink-0 bg-white/95 backdrop-blur-sm border-b border-stone-200 px-3.5 @md:px-5 h-13 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => handleSelectTab('home')}
              className="text-[15px] md:text-base font-semibold text-stone-900 whitespace-nowrap shrink-0 text-left"
            >
              ស្ទីលតុបតែងគេហដ្ឋាន
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-semibold text-amber-800 whitespace-nowrap">
                {currentTabConfig.labelKm}
              </span>
              <PWAInstallButton />
              {!isFramedMobile && (
                <button
                  type="button"
                  onClick={() => setMobileShellOnDesktop(true)}
                  className="hidden md:inline-flex min-h-[36px] px-2.5 py-1 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-700 items-center gap-1.5 hover:bg-stone-50 whitespace-nowrap"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  ទម្រង់ទូរស័ព្ទ
                </button>
              )}
            </div>
          </header>

          <OfflineBanner />

          {/* Side Navigation + Scrollable Content Viewport */}
          <div className="relative flex-1 flex min-h-0 overflow-hidden">
            <SideTabBar
              activeTab={activeTab}
              onSelectTab={handleSelectTab}
              savedCount={savedStyleIds.length + savedPalettes.length}
              isFramedMobile={isFramedMobile}
            />

            <main
              ref={scrollContainerRef}
              className="@container flex-1 min-w-0 overflow-y-auto px-2.5 md:px-6 py-3.5 md:py-6"
            >
            <div className="max-w-7xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  {activeTab === 'home' && (
                    <HomeTab
                      onNavigateTab={handleSelectTab}
                      onSelectStyle={setSelectedStyle}
                      savedStyleIds={savedStyleIds}
                    />
                  )}
                  {activeTab === 'styles' && (
                    <StylesTab
                      onSelectStyle={setSelectedStyle}
                      savedStyleIds={savedStyleIds}
                      onToggleSave={handleToggleSaveStyle}
                      onOpenPicker={() => setIsPickerOpen(true)}
                    />
                  )}
                  {activeTab === 'color-rule' && (
                    <ColorRuleTab
                      activePalette={activePalette}
                      onChangePalette={setActivePalette}
                      onSaveCustomPalette={handleSaveCustomPalette}
                    />
                  )}
                  {activeTab === 'rooms' && <RoomsTab />}
                  {activeTab === 'materials' && <MaterialsTab />}
                  {activeTab === 'budget' && (
                    <BudgetTab
                      selectedStyle={budgetStyle}
                      onClearSelectedStyle={() => setBudgetStyle(null)}
                    />
                  )}
                  {activeTab === 'checklist' && (
                    <ChecklistTab
                      items={checklistItems}
                      onToggleItem={handleToggleChecklist}
                      onAddItem={handleAddChecklist}
                      onDeleteItem={handleDeleteChecklist}
                      onResetItems={handleResetChecklist}
                    />
                  )}
                  {activeTab === 'saved' && (
                    <SavedTab
                      savedStyleIds={savedStyleIds}
                      savedPalettes={savedPalettes}
                      onSelectStyle={setSelectedStyle}
                      onRemoveStyle={handleToggleSaveStyle}
                      onApplyPalette={setActivePalette}
                      onRemovePalette={handleRemovePalette}
                      onNavigateTab={handleSelectTab}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            </main>
          </div>

          {/* Detail Bottom Sheet */}
          <StyleDetailSheet
            style={selectedStyle}
            isSaved={
              selectedStyle ? savedStyleIds.includes(selectedStyle.id) : false
            }
            onClose={() => setSelectedStyle(null)}
            onToggleSave={handleToggleSaveStyle}
            onApplyTo603010={handleApplyStyleTo603010}
            onCalculateBudget={handleCalculateBudget}
            containedInShell={isFramedMobile}
          />

          {/* 3-Question Style Picker Wizard */}
          <StylePickerWizard
            open={isPickerOpen}
            onClose={() => setIsPickerOpen(false)}
            onSelectStyle={setSelectedStyle}
            containedInShell={isFramedMobile}
          />
        </div>
      </div>
    </MotionConfig>
  );
}
