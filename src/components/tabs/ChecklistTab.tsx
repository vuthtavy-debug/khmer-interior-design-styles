import { Check, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { ChecklistItem } from '../../types/interior';

interface ChecklistTabProps {
  items: ChecklistItem[];
  onToggleItem: (id: string) => void;
  onAddItem: (phaseKm: ChecklistItem['phaseKm'], titleKm: string) => void;
  onDeleteItem: (id: string) => void;
  onResetItems: () => void;
}

const PHASES: ChecklistItem['phaseKm'][] = [
  'រៀបចំប្លង់',
  'ពណ៌ និងជញ្ជាំង',
  'គ្រឿងសង្ហារិម',
  'ភ្លើង និងតុបតែង',
];

export function ChecklistTab({
  items,
  onToggleItem,
  onAddItem,
  onDeleteItem,
  onResetItems,
}: ChecklistTabProps) {
  const [newTitle, setNewTitle] = useState('');
  const [selectedPhase, setSelectedPhase] =
    useState<ChecklistItem['phaseKm']>('រៀបចំប្លង់');

  const doneCount = items.filter((i) => i.done).length;
  const pct = items.length > 0 ? Math.round((doneCount / items.length) * 100) : 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    onAddItem(selectedPhase, trimmed);
    setNewTitle('');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-lg @sm:text-2xl font-semibold text-stone-900 leading-[1.55]">
            បញ្ជីត្រួតពិនិត្យការតុបតែងផ្ទះ
          </h1>
          <p className="text-xs @sm:text-sm text-stone-600 mt-1">
            តាមដានវឌ្ឍនភាពការងាររបស់អ្នកជាជំហានៗ — រក្សាទុកដោយស្វ័យប្រវត្តិ
          </p>
        </div>

        <button
          type="button"
          onClick={onResetItems}
          className="min-h-[44px] px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-stone-700 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-stone-50 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          កំណត់លំនាំដើម
        </button>
      </div>

      {/* Progress Summary */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-stone-900">វឌ្ឍនភាពសរុប</span>
          <span className="font-bold text-amber-800 tabular-nums">
            {doneCount} / {items.length} ({pct}%)
          </span>
        </div>
        <div className="h-3 w-full rounded-full bg-stone-100 overflow-hidden">
          <div
            className="h-full bg-amber-700 rounded-full transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Add New Task */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-stone-200 p-4 flex flex-col @sm:flex-row gap-2.5"
      >
        <select
          value={selectedPhase}
          onChange={(e) =>
            setSelectedPhase(e.target.value as ChecklistItem['phaseKm'])
          }
          aria-label="ដំណាក់កាល"
          className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 bg-stone-50 text-sm text-stone-900 focus:outline-none focus:border-amber-700"
        >
          {PHASES.map((phase) => (
            <option key={phase} value={phase}>
              {phase}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="បន្ថែមការងារថ្មី (ឧ. ទិញវាំងននបន្ទប់គេង)..."
          className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-amber-700"
        />
        <button
          type="submit"
          className="min-h-[44px] px-4 py-2 rounded-xl bg-stone-900 text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-stone-800 whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          បន្ថែម
        </button>
      </form>

      {/* Checklist Grouped by Phase */}
      <div className="grid grid-cols-1 @md:grid-cols-2 gap-4">
        {PHASES.map((phase) => {
          const phaseItems = items.filter((i) => i.phaseKm === phase);
          const phaseDone = phaseItems.filter((i) => i.done).length;
          return (
            <section
              key={phase}
              className="bg-white rounded-2xl border border-stone-200 p-5 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-stone-100 pb-2.5">
                <h2 className="text-[15px] font-semibold text-stone-900 leading-[1.6]">{phase}</h2>
                <span className="text-xs font-semibold text-stone-500 tabular-nums">
                  {phaseDone}/{phaseItems.length}
                </span>
              </div>

              {phaseItems.length === 0 ? (
                <p className="text-xs text-stone-400 py-3">
                  មិនទាន់មានការងារក្នុងដំណាក់កាលនេះទេ
                </p>
              ) : (
                <ul className="divide-y divide-stone-100">
                  {phaseItems.map((item) => (
                    <li
                      key={item.id}
                      className="py-2 flex items-center justify-between gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => onToggleItem(item.id)}
                        className="flex-1 min-h-[44px] flex items-center gap-3 text-left py-1"
                      >
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            item.done
                              ? 'bg-amber-700 border-amber-700 text-white'
                              : 'border-stone-300 bg-white'
                          }`}
                        >
                          {item.done && <Check className="w-3.5 h-3.5" />}
                        </span>
                        <span
                          className={`text-sm ${
                            item.done
                              ? 'line-through text-stone-400'
                              : 'text-stone-800'
                          }`}
                        >
                          {item.titleKm}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteItem(item.id)}
                        aria-label="លុបការងារ"
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center text-stone-400 hover:text-red-600 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
