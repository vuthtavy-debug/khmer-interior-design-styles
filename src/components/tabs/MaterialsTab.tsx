import { Sun } from 'lucide-react';
import { useState } from 'react';
import { MATERIAL_SPECS } from '../../data/interiorData';

const KELVIN_STOPS = [
  {
    k: 2400,
    labelKm: 'កក់ក្តៅជ្រៅ (Sunset)',
    color: '#FFB86B',
    bgTint: 'rgba(255, 184, 107, 0.22)',
    useKm: 'យ៉រមុខផ្ទះ ចង្កៀងតុពេលយប់ និងបន្ទប់សម្រាក',
  },
  {
    k: 2700,
    labelKm: 'កក់ក្តៅទន់ (Warm White)',
    color: '#FFD199',
    bgTint: 'rgba(255, 209, 153, 0.18)',
    useKm: 'បន្ទប់ទទួលភ្ញៀវ និងបន្ទប់គេង — ពេញនិយមបំផុត',
  },
  {
    k: 3000,
    labelKm: 'កក់ក្តៅស្រស់ (Soft Warm)',
    color: '#FFE3BF',
    bgTint: 'rgba(255, 227, 191, 0.14)',
    useKm: 'បន្ទប់ទទួលទានអាហារ បន្ទប់ទឹក និងចង្ក្រានបាយ',
  },
  {
    k: 4000,
    labelKm: 'ភ្លឺធម្មជាតិ (Neutral)',
    color: '#FFF6E8',
    bgTint: 'rgba(255, 246, 232, 0.08)',
    useKm: 'បន្ទប់ធ្វើការ កន្លែងចម្អិនអាហារ និងកញ្ចក់តុបតែងមុខ',
  },
  {
    k: 5000,
    labelKm: 'ភ្លឺថ្ងៃត្រង់ (Daylight)',
    color: '#F3F8FF',
    bgTint: 'rgba(220, 235, 255, 0.15)',
    useKm: 'ឃ្លាំង ហាងលក់ទំនិញ ឬកន្លែងត្រូវការពន្លឺច្បាស់ខ្លាំង',
  },
];

export function MaterialsTab() {
  const [kelvinIdx, setKelvinIdx] = useState(1);
  const currentKelvin = KELVIN_STOPS[kelvinIdx];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg @sm:text-2xl font-semibold text-stone-900 leading-[1.55]">
          សម្ភារៈតុបតែង និងពន្លឺក្នុងផ្ទះ
        </h1>
        <p className="text-xs @sm:text-sm text-stone-600 mt-1">
          ស្វែងយល់ពីសម្ភារៈធម្មជាតិ និងសាកល្បងសីតុណ្ហភាពពណ៌ពន្លឺ (Kelvin)
        </p>
      </div>

      {/* Interactive Kelvin Lighting Simulator */}
      <section className="bg-white rounded-3xl border border-stone-200 p-4 @sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base @sm:text-lg font-semibold text-stone-900 leading-[1.55]">
              សាកល្បងសីតុណ្ហភាពពន្លឺ (Color Temperature)
            </h2>
            <p className="text-xs sm:text-sm text-stone-500">
              ជ្រើសរើសកម្រិត Kelvin ដើម្បីមើលឥទ្ធិពលពន្លឺលើជញ្ជាំង និងឈើក្នុងបន្ទប់
            </p>
          </div>
          <span className="text-sm font-bold text-amber-800 tabular-nums">
            {currentKelvin.k}K · {currentKelvin.labelKm}
          </span>
        </div>

        {/* Simulated Wall & Lamp Box */}
        <div
          className="relative rounded-2xl border border-stone-200 p-5 @sm:p-7 overflow-hidden transition-colors duration-300"
          style={{ backgroundColor: '#EAE4DA' }}
        >
          <div
            className="absolute inset-0 transition-colors duration-300 pointer-events-none"
            style={{ backgroundColor: currentKelvin.bgTint }}
          />
          <div className="relative flex flex-col @sm:flex-row items-start @sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center border border-stone-300 shadow-md transition-colors duration-300 shrink-0"
                style={{ backgroundColor: currentKelvin.color }}
              >
                <Sun className="w-7 h-7 text-stone-800" />
              </div>
              <div>
                <p className="text-xl font-bold text-stone-900 tabular-nums">
                  {currentKelvin.k}K
                </p>
                <p className="text-sm font-medium text-stone-800">
                  {currentKelvin.labelKm}
                </p>
              </div>
            </div>

            <div className="bg-white/90 backdrop-blur-xs rounded-xl border border-stone-200 px-4 py-3 text-sm text-stone-800 max-w-md">
              <span className="text-xs text-stone-500 block">
                ទីតាំងស័ក្តិសម៖
              </span>
              {currentKelvin.useKm}
            </div>
          </div>
        </div>

        {/* Kelvin Selector Buttons */}
        <div className="grid grid-cols-2 @sm:grid-cols-5 gap-2">
          {KELVIN_STOPS.map((stop, idx) => {
            const active = idx === kelvinIdx;
            return (
              <button
                key={stop.k}
                type="button"
                onClick={() => setKelvinIdx(idx)}
                className={`min-h-[44px] px-3 py-2 rounded-xl border text-left transition-colors ${
                  active
                    ? 'border-stone-900 bg-stone-900 text-white'
                    : 'border-stone-200 bg-stone-50 text-stone-800 hover:bg-stone-100'
                }`}
              >
                <span className="block text-sm font-bold tabular-nums">
                  {stop.k}K
                </span>
                <span
                  className={`block text-[11px] truncate ${
                    active ? 'text-stone-300' : 'text-stone-500'
                  }`}
                >
                  {stop.labelKm.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Materials Grid */}
      <section className="space-y-4">
        <h2 className="text-base @sm:text-lg font-semibold text-stone-900 leading-[1.55]">
          សម្ភារៈស្នូលទាំង ៦ ប្រភេទ
        </h2>
        <div className="grid grid-cols-1 @md:grid-cols-2 @lg:grid-cols-3 gap-4">
          {MATERIAL_SPECS.map((mat) => (
            <article
              key={mat.id}
              className="bg-white rounded-2xl border border-stone-200 p-5 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-stone-500">
                      {mat.categoryKm} · {mat.nameEn}
                    </p>
                    <h3 className="text-[15px] font-semibold text-stone-900 leading-[1.6] mt-0.5">
                      {mat.nameKm}
                    </h3>
                  </div>
                  <div className="flex -space-x-1.5 shrink-0">
                    {mat.swatchColors.map((hex) => (
                      <span
                        key={hex}
                        className="w-6 h-6 rounded-full border-2 border-white shadow-xs"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-stone-700 leading-relaxed">
                  {mat.textureNoteKm}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100 space-y-1.5 text-xs">
                <p className="text-stone-600">
                  <span className="font-semibold text-stone-900">ប្រើសម្រាប់៖ </span>
                  {mat.bestForKm}
                </p>
                <p className="text-stone-600">
                  <span className="font-semibold text-stone-900">ថែទាំ៖ </span>
                  {mat.careTipKm}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
