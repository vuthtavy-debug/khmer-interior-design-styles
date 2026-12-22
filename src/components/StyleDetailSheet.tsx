import { Bookmark, Calculator, Check, Copy, Palette, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { InteriorStyle } from '../types/interior';
import { ResilientStyleImage } from './ArchitecturalCardSvg';

interface StyleDetailSheetProps {
  style: InteriorStyle | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (styleId: string) => void;
  onApplyTo603010: (style: InteriorStyle) => void;
  onCalculateBudget: (style: InteriorStyle) => void;
  containedInShell?: boolean;
}

export function StyleDetailSheet({
  style,
  isSaved,
  onClose,
  onToggleSave,
  onApplyTo603010,
  onCalculateBudget,
  containedInShell = false,
}: StyleDetailSheetProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <AnimatePresence>
      {style && (
        <div
          className={`${
            containedInShell ? 'absolute' : 'fixed'
          } inset-0 z-50 flex items-end @md:items-center justify-center`}
          role="dialog"
          aria-modal="true"
          aria-label={style.nameKm}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-950/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full @md:max-w-xl max-h-[90%] bg-white rounded-t-3xl @md:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Mobile Drag Handle */}
            <div className="@md:hidden pt-2.5 pb-1 flex justify-center shrink-0">
              <div className="w-10 h-1.5 rounded-full bg-stone-300" />
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto flex-1">
              <div className="relative aspect-[4/3] @md:aspect-[16/10] w-full bg-stone-200 overflow-hidden">
                <ResilientStyleImage
                  imageUrl={style.imageUrl}
                  motif={style.svgMotif}
                  palette={style.palette}
                  alt={style.nameKm}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/20 to-transparent" />

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="បិទ"
                  className="absolute top-3 right-3 min-w-[44px] min-h-[44px] rounded-full bg-stone-950/55 text-white flex items-center justify-center hover:bg-stone-950/80 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <p className="text-xs text-stone-200">
                    {style.categoryLabelKm} · {style.nameEn}
                  </p>
                  <h2 className="text-lg @md:text-xl font-semibold leading-[1.5]">
                    {style.nameKm}
                  </h2>
                </div>
              </div>

              <div className="p-4 @md:p-6 space-y-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-amber-800">
                    អារម្មណ៍៖ {style.moodKm}
                  </p>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {style.summaryKm}
                  </p>
                </div>

                {/* Key Info Row */}
                <div className="grid grid-cols-1 @md:grid-cols-2 gap-3 border-y border-stone-200 py-3.5 text-sm">
                  <div>
                    <span className="text-xs text-stone-500 block">
                      សីតុណ្ហភាពពន្លឺសមស្រប
                    </span>
                    <span className="font-semibold text-stone-900">
                      {style.lightingKelvin}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-stone-500 block">
                      ថវិកាប៉ាន់ស្មាន (ក្នុង ១m²)
                    </span>
                    <span className="font-semibold text-stone-900 tabular-nums">
                      ${style.budgetPerSqmUsd[0]} – ${style.budgetPerSqmUsd[1]} / m²
                    </span>
                  </div>
                </div>

                {/* 60-30-10 Breakdown */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <h3 className="text-sm font-semibold text-stone-900 leading-[1.6]">
                      ក្បួនពណ៌ ៦០-៣០-១០ សម្រាប់ស្ទីលនេះ
                    </h3>
                    <span className="text-[11px] text-stone-500">
                      ចុចចម្លងកូដ
                    </span>
                  </div>

                  <div className="h-3.5 w-full rounded-lg overflow-hidden flex border border-stone-200 mb-3">
                    <div
                      style={{
                        width: '60%',
                        backgroundColor: style.palette.dominant60.hex,
                      }}
                    />
                    <div
                      style={{
                        width: '30%',
                        backgroundColor: style.palette.secondary30.hex,
                      }}
                    />
                    <div
                      style={{
                        width: '10%',
                        backgroundColor: style.palette.accent10.hex,
                      }}
                    />
                  </div>

                  <div className="space-y-2">
                    {[
                      { pct: '60%', slot: style.palette.dominant60 },
                      { pct: '30%', slot: style.palette.secondary30 },
                      { pct: '10%', slot: style.palette.accent10 },
                    ].map(({ pct, slot }) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => handleCopyHex(slot.hex)}
                        className="w-full min-h-[48px] flex items-center justify-between gap-2.5 p-2 rounded-xl border border-stone-200 hover:bg-stone-50 transition-colors text-left"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="w-8 h-8 rounded-lg border border-stone-300 shrink-0"
                            style={{ backgroundColor: slot.hex }}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-stone-900 truncate">
                              {pct} · {slot.nameKm}
                            </p>
                            <p className="text-[11px] text-stone-500 truncate">
                              {slot.usageKm}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-stone-600 shrink-0 px-2 py-1 rounded-md bg-stone-100">
                          {copiedHex === slot.hex ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-700" />
                              បានចម្លង
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              {slot.hex}
                            </>
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2.5">
                  <h3 className="text-sm font-semibold text-stone-900 leading-[1.6]">
                    លក្ខណៈពិសេសសំខាន់ៗ
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-stone-700">
                    {style.featuresKm.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-1" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-1">
                  <span className="text-xs text-stone-500 block mb-1">
                    សម្ភារៈស្នូល · {style.idealRoomsKm}
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-stone-800">
                    {style.materialsKm.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Sticky Sheet Footer Actions (3 Requested Buttons) */}
            <div className="border-t border-stone-200 bg-white p-3.5 space-y-2 shrink-0 pb-safe">
              <button
                type="button"
                onClick={() => {
                  onApplyTo603010(style);
                  onClose();
                }}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-stone-900 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-stone-800 active:scale-[0.99] transition-all whitespace-nowrap"
              >
                <Palette className="w-4 h-4" />
                សាកល្បងពណ៌ ៦០-៣០-១០
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onCalculateBudget(style);
                    onClose();
                  }}
                  className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 bg-stone-50 text-stone-900 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-stone-100 transition-colors whitespace-nowrap"
                >
                  <Calculator className="w-4 h-4 text-amber-800" />
                  គណនាថវិកាស្ទីលនេះ
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSave(style.id)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                    isSaved
                      ? 'border-amber-700 bg-amber-50 text-amber-900'
                      : 'border-stone-300 text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  <Bookmark
                    className={`w-4 h-4 ${isSaved ? 'fill-amber-700 text-amber-700' : ''}`}
                  />
                  {isSaved ? 'បានរក្សាទុក' : 'រក្សាទុក'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
