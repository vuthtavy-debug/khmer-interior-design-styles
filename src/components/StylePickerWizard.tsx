import { ArrowLeft, ArrowRight, RotateCcw, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { INTERIOR_STYLES } from '../data/interiorData';
import { HomeTypeOption, InteriorStyle, StyleCategory } from '../types/interior';
import { ResilientStyleImage } from './ArchitecturalCardSvg';

type BudgetChoice = 'low' | 'mid' | 'high';

interface StylePickerWizardProps {
  open: boolean;
  onClose: () => void;
  onSelectStyle: (style: InteriorStyle) => void;
  containedInShell?: boolean;
}

const HOME_OPTIONS: { id: HomeTypeOption; titleKm: string; descKm: string }[] = [
  {
    id: 'condo',
    titleKm: 'ខុនដូ ឬអាផាតមិន',
    descKm: 'លំហសមល្មម ត្រូវការភាពស្រឡះ និងទូស្តុករបស់មានរបៀប',
  },
  {
    id: 'villa',
    titleKm: 'វីឡា ឬផ្ទះមានសួន',
    descKm: 'លំហធំទូលាយ បើកពន្លឺធម្មជាតិ និងមានសួនបៃតង',
  },
  {
    id: 'shophouse',
    titleKm: 'ផ្ទះល្វែង ឬ Shophouse',
    descKm: 'ផ្ទះក្នុងទីក្រុង ត្រូវការពន្លឺចូលខាងក្នុង និងមុខងារច្បាស់',
  },
];

const MOOD_OPTIONS: {
  id: Exclude<StyleCategory, 'all'>;
  titleKm: string;
  descKm: string;
}[] = [
  {
    id: 'calm-natural',
    titleKm: 'ស្ងប់ស្ងាត់ & ធម្មជាតិ',
    descKm: 'ស្រស់ស្រាយ ពន្លឺទន់ ឈើស្រាល ឬរុក្ខជាតិបៃតង',
  },
  {
    id: 'modern-luxury',
    titleKm: 'ទំនើប & ប្រណីត',
    descKm: 'ស្អាតទាន់សម័យ ថ្លៃថ្នូរ មានបន្ទាត់រចនាច្បាស់លាស់',
  },
  {
    id: 'culture-warm',
    titleKm: 'វប្បធម៌ & កក់ក្តៅ',
    descKm: 'មានអត្តសញ្ញាណជាតិ សិល្បៈ និងភាពស្និទ្ធស្នាល',
  },
];

const BUDGET_OPTIONS: { id: BudgetChoice; titleKm: string; descKm: string }[] = [
  {
    id: 'low',
    titleKm: 'សន្សំសំចៃ ($150 – $200/m²)',
    descKm: 'សង្កត់ធ្ងន់លើពណ៌ស្អាត សម្ភារៈសមរម្យ និងចំណាយតិច',
  },
  {
    id: 'mid',
    titleKm: 'មធ្យម ($200 – $330/m²)',
    descKm: 'តុល្យភាពល្អរវាងគុណភាពឈើ ក្រណាត់ និងភ្លើងបំភ្លឺ',
  },
  {
    id: 'high',
    titleKm: 'ប្រណីត ($330+/m²)',
    descKm: 'សម្ភារៈកំពូល ឈើប្រណីត ថ្មធម្មជាតិ និងទូបញ្ជាធ្វើផ្ទាល់',
  },
];

export function StylePickerWizard({
  open,
  onClose,
  onSelectStyle,
  containedInShell = false,
}: StylePickerWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [homeType, setHomeType] = useState<HomeTypeOption | null>(null);
  const [moodGroup, setMoodGroup] = useState<Exclude<StyleCategory, 'all'> | null>(
    null
  );
  const [budgetChoice, setBudgetChoice] = useState<BudgetChoice | null>(null);

  const recommendations = useMemo(() => {
    if (!homeType || !moodGroup || !budgetChoice) return [];

    const scored = INTERIOR_STYLES.map((style) => {
      let score = 0;
      if (style.category === moodGroup) score += 50;
      if (style.homeTypes.includes(homeType)) score += 30;

      const avgCost = (style.budgetPerSqmUsd[0] + style.budgetPerSqmUsd[1]) / 2;
      if (budgetChoice === 'low' && avgCost <= 245) score += 25;
      else if (budgetChoice === 'mid' && avgCost > 210 && avgCost <= 325) score += 25;
      else if (budgetChoice === 'high' && avgCost > 300) score += 25;
      else if (budgetChoice === 'low' && style.budgetPerSqmUsd[0] <= 190) score += 12;

      return { style, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 3).map((item) => item.style);
  }, [homeType, moodGroup, budgetChoice]);

  const handleReset = () => {
    setStep(1);
    setHomeType(null);
    setMoodGroup(null);
    setBudgetChoice(null);
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className={`${
            containedInShell ? 'absolute' : 'fixed'
          } inset-0 z-50 flex items-end @md:items-center justify-center`}
          role="dialog"
          aria-modal="true"
          aria-label="ជួយរើសស្ទីលឱ្យខ្ញុំ"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
            className="absolute inset-0 bg-stone-950/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 36 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full @md:max-w-lg max-h-[88%] bg-white rounded-t-3xl @md:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-5 pt-4 pb-3 border-b border-stone-200 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Sparkles className="w-4 h-4 text-amber-700 shrink-0" />
                <h2 className="text-[15px] font-semibold text-stone-900 leading-[1.55] truncate">
                  ជួយរើសស្ទីលឱ្យខ្ញុំ
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="បិទ"
                className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-stone-500 hover:bg-stone-100 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step Indicator */}
            {step <= 3 && (
              <div className="px-5 pt-3 space-y-1.5 shrink-0">
                <div className="flex items-center justify-between text-xs text-stone-500 tabular-nums">
                  <span>សំណួរទី {step} នៃ ៣</span>
                  <span>{Math.round((step / 3) * 100)}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-stone-100 overflow-hidden">
                  <div
                    className="h-full bg-amber-700 rounded-full transition-all duration-200"
                    style={{ width: `${(step / 3) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Body */}
            <div className="p-5 overflow-y-auto flex-1 space-y-4">
              {step === 1 && (
                <div className="space-y-3">
                  <h3 className="text-base @sm:text-lg font-semibold text-stone-900 leading-[1.55]">
                    ១. តើលំនៅដ្ឋានរបស់អ្នកជាប្រភេទណា?
                  </h3>
                  <div className="space-y-2.5">
                    {HOME_OPTIONS.map((opt) => {
                      const active = homeType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setHomeType(opt.id);
                            setStep(2);
                          }}
                          className={`w-full p-4 rounded-2xl border text-left transition-colors space-y-1 ${
                            active
                              ? 'border-amber-700 bg-amber-50/70'
                              : 'border-stone-200 hover:bg-stone-50'
                          }`}
                        >
                          <p className="text-sm font-semibold text-stone-900 leading-[1.6]">
                            {opt.titleKm}
                          </p>
                          <p className="text-xs text-stone-600">{opt.descKm}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-3">
                  <h3 className="text-base @sm:text-lg font-semibold text-stone-900 leading-[1.55]">
                    ២. តើអ្នកចង់បានអារម្មណ៍បែបណា?
                  </h3>
                  <div className="space-y-2.5">
                    {MOOD_OPTIONS.map((opt) => {
                      const active = moodGroup === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setMoodGroup(opt.id);
                            setStep(3);
                          }}
                          className={`w-full p-4 rounded-2xl border text-left transition-colors space-y-1 ${
                            active
                              ? 'border-amber-700 bg-amber-50/70'
                              : 'border-stone-200 hover:bg-stone-50'
                          }`}
                        >
                          <p className="text-sm font-semibold text-stone-900 leading-[1.6]">
                            {opt.titleKm}
                          </p>
                          <p className="text-xs text-stone-600">{opt.descKm}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-3">
                  <h3 className="text-base @sm:text-lg font-semibold text-stone-900 leading-[1.55]">
                    ៣. តើថវិកាប៉ាន់ស្មានរបស់អ្នកកម្រិតណា?
                  </h3>
                  <div className="space-y-2.5">
                    {BUDGET_OPTIONS.map((opt) => {
                      const active = budgetChoice === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setBudgetChoice(opt.id);
                            setStep(4);
                          }}
                          className={`w-full p-4 rounded-2xl border text-left transition-colors space-y-1 ${
                            active
                              ? 'border-amber-700 bg-amber-50/70'
                              : 'border-stone-200 hover:bg-stone-50'
                          }`}
                        >
                          <p className="text-sm font-semibold text-stone-900 tabular-nums leading-[1.6]">
                            {opt.titleKm}
                          </p>
                          <p className="text-xs text-stone-600">{opt.descKm}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-amber-800">
                      លទ្ធផលណែនាំសម្រាប់អ្នក
                    </p>
                    <h3 className="text-base @sm:text-lg font-semibold text-stone-900 leading-[1.55]">
                      ស្ទីលដែលស័ក្តិសមបំផុត ៣ ជម្រើស
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {recommendations.map((style, idx) => (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectStyle(style);
                        }}
                        className="w-full p-3 rounded-2xl border border-stone-200 hover:border-amber-700 bg-white text-left flex items-center gap-3.5 transition-colors"
                      >
                        <div className="w-24 aspect-[4/3] rounded-xl overflow-hidden bg-stone-200 shrink-0">
                          <ResilientStyleImage
                            imageUrl={style.imageUrl}
                            motif={style.svgMotif}
                            palette={style.palette}
                            alt={style.nameKm}
                          />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-amber-800 tabular-nums">
                              ជម្រើសទី {idx + 1}
                            </span>
                            <span className="text-[11px] font-semibold text-stone-700 tabular-nums">
                              ${style.budgetPerSqmUsd[0]}–${style.budgetPerSqmUsd[1]}/m²
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-stone-900 leading-[1.55] truncate">
                            {style.nameKm} ({style.nameEn})
                          </p>
                          <p className="text-xs text-stone-600 truncate">
                            {style.moodKm}
                          </p>
                          <div className="flex items-center gap-1.5 pt-0.5">
                            {[
                              style.palette.dominant60.hex,
                              style.palette.secondary30.hex,
                              style.palette.accent10.hex,
                            ].map((hex, i) => (
                              <span
                                key={`${hex}-${i}`}
                                className="w-4 h-4 rounded-full border border-stone-300"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                            <span className="text-[11px] text-stone-500 ml-1 inline-flex items-center gap-0.5">
                              មើលលម្អិត
                              <ArrowRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-stone-200 bg-stone-50 px-5 py-3 flex items-center justify-between gap-3 shrink-0 pb-safe">
              {step > 1 && step <= 3 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : 1))}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-xs sm:text-sm font-semibold text-stone-700 inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  ត្រឡប់ក្រោយ
                </button>
              ) : step === 4 ? (
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-xs sm:text-sm font-semibold text-stone-700 inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  ជ្រើសរើសម្តងទៀត
                </button>
              ) : (
                <span className="text-xs text-stone-500">
                  ជ្រើសរើសចម្លើយដើម្បីបន្ត
                </span>
              )}

              <button
                type="button"
                onClick={handleClose}
                className="min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-stone-600 hover:text-stone-900"
              >
                បិទ
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
