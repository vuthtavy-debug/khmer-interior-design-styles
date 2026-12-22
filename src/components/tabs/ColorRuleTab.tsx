import { BookmarkPlus, Check, Copy, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { CURATED_60_30_10_PRESETS } from '../../data/interiorData';
import { ColorRulePalette } from '../../types/interior';
import { LivingRoom603010Preview } from '../LivingRoom603010Preview';

interface ColorRuleTabProps {
  activePalette: ColorRulePalette;
  onChangePalette: (palette: ColorRulePalette) => void;
  onSaveCustomPalette: (palette: ColorRulePalette) => void;
}

const SWATCH_SUGGESTIONS = {
  '60': [
    { hex: '#F3EFE8', nameKm: 'សក្បុសកំបោរ' },
    { hex: '#EAE4DA', nameKm: 'ប៊ែហ្សដីខ្សាច់' },
    { hex: '#F6F5F2', nameKm: 'សភ្លុកស្អាត' },
    { hex: '#E4E7E4', nameKm: 'ប្រផេះបៃតងស្រាល' },
    { hex: '#DDD2C2', nameKm: 'ឥដ្ឋលាបកំបោរ' },
    { hex: '#2B2B2B', nameKm: 'ប្រផេះងងឹត (Dark)' },
  ],
  '30': [
    { hex: '#8C5E3C', nameKm: 'ត្នោតឈើទាល' },
    { hex: '#C4A882', nameKm: 'ឈើ Oak ស្រាល' },
    { hex: '#7D927E', nameKm: 'បៃតង Sage' },
    { hex: '#ACA59B', nameKm: 'Greige កក់ក្តៅ' },
    { hex: '#4C6B82', nameKm: 'ខៀវស្លេត' },
    { hex: '#6B4830', nameKm: 'ឈើ Walnut' },
  ],
  '10': [
    { hex: '#4A6B5D', nameKm: 'បៃតងសេរ៉ាមិច' },
    { hex: '#C45A3B', nameKm: 'ដីដុត Terracotta' },
    { hex: '#B8924A', nameKm: 'មាសលង្ហិន' },
    { hex: '#262422', nameKm: 'ធ្យូងខ្មៅ' },
    { hex: '#3B6342', nameKm: 'បៃតងស្លឹកឈើ' },
    { hex: '#C57B57', nameKm: 'ទឹកក្រូចដី' },
  ],
};

export function ColorRuleTab({
  activePalette,
  onChangePalette,
  onSaveCustomPalette,
}: ColorRuleTabProps) {
  const [activeLayer, setActiveLayer] = useState<'60' | '30' | '10'>('60');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState(false);

  const updateSlotColor = (
    layer: '60' | '30' | '10',
    hex: string,
    nameKm?: string
  ) => {
    const next: ColorRulePalette = {
      ...activePalette,
      id: `custom-${Date.now()}`,
      titleKm: 'ឈុតពណ៌ផ្ទាល់ខ្លួន',
      titleEn: 'Custom 60-30-10 Mix',
      dominant60:
        layer === '60'
          ? {
              ...activePalette.dominant60,
              hex,
              nameKm: nameKm ?? hex.toUpperCase(),
            }
          : activePalette.dominant60,
      secondary30:
        layer === '30'
          ? {
              ...activePalette.secondary30,
              hex,
              nameKm: nameKm ?? hex.toUpperCase(),
            }
          : activePalette.secondary30,
      accent10:
        layer === '10'
          ? {
              ...activePalette.accent10,
              hex,
              nameKm: nameKm ?? hex.toUpperCase(),
            }
          : activePalette.accent10,
    };
    onChangePalette(next);
  };

  const handleCopy = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1400);
  };

  const handleSave = () => {
    onSaveCustomPalette(activePalette);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
  };

  const currentSlot =
    activeLayer === '60'
      ? activePalette.dominant60
      : activeLayer === '30'
      ? activePalette.secondary30
      : activePalette.accent10;

  return (
    <div className="space-y-6">
      <div className="flex flex-col @sm:flex-row @sm:items-end justify-between gap-3.5">
        <div>
          <h1 className="text-lg @sm:text-2xl font-semibold text-stone-900 leading-[1.55]">
            ឧបករណ៍ផ្គូផ្គងពណ៌ ៦០-៣០-១០
          </h1>
          <p className="text-xs @sm:text-sm text-stone-600 mt-1">
            ចុចលើផ្នែកណាមួយនៃបន្ទប់គំរូ ឬជ្រើសរើសស្រទាប់ពណ៌ខាងក្រោម
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChangePalette(CURATED_60_30_10_PRESETS[0])}
            className="min-h-[44px] px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-stone-700 text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-stone-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            កំណត់ឡើងវិញ
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-stone-900 text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-stone-800 whitespace-nowrap shrink-0"
          >
            {justSaved ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                បានរក្សាទុក
              </>
            ) : (
              <>
                <BookmarkPlus className="w-4 h-4" />
                រក្សាទុកពណ៌នេះ
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Split: Live Room Preview + Controls */}
      <div className="grid grid-cols-1 @lg:grid-cols-12 gap-5 items-start">
        <div className="@lg:col-span-7 space-y-4">
          <LivingRoom603010Preview
            palette={activePalette}
            activeLayer={activeLayer}
            onSelectLayer={setActiveLayer}
          />

          {/* Visual Proportion Ratio Meter */}
          <div className="bg-white rounded-2xl border border-stone-200 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold text-stone-900">
                {activePalette.titleKm}
              </span>
              <span className="text-stone-500 tabular-nums">60% · 30% · 10%</span>
            </div>
            <div className="h-5 w-full rounded-xl overflow-hidden flex border border-stone-200">
              <button
                type="button"
                onClick={() => setActiveLayer('60')}
                style={{
                  width: '60%',
                  backgroundColor: activePalette.dominant60.hex,
                }}
                aria-label="កែពណ៌ 60%"
                className="h-full transition-opacity hover:opacity-90"
              />
              <button
                type="button"
                onClick={() => setActiveLayer('30')}
                style={{
                  width: '30%',
                  backgroundColor: activePalette.secondary30.hex,
                }}
                aria-label="កែពណ៌ 30%"
                className="h-full transition-opacity hover:opacity-90"
              />
              <button
                type="button"
                onClick={() => setActiveLayer('10')}
                style={{
                  width: '10%',
                  backgroundColor: activePalette.accent10.hex,
                }}
                aria-label="កែពណ៌ 10%"
                className="h-full transition-opacity hover:opacity-90"
              />
            </div>
          </div>
        </div>

        {/* Layer Customizer Panel */}
        <div className="@lg:col-span-5 bg-white rounded-2xl border border-stone-200 p-4 @md:p-5 space-y-4">
          {/* Layer Selector Tabs */}
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-stone-100 rounded-xl">
            {[
              { id: '60' as const, label: '៦០% គោល' },
              { id: '30' as const, label: '៣០% បន្ទាប់' },
              { id: '10' as const, label: '១០% លេចធ្លោ' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveLayer(item.id)}
                className={`min-h-[44px] px-1.5 @sm:px-2 py-2 rounded-lg text-[11px] @sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  activeLayer === item.id
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Active Layer Details + Native Color Input */}
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-stone-200">
            <div className="flex items-center gap-3 min-w-0">
              <label className="relative w-12 h-12 rounded-xl border border-stone-300 overflow-hidden cursor-pointer shrink-0">
                <span
                  className="block w-full h-full"
                  style={{ backgroundColor: currentSlot.hex }}
                />
                <input
                  type="color"
                  value={currentSlot.hex}
                  onChange={(e) => updateSlotColor(activeLayer, e.target.value)}
                  aria-label="ជ្រើសរើសពណ៌ផ្ទាល់ខ្លួន"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </label>
              <div className="min-w-0">
                <p className="text-[13.5px] font-semibold text-stone-900 leading-[1.55] truncate">
                  {currentSlot.nameKm}
                </p>
                <p className="text-xs text-stone-500 truncate">
                  {currentSlot.usageKm}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(currentSlot.hex)}
              className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-xs font-mono text-stone-800 inline-flex items-center gap-1.5 hover:bg-stone-100 shrink-0"
            >
              {copiedHex === currentSlot.hex ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  បានចម្លង
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  {currentSlot.hex.toUpperCase()}
                </>
              )}
            </button>
          </div>

          {/* Curated Swatches for Selected Layer */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-stone-600">
              ពណ៌ណែនាំសម្រាប់ស្រទាប់ {activeLayer}%
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SWATCH_SUGGESTIONS[activeLayer].map((swatch) => {
                const isSelected =
                  currentSlot.hex.toLowerCase() === swatch.hex.toLowerCase();
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() =>
                      updateSlotColor(activeLayer, swatch.hex, swatch.nameKm)
                    }
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-left flex items-center gap-2.5 transition-colors ${
                      isSelected
                        ? 'border-amber-700 bg-amber-50/70'
                        : 'border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-md border border-stone-300 shrink-0"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="text-xs font-medium text-stone-800 truncate">
                      {swatch.nameKm}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Presets Strip */}
      <section className="space-y-3">
        <h2 className="text-base @sm:text-lg font-semibold text-stone-900 leading-[1.55]">
          ឈុតពណ៌គំរូតាមស្ទីលនីមួយៗ
        </h2>
        <div className="grid grid-cols-2 @lg:grid-cols-4 gap-3 items-stretch">
          {CURATED_60_30_10_PRESETS.map((preset) => {
            const isCurrent =
              preset.dominant60.hex === activePalette.dominant60.hex &&
              preset.secondary30.hex === activePalette.secondary30.hex &&
              preset.accent10.hex === activePalette.accent10.hex;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onChangePalette(preset)}
                className={`p-3.5 @md:p-4 rounded-2xl border text-left transition-colors flex flex-col justify-start gap-2.5 h-full ${
                  isCurrent
                    ? 'bg-amber-50/60 border-amber-700'
                    : 'bg-white border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="h-6 w-full rounded-lg overflow-hidden flex border border-stone-200 shrink-0">
                  <span
                    style={{
                      width: '60%',
                      backgroundColor: preset.dominant60.hex,
                    }}
                  />
                  <span
                    style={{
                      width: '30%',
                      backgroundColor: preset.secondary30.hex,
                    }}
                  />
                  <span
                    style={{
                      width: '10%',
                      backgroundColor: preset.accent10.hex,
                    }}
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-[12.5px] @sm:text-[13.5px] font-semibold text-stone-900 leading-[1.7] break-words">
                    {preset.titleKm}
                  </p>
                  <p className="text-[11px] @sm:text-xs text-stone-500 leading-[1.45] break-words">
                    {preset.titleEn}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
