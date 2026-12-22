import { Bookmark, Palette, Trash2 } from 'lucide-react';
import { INTERIOR_STYLES } from '../../data/interiorData';
import {
  ColorRulePalette,
  InteriorStyle,
  SavedCustomPalette,
  TabId,
} from '../../types/interior';
import { ResilientStyleImage } from '../ArchitecturalCardSvg';

interface SavedTabProps {
  savedStyleIds: string[];
  savedPalettes: SavedCustomPalette[];
  onSelectStyle: (style: InteriorStyle) => void;
  onRemoveStyle: (styleId: string) => void;
  onApplyPalette: (palette: ColorRulePalette) => void;
  onRemovePalette: (paletteId: string) => void;
  onNavigateTab: (tab: TabId) => void;
}

export function SavedTab({
  savedStyleIds,
  savedPalettes,
  onSelectStyle,
  onRemoveStyle,
  onApplyPalette,
  onRemovePalette,
  onNavigateTab,
}: SavedTabProps) {
  const savedStyles = INTERIOR_STYLES.filter((s) =>
    savedStyleIds.includes(s.id)
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg @sm:text-2xl font-semibold text-stone-900 leading-[1.55]">
          បញ្ជីដែលបានរក្សាទុក
        </h1>
        <p className="text-xs @sm:text-sm text-stone-600 mt-1">
          ស្ទីលតុបតែង និងឈុតពណ៌ ៦០-៣០-១០ ដែលអ្នកបានរក្សាទុកសម្រាប់ផ្ទះរបស់អ្នក
        </p>
      </div>

      {/* Saved Styles */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base @sm:text-lg font-semibold text-stone-900 leading-[1.55]">
            ស្ទីលតុបតែង ({savedStyles.length})
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('styles')}
            className="min-h-[44px] px-3 text-sm font-semibold text-amber-800 hover:text-amber-900 whitespace-nowrap"
          >
            រុករកស្ទីលបន្ថែម
          </button>
        </div>

        {savedStyles.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center space-y-3">
            <Bookmark className="w-8 h-8 text-stone-400 mx-auto" />
            <p className="text-sm text-stone-600">
              អ្នកមិនទាន់បានរក្សាទុកស្ទីលណាមួយនៅឡើយទេ
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('styles')}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-stone-900 text-white text-sm font-semibold"
            >
              ទៅមើលស្ទីលតុបតែង
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 @sm:grid-cols-2 @lg:grid-cols-3 gap-4">
            {savedStyles.map((style) => (
              <div
                key={style.id}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectStyle(style)}
                  className="relative aspect-[4/3] w-full bg-stone-200 text-left block overflow-hidden"
                >
                  <ResilientStyleImage
                    imageUrl={style.imageUrl}
                    motif={style.svgMotif}
                    palette={style.palette}
                    alt={style.nameKm}
                  />
                </button>
                <div className="p-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectStyle(style)}
                    className="text-left min-w-0 flex-1"
                  >
                    <p className="text-xs text-stone-500 truncate">
                      {style.nameEn}
                    </p>
                    <p className="text-[15px] font-semibold text-stone-900 leading-[1.6] truncate">
                      {style.nameKm}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveStyle(style.id)}
                    aria-label="ដកចេញ"
                    className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-stone-400 hover:text-red-600 hover:bg-stone-50 transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Saved 60-30-10 Palettes */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base @sm:text-lg font-semibold text-stone-900 leading-[1.55]">
            ឈុតពណ៌ ៦០-៣០-១០ ({savedPalettes.length})
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('color-rule')}
            className="min-h-[44px] px-3 text-sm font-semibold text-amber-800 hover:text-amber-900 whitespace-nowrap"
          >
            បង្កើតពណ៌ថ្មី
          </button>
        </div>

        {savedPalettes.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center space-y-3">
            <Palette className="w-8 h-8 text-stone-400 mx-auto" />
            <p className="text-sm text-stone-600">
              អ្នកមិនទាន់បានរក្សាទុកឈុតពណ៌ ៦០-៣០-១០ ណាមួយនៅឡើយទេ
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('color-rule')}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-stone-900 text-white text-sm font-semibold"
            >
              បើកកម្មវិធី ៦០-៣០-១០
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 @md:grid-cols-2 @lg:grid-cols-3 gap-4">
            {savedPalettes.map((pal) => (
              <div
                key={pal.id}
                className="bg-white rounded-2xl border border-stone-200 p-4 space-y-3"
              >
                <div className="h-8 w-full rounded-xl overflow-hidden flex border border-stone-200">
                  <span
                    style={{ width: '60%', backgroundColor: pal.dominant60.hex }}
                  />
                  <span
                    style={{
                      width: '30%',
                      backgroundColor: pal.secondary30.hex,
                    }}
                  />
                  <span
                    style={{ width: '10%', backgroundColor: pal.accent10.hex }}
                  />
                </div>

                <div className="flex items-center justify-between gap-2 text-xs font-mono text-stone-600">
                  <span>{pal.dominant60.hex.toUpperCase()}</span>
                  <span>{pal.secondary30.hex.toUpperCase()}</span>
                  <span>{pal.accent10.hex.toUpperCase()}</span>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => {
                      onApplyPalette(pal);
                      onNavigateTab('color-rule');
                    }}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 whitespace-nowrap"
                  >
                    បើកក្នុង ៦០-៣០-១០
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemovePalette(pal.id)}
                    aria-label="លុបឈុតពណ៌"
                    className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-stone-400 hover:text-red-600 hover:bg-stone-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
