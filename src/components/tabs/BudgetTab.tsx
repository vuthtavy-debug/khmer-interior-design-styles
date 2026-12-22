import { X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { InteriorStyle } from '../../types/interior';

interface BudgetTabProps {
  selectedStyle?: InteriorStyle | null;
  onClearSelectedStyle?: () => void;
}

type RoomScope = 'living' | 'bedroom' | 'kitchen' | 'studio';
type QualityTier = 'budget' | 'standard' | 'luxury';

const ROOM_OPTIONS: { id: RoomScope; labelKm: string; defaultSqm: number }[] = [
  { id: 'living', labelKm: 'បន្ទប់ទទួលភ្ញៀវ', defaultSqm: 28 },
  { id: 'bedroom', labelKm: 'បន្ទប់គេង', defaultSqm: 18 },
  { id: 'kitchen', labelKm: 'ផ្ទះបាយ និងញ៉ាំបាយ', defaultSqm: 16 },
  { id: 'studio', labelKm: 'ខុនដូ ឬផ្ទះទាំងមូល', defaultSqm: 45 },
];

const TIER_OPTIONS: {
  id: QualityTier;
  labelKm: string;
  rateUsd: number;
  descKm: string;
}[] = [
  {
    id: 'budget',
    labelKm: 'សន្សំសំចៃ',
    rateUsd: 140,
    descKm: 'ថ្នាំលាបស្អាត សង្ហារិមត្រៀមស្រាប់ និងវាំងននធម្មតា',
  },
  {
    id: 'standard',
    labelKm: 'ស្តង់ដារទំនើប',
    rateUsd: 240,
    descKm: 'ឈើកែច្នៃល្អ ភ្លើង ៣ ស្រទាប់ និងតុបតែងតាមក្បួន ៦០-៣០-១០',
  },
  {
    id: 'luxury',
    labelKm: 'ប្រណីតខ្ពស់',
    rateUsd: 390,
    descKm: 'ឈើធម្មជាតិ ថ្មត្រាវើទីន ទូបញ្ជាធ្វើផ្ទាល់ និងចង្កៀងលង្ហិន',
  },
];

const KHR_PER_USD = 4100;

export function BudgetTab({
  selectedStyle = null,
  onClearSelectedStyle,
}: BudgetTabProps) {
  const [roomScope, setRoomScope] = useState<RoomScope>('living');
  const [areaSqm, setAreaSqm] = useState<number>(28);
  const [tier, setTier] = useState<QualityTier>('standard');

  const selectedTier =
    TIER_OPTIONS.find((t) => t.id === tier) ?? TIER_OPTIONS[1];

  const styleRateUsd = selectedStyle
    ? Math.round(
        (selectedStyle.budgetPerSqmUsd[0] + selectedStyle.budgetPerSqmUsd[1]) /
          2
      )
    : null;

  const activeRateUsd = styleRateUsd ?? selectedTier.rateUsd;
  const activeModeLabel = selectedStyle
    ? selectedStyle.nameKm
    : selectedTier.labelKm;

  const estimate = useMemo(() => {
    const safeArea = Math.max(4, Math.min(300, areaSqm));
    const totalUsd = safeArea * activeRateUsd;
    const totalKhr = totalUsd * KHR_PER_USD;

    const breakdown = [
      {
        labelKm: 'ជញ្ជាំង ថ្នាំលាប និងកម្រាល (60%)',
        pct: 28,
        usd: Math.round(totalUsd * 0.28),
      },
      {
        labelKm: 'គ្រឿងសង្ហារិម និងទូឈើ (30%)',
        pct: 46,
        usd: Math.round(totalUsd * 0.46),
      },
      {
        labelKm: 'អំពូលភ្លើង និងប្រព័ន្ធភ្លើង',
        pct: 12,
        usd: Math.round(totalUsd * 0.12),
      },
      {
        labelKm: 'វាំងនន កម្រាលព្រំ និងគ្រឿងតុបតែង (10%)',
        pct: 14,
        usd: Math.round(totalUsd * 0.14),
      },
    ];

    return { totalUsd, totalKhr, breakdown };
  }, [areaSqm, activeRateUsd]);

  const handleRoomChange = (id: RoomScope, defaultSqm: number) => {
    setRoomScope(id);
    setAreaSqm(defaultSqm);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg @sm:text-2xl font-semibold text-stone-900 leading-[1.55]">
          គណនាថវិកាតុបតែងបន្ទប់
        </h1>
        <p className="text-xs @sm:text-sm text-stone-600 mt-1">
          ប៉ាន់ស្មានថវិកាតាមទំហំម៉ែត្រការ៉េ (m²) និងកម្រិតសម្ភារៈ
        </p>
      </div>

      {selectedStyle && styleRateUsd !== null && (
        <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 flex flex-col @sm:flex-row @sm:items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <p className="text-xs font-semibold text-amber-800">
              កំពុងគណនាតាមស្ទីលដែលបានជ្រើសរើស
            </p>
            <p className="text-sm @sm:text-[15px] font-semibold text-stone-900 leading-[1.6] truncate">
              {selectedStyle.nameKm} ({selectedStyle.nameEn})
            </p>
            <p className="text-xs text-stone-700 tabular-nums">
              តម្លៃប៉ាន់ស្មាន ${selectedStyle.budgetPerSqmUsd[0]}–$
              {selectedStyle.budgetPerSqmUsd[1]}/m² · មធ្យម ~${styleRateUsd}/m²
            </p>
          </div>
          {onClearSelectedStyle && (
            <button
              type="button"
              onClick={onClearSelectedStyle}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-amber-300 bg-white text-xs sm:text-sm font-semibold text-stone-800 inline-flex items-center justify-center gap-1.5 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0"
            >
              <X className="w-4 h-4" />
              ប្តូរទៅកម្រិតទូទៅ
            </button>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 @lg:grid-cols-12 gap-5 items-start">
        {/* Controls */}
        <div className="@lg:col-span-7 bg-white rounded-3xl border border-stone-200 p-5 space-y-5">
          {/* Room Type */}
          <div className="space-y-2.5">
            <label className="text-sm font-bold text-stone-900 block">
              ១. ជ្រើសរើសប្រភេទលំហ
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {ROOM_OPTIONS.map((r) => {
                const active = roomScope === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleRoomChange(r.id, r.defaultSqm)}
                    className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-stone-50 text-stone-800 hover:bg-stone-100'
                    }`}
                  >
                    {r.labelKm}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Area Slider */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="area-sqm-range"
                className="text-sm font-bold text-stone-900"
              >
                ២. ទំហំផ្ទៃក្រឡា (m²)
              </label>
              <span className="text-base font-bold text-amber-800 tabular-nums">
                {areaSqm} m²
              </span>
            </div>
            <input
              id="area-sqm-range"
              type="range"
              min={6}
              max={150}
              step={1}
              value={areaSqm}
              onChange={(e) => setAreaSqm(Number(e.target.value))}
              className="w-full accent-amber-700 cursor-pointer"
            />
            <div className="flex justify-between text-xs text-stone-500 tabular-nums">
              <span>6 m²</span>
              <span>50 m²</span>
              <span>100 m²</span>
              <span>150 m²</span>
            </div>
          </div>

          {/* Quality Tier */}
          <div className="space-y-2.5">
            <span className="text-sm font-bold text-stone-900 block">
              ៣. កម្រិតសម្ភារៈ និងការតុបតែង
            </span>
            <div className="grid grid-cols-1 @sm:grid-cols-3 gap-2.5">
              {TIER_OPTIONS.map((t) => {
                const active = !selectedStyle && tier === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      onClearSelectedStyle?.();
                      setTier(t.id);
                    }}
                    className={`p-3.5 rounded-2xl border text-left transition-colors space-y-1 ${
                      active
                        ? 'border-amber-700 bg-amber-50/70'
                        : 'border-stone-200 bg-white hover:bg-stone-50'
                    }`}
                  >
                    <p className="text-[13.5px] font-semibold text-stone-900 leading-[1.55]">
                      {t.labelKm}
                    </p>
                    <p className="text-xs font-semibold text-amber-800 tabular-nums">
                      ~${t.rateUsd}/m²
                    </p>
                    <p className="text-xs text-stone-600 leading-[1.6]">
                      {t.descKm}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Summary Output */}
        <div className="@lg:col-span-5 bg-white rounded-3xl border border-stone-200 p-5 space-y-5">
          <div className="border-b border-stone-200 pb-4 space-y-1">
            <p className="text-xs text-stone-500">
              ថវិកាប៉ាន់ស្មានសរុប ({areaSqm} m² · {activeModeLabel})
            </p>
            <p className="text-3xl font-bold text-stone-900 tabular-nums">
              ${estimate.totalUsd.toLocaleString()}
            </p>
            <p className="text-sm font-medium text-stone-600 tabular-nums">
              ≈ {estimate.totalKhr.toLocaleString()} ៛
            </p>
          </div>

          <div className="space-y-3.5">
            <h2 className="text-sm font-semibold text-stone-900 leading-[1.6]">
              ការបែងចែកថវិកាតាមផ្នែក
            </h2>
            {estimate.breakdown.map((row) => (
              <div key={row.labelKm} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="text-stone-700">{row.labelKm}</span>
                  <span className="font-bold text-stone-900 tabular-nums shrink-0">
                    ${row.usd.toLocaleString()} ({row.pct}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-stone-100 overflow-hidden">
                  <div
                    className="h-full bg-amber-700 rounded-full"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-stone-500 pt-2 border-t border-stone-100">
            ចំណាំ៖ តួលេខនេះជាការប៉ាន់ស្មានមធ្យមសម្រាប់ទីផ្សារកម្ពុជា និងអាចប្រែប្រួលតាមម៉ាកសម្ភារៈជាក់ស្តែង។
          </p>
        </div>
      </div>
    </div>
  );
}
