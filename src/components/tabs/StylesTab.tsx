import { Bookmark, Search, Sparkles, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { INTERIOR_STYLES } from '../../data/interiorData';
import { InteriorStyle, StyleCategory } from '../../types/interior';
import { ResilientStyleImage } from '../ArchitecturalCardSvg';

interface StylesTabProps {
  onSelectStyle: (style: InteriorStyle) => void;
  savedStyleIds: string[];
  onToggleSave: (styleId: string) => void;
  onOpenPicker: () => void;
}

const CATEGORIES: { id: StyleCategory; labelKm: string }[] = [
  { id: 'all', labelKm: 'ទាំងអស់' },
  { id: 'calm-natural', labelKm: 'ស្ងប់ស្ងាត់ & ធម្មជាតិ' },
  { id: 'modern-luxury', labelKm: 'ទំនើប & ប្រណីត' },
  { id: 'culture-warm', labelKm: 'វប្បធម៌ & កក់ក្តៅ' },
];

export function StylesTab({
  onSelectStyle,
  savedStyleIds,
  onToggleSave,
  onOpenPicker,
}: StylesTabProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<StyleCategory>('all');

  const categoryCounts = useMemo(() => {
    const counts: Record<StyleCategory, number> = {
      all: INTERIOR_STYLES.length,
      'calm-natural': 0,
      'modern-luxury': 0,
      'culture-warm': 0,
    };
    for (const style of INTERIOR_STYLES) {
      counts[style.category] += 1;
    }
    return counts;
  }, []);

  const filteredStyles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INTERIOR_STYLES.filter((style) => {
      const matchesCat = category === 'all' || style.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        style.nameKm.toLowerCase().includes(q) ||
        style.nameEn.toLowerCase().includes(q) ||
        style.moodKm.toLowerCase().includes(q) ||
        style.summaryKm.toLowerCase().includes(q) ||
        style.materialsKm.some((m) => m.toLowerCase().includes(q)) ||
        style.featuresKm.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  return (
    <div className="space-y-5">
      {/* Header + Style Picker CTA */}
      <div className="flex flex-col @md:flex-row @md:items-end justify-between gap-3.5">
        <div>
          <h1 className="text-lg @md:text-2xl font-semibold text-stone-900 leading-[1.55]">
            ស្ទីលតុបតែងគេហដ្ឋានទាំង {INTERIOR_STYLES.length}
          </h1>
          <p className="text-xs @md:text-sm text-stone-600 mt-1">
            ស្វែងរក ច្រោះប្រភេទ ឬឱ្យកម្មវិធីជួយណែនាំស្ទីលស័ក្តិសមសម្រាប់ផ្ទះអ្នក
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenPicker}
          className="min-h-[44px] px-4 py-2.5 rounded-xl bg-amber-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-amber-900 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          ជួយរើសស្ទីលឱ្យខ្ញុំ
        </button>
      </div>

      {/* Search Box */}
      <div className="relative w-full">
        <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ស្វែងរកតាមឈ្មោះស្ទីល អារម្មណ៍ ឬសម្ភារៈ..."
          aria-label="ស្វែងរកស្ទីលតុបតែង"
          className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-xl border border-stone-300 bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-amber-700"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="សម្អាតការស្វែងរក"
            className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-stone-400 hover:text-stone-700"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category Filter Buttons (Balanced 2-row wrap on mobile, 1-row on wide screens) */}
      <div className="flex flex-wrap items-center gap-1.5 @sm:gap-2">
        {CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              aria-pressed={active}
              className={`min-h-[44px] px-2.5 @sm:px-3.5 py-2 rounded-xl border transition-colors inline-flex items-center justify-center gap-1 ${
                active
                  ? 'bg-stone-900 border-stone-900 text-white'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              <span className="text-[11.5px] @sm:text-xs @md:text-[13px] font-semibold leading-[1.55] whitespace-nowrap">
                {cat.labelKm}
              </span>
              <span
                className={`text-[11px] font-semibold tabular-nums shrink-0 ${
                  active ? 'text-stone-300' : 'text-stone-400'
                }`}
              >
                ({categoryCounts[cat.id]})
              </span>
            </button>
          );
        })}
      </div>

      {/* Result Count */}
      {(query.trim() !== '' || category !== 'all') && (
        <p className="text-xs text-stone-500 tabular-nums">
          បង្ហាញលទ្ធផល {filteredStyles.length} / {INTERIOR_STYLES.length} ស្ទីល
        </p>
      )}

      {/* Styles Grid */}
      {filteredStyles.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center space-y-3">
          <p className="text-base font-semibold text-stone-900">
            មិនមានស្ទីលត្រូវនឹងការស្វែងរក "{query}" ទេ
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-stone-900 text-white text-sm font-semibold"
          >
            បង្ហាញស្ទីលទាំង {INTERIOR_STYLES.length}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 @md:grid-cols-2 @lg:grid-cols-3 gap-4">
          {filteredStyles.map((style) => {
            const isSaved = savedStyleIds.includes(style.id);
            return (
              <article
                key={style.id}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col hover:border-stone-300 transition-colors"
              >
                <div className="relative aspect-[4/3] w-full bg-stone-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => onSelectStyle(style)}
                    className="w-full h-full block text-left"
                    aria-label={`មើលលម្អិត ${style.nameKm}`}
                  >
                    <ResilientStyleImage
                      imageUrl={style.imageUrl}
                      motif={style.svgMotif}
                      palette={style.palette}
                      alt={style.nameKm}
                      className="hover:scale-[1.03] transition-transform duration-500"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSave(style.id)}
                    aria-label={isSaved ? 'ដកចេញពីរក្សាទុក' : 'រក្សាទុកស្ទីល'}
                    className={`absolute top-3 right-3 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center transition-colors ${
                      isSaved
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : 'bg-white/90 text-stone-700 hover:bg-white'
                    }`}
                  >
                    <Bookmark
                      className={`w-4 h-4 ${isSaved ? 'fill-amber-700 text-amber-700' : ''}`}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectStyle(style)}
                  className="p-4 @md:p-5 flex-1 flex flex-col justify-between gap-3.5 text-left"
                >
                  <div className="space-y-1.5 w-full">
                    <p className="text-[11px] leading-[1.6] font-normal text-stone-500">
                      {style.categoryLabelKm} · {style.nameEn}
                    </p>
                    <h2 className="text-[15px] @md:text-base leading-[1.6] font-semibold text-stone-900">
                      {style.nameKm}
                    </h2>
                    <p className="text-[13px] leading-[1.75] text-amber-800 font-medium">
                      អារម្មណ៍៖ {style.moodKm}
                    </p>
                  </div>

                  {/* At-a-glance 60-30-10 color dots + $/m² */}
                  <div className="space-y-2 pt-2.5 border-t border-stone-100 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-5 h-5 rounded-full border border-stone-300"
                          style={{ backgroundColor: style.palette.dominant60.hex }}
                          title={`60% ${style.palette.dominant60.nameKm}`}
                        />
                        <span
                          className="w-4 h-4 rounded-full border border-stone-300"
                          style={{ backgroundColor: style.palette.secondary30.hex }}
                          title={`30% ${style.palette.secondary30.nameKm}`}
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-stone-300"
                          style={{ backgroundColor: style.palette.accent10.hex }}
                          title={`10% ${style.palette.accent10.nameKm}`}
                        />
                        <span className="text-[11px] text-stone-500 ml-1 tabular-nums">
                          60-30-10
                        </span>
                      </div>

                      <span className="text-xs font-bold text-stone-900 tabular-nums">
                        ${style.budgetPerSqmUsd[0]}–${style.budgetPerSqmUsd[1]}/m²
                      </span>
                    </div>

                    <div className="h-2 w-full rounded-full overflow-hidden flex border border-stone-200">
                      <span
                        style={{
                          width: '60%',
                          backgroundColor: style.palette.dominant60.hex,
                        }}
                      />
                      <span
                        style={{
                          width: '30%',
                          backgroundColor: style.palette.secondary30.hex,
                        }}
                      />
                      <span
                        style={{
                          width: '10%',
                          backgroundColor: style.palette.accent10.hex,
                        }}
                      />
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
