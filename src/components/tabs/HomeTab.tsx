import { ArrowRight, Bookmark, Compass, Palette, Sparkles } from 'lucide-react';
import { INTERIOR_STYLES } from '../../data/interiorData';
import { InteriorStyle, TabId } from '../../types/interior';
import { ResilientStyleImage } from '../ArchitecturalCardSvg';

interface HomeTabProps {
  onNavigateTab: (tab: TabId) => void;
  onSelectStyle: (style: InteriorStyle) => void;
  savedStyleIds: string[];
}

export function HomeTab({
  onNavigateTab,
  onSelectStyle,
  savedStyleIds,
}: HomeTabProps) {
  const heroStyle = INTERIOR_STYLES[0];
  const totalStyles = INTERIOR_STYLES.length;
  const featuredStyles = [
    INTERIOR_STYLES[8], // Wabi-Sabi
    INTERIOR_STYLES[9], // Biophilic
    INTERIOR_STYLES[10], // Quiet Luxury
    INTERIOR_STYLES[15], // Khmer Heritage Fusion
  ];

  return (
    <div className="space-y-6 @md:space-y-8">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 @lg:grid-cols-12 gap-0 @lg:gap-6 items-stretch bg-white rounded-3xl border border-stone-200 overflow-hidden">
        <div className="@lg:col-span-6 p-3 @sm:p-5 @md:p-8 flex flex-col justify-between gap-4 @sm:gap-5">
          <div className="space-y-2.5">
            <p className="text-xs font-medium text-amber-800">
              មគ្គុទ្ទេសក៍រចនាផ្ទៃក្នុង · ក្បួនពណ៌ ៦០-៣០-១០
            </p>
            <h1 className="text-[17px] @sm:text-xl @lg:text-3xl font-semibold text-stone-900 leading-[1.55] text-balance">
              ស្ទីលតុបតែងគេហដ្ឋាន និងសិល្បៈផ្គូផ្គងពណ៌ប្រកបដោយតុល្យភាព
            </h1>
            <p className="text-xs @sm:text-base text-stone-600 leading-relaxed max-w-xl">
              រុករកស្ទីលតុបតែងផ្ទះទាំង {totalStyles} ប្រភេទ សាកល្បងផ្គូផ្គងពណ៌តាមក្បួន ៦០-៣០-១០ ផ្ទាល់ភ្នែក គណនាថវិកា និងរៀបចំបញ្ជីការងារសម្រាប់គ្រប់បន្ទប់។
            </p>
          </div>

          <div className="flex flex-nowrap items-center gap-2.5 w-full">
            <button
              type="button"
              onClick={() => onNavigateTab('color-rule')}
              className="flex-1 @lg:flex-none min-w-0 min-h-[44px] px-3 @sm:px-4 @md:px-5 py-2 rounded-xl bg-stone-900 text-white text-xs @sm:text-[13px] @md:text-sm font-semibold inline-flex items-center justify-center gap-1.5 @sm:gap-2 hover:bg-stone-800 active:scale-[0.99] transition-all whitespace-nowrap"
            >
              <Palette className="w-4 h-4 shrink-0" />
              <span>៦០-៣០-១០</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('styles')}
              className="flex-1 @lg:flex-none min-w-0 min-h-[44px] px-3 @sm:px-4 py-2 rounded-xl border border-stone-300 bg-white text-stone-800 text-xs @sm:text-[13px] @md:text-sm font-semibold inline-flex items-center justify-center gap-1.5 @sm:gap-2 hover:bg-stone-50 transition-colors whitespace-nowrap"
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>មើលស្ទីលទាំង {totalStyles}</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectStyle(heroStyle)}
          className="@lg:col-span-6 relative aspect-[16/9] @lg:aspect-auto min-h-[210px] @lg:min-h-[340px] text-left group overflow-hidden"
        >
          <ResilientStyleImage
            imageUrl={heroStyle.heroImageUrl ?? heroStyle.imageUrl}
            motif={heroStyle.svgMotif}
            palette={heroStyle.palette}
            alt={heroStyle.nameKm}
            className="@lg:h-full transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 text-white flex items-end justify-between gap-4">
            <div>
              <p className="text-xs text-stone-200">
                ស្ទីលណែនាំប្រចាំថ្ងៃ · {heroStyle.nameEn}
              </p>
              <h2 className="text-lg @sm:text-xl font-semibold leading-[1.5]">
                {heroStyle.nameKm}
              </h2>
            </div>
            <span className="min-w-[44px] min-h-[44px] rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0 group-hover:bg-white/30 transition-colors">
              <ArrowRight className="w-5 h-5" />
            </span>
          </div>
        </button>
      </section>

      {/* 60-30-10 Principle Strip */}
      <section className="bg-white rounded-3xl border border-stone-200 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base @sm:text-lg font-semibold text-stone-900 leading-[1.55]">
              តើក្បួនពណ៌ ៦០-៣០-១០ ដំណើរការដូចម្តេច?
            </h2>
            <p className="text-xs sm:text-sm text-stone-500">
              សមាមាត្រមាសរបស់អ្នករចនាផ្នែកខាងក្នុង ដើម្បីឱ្យបន្ទប់មានរបៀប និងទាក់ទាញភ្នែក
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('color-rule')}
            className="min-h-[44px] px-3 text-sm font-semibold text-amber-800 hover:text-amber-900 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            បើកឧបករណ៍ផ្គូផ្គងពណ៌
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="h-4 w-full rounded-xl overflow-hidden flex border border-stone-200">
          <div className="w-[60%] bg-stone-200" />
          <div className="w-[30%] bg-[#8C5E3C]" />
          <div className="w-[10%] bg-[#4A6B5D]" />
        </div>

        <div className="grid grid-cols-1 @md:grid-cols-3 gap-3.5 @md:gap-4 pt-1">
          <div className="space-y-1">
            <p className="text-[13px] @sm:text-sm font-semibold text-stone-900 tabular-nums leading-[1.6]">
              60% · ពណ៌គោល (Dominant)
            </p>
            <p className="text-xs sm:text-sm text-stone-600">
              ប្រើលើជញ្ជាំង ពិដាន កម្រាល និងកម្រាលព្រំធំ ដើម្បីកំណត់បរិយាកាសរួមនៃបន្ទប់។
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[13px] @sm:text-sm font-semibold text-stone-900 tabular-nums leading-[1.6]">
              30% · ពណ៌បន្ទាប់បន្សំ (Secondary)
            </p>
            <p className="text-xs sm:text-sm text-stone-600">
              ប្រើលើសាឡុង វាំងនន ទូឈើ និងកៅអីធំៗ ដើម្បីបង្កើតជម្រៅ និងភាពកក់ក្តៅ។
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[13px] @sm:text-sm font-semibold text-stone-900 tabular-nums leading-[1.6]">
              10% · ពណ៌លេចធ្លោ (Accent)
            </p>
            <p className="text-xs sm:text-sm text-stone-600">
              ប្រើលើខ្នើយ រូបភាព ថូផ្កា ឬចង្កៀង ដើម្បីទាក់ទាញចំណាប់អារម្មណ៍ និងងាយផ្លាស់ប្តូរ។
            </p>
          </div>
        </div>
      </section>

      {/* Featured Styles Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base @sm:text-lg font-semibold text-stone-900 leading-[1.55]">
            ស្ទីលពេញនិយមសម្រាប់គេហដ្ឋាន
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('styles')}
            className="min-h-[44px] px-2 text-sm font-semibold text-amber-800 hover:text-amber-900 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            មើលទាំង {totalStyles}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 @md:grid-cols-2 @lg:grid-cols-4 gap-3 @md:gap-4">
          {featuredStyles.map((style) => {
            const isSaved = savedStyleIds.includes(style.id);
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => onSelectStyle(style)}
                className="group bg-white rounded-2xl border border-stone-200 overflow-hidden text-left hover:border-stone-300 transition-colors flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full bg-stone-200 overflow-hidden">
                  <ResilientStyleImage
                    imageUrl={style.imageUrl}
                    motif={style.svgMotif}
                    palette={style.palette}
                    alt={style.nameKm}
                    className="transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  {isSaved && (
                    <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-amber-700">
                      <Bookmark className="w-4 h-4 fill-amber-700" />
                    </span>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-stone-500 leading-[1.5]">
                      {style.categoryLabelKm} · {style.nameEn}
                    </p>
                    <h3 className="text-[13.5px] @sm:text-[15px] font-semibold text-stone-900 leading-[1.65] mt-0.5">
                      {style.nameKm}
                    </h3>
                  </div>

                  {/* Mini 60-30-10 Swatch Bar */}
                  <div className="space-y-1.5">
                    <div className="h-2.5 w-full rounded-full overflow-hidden flex border border-stone-200">
                      <span
                        className="h-full"
                        style={{
                          width: '60%',
                          backgroundColor: style.palette.dominant60.hex,
                        }}
                      />
                      <span
                        className="h-full"
                        style={{
                          width: '30%',
                          backgroundColor: style.palette.secondary30.hex,
                        }}
                      />
                      <span
                        className="h-full"
                        style={{
                          width: '10%',
                          backgroundColor: style.palette.accent10.hex,
                        }}
                      />
                    </div>
                    <p className="text-xs text-stone-500 tabular-nums">
                      ${style.budgetPerSqmUsd[0]}–${style.budgetPerSqmUsd[1]}/m²
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Tools Grid */}
      <section className="grid grid-cols-1 @md:grid-cols-3 gap-3.5 @md:gap-4">
        <button
          type="button"
          onClick={() => onNavigateTab('rooms')}
          className="p-5 bg-white rounded-2xl border border-stone-200 text-left hover:border-stone-300 transition-colors space-y-1.5"
        >
          <p className="text-xs font-semibold text-amber-800">Tab ៤ · ប្លង់បន្ទប់</p>
          <h3 className="text-[15px] font-semibold text-stone-900 leading-[1.6]">
            មគ្គុទ្ទេសក៍តាមបន្ទប់នីមួយៗ
          </h3>
          <p className="text-xs sm:text-sm text-stone-600">
            គន្លឹះរៀបចំបន្ទប់ទទួលភ្ញៀវ បន្ទប់គេង ផ្ទះបាយ និងបន្ទប់ទឹកឱ្យសមាមាត្រ។
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('budget')}
          className="p-5 bg-white rounded-2xl border border-stone-200 text-left hover:border-stone-300 transition-colors space-y-1.5"
        >
          <p className="text-xs font-semibold text-amber-800">Tab ៦ · ផែនការហិរញ្ញវត្ថុ</p>
          <h3 className="text-[15px] font-semibold text-stone-900 leading-[1.6]">
            គណនាថវិកាតុបតែងតាមទំហំ m²
          </h3>
          <p className="text-xs sm:text-sm text-stone-600">
            ប៉ាន់ស្មានចំណាយជាដុល្លារ និងប្រាក់រៀលមុនពេលទិញសម្ភារៈ។
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('checklist')}
          className="p-5 bg-white rounded-2xl border border-stone-200 text-left hover:border-stone-300 transition-colors space-y-1.5"
        >
          <p className="text-xs font-semibold text-amber-800 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            Tab ៧ · ដំណើរការអនុវត្ត
          </p>
          <h3 className="text-[15px] font-semibold text-stone-900 leading-[1.6]">
            បញ្ជីត្រួតពិនិត្យការតុបតែងផ្ទះ
          </h3>
          <p className="text-xs sm:text-sm text-stone-600">
            តាមដានជំហានការងារពីការវាស់ប្លង់រហូតដល់ការដាក់គ្រឿងតុបតែង។
          </p>
        </button>
      </section>
    </div>
  );
}
