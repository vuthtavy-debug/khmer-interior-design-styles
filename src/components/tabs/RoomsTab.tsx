import {
  Bath,
  BedDouble,
  CheckCircle2,
  Laptop,
  Lightbulb,
  Ruler,
  Sofa,
  Trees,
  UtensilsCrossed,
} from 'lucide-react';
import { useState } from 'react';
import { ROOM_GUIDES } from '../../data/interiorData';

const ROOM_ICONS: Record<string, typeof Sofa> = {
  'living-room': Sofa,
  bedroom: BedDouble,
  kitchen: UtensilsCrossed,
  bathroom: Bath,
  'home-office': Laptop,
  balcony: Trees,
};

export function RoomsTab() {
  const [selectedRoomId, setSelectedRoomId] = useState(ROOM_GUIDES[0].id);
  const selectedRoom =
    ROOM_GUIDES.find((r) => r.id === selectedRoomId) ?? ROOM_GUIDES[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg @sm:text-2xl font-semibold text-stone-900 leading-[1.55]">
          មគ្គុទ្ទេសក៍តុបតែងតាមបន្ទប់នីមួយៗ
        </h1>
        <p className="text-xs @sm:text-sm text-stone-600 mt-1">
          ជ្រើសរើសប្រភេទបន្ទប់ដើម្បីមើលគន្លឹះរៀបចំលំហ ពន្លឺសមស្រប និងរបស់ចាំបាច់
        </p>
      </div>

      {/* Room Selector Grid (No horizontal scroll / cutoff) */}
      <div className="grid grid-cols-2 @md:grid-cols-3 @lg:grid-cols-6 gap-2 items-stretch">
        {ROOM_GUIDES.map((room) => {
          const active = room.id === selectedRoom.id;
          const RoomIcon = ROOM_ICONS[room.id] ?? Sofa;
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => setSelectedRoomId(room.id)}
              aria-pressed={active}
              className={`min-h-[48px] px-2.5 py-2 rounded-xl border text-left flex items-center gap-2 transition-colors ${
                active
                  ? 'bg-stone-900 border-stone-900 text-white'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              <RoomIcon
                className={`w-4 h-4 shrink-0 ${
                  active ? 'text-amber-300' : 'text-amber-800'
                }`}
                strokeWidth={active ? 2.2 : 1.8}
              />
              <span className="text-xs @sm:text-[13px] font-semibold leading-[1.55] break-words min-w-0">
                {room.nameKm}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Room Detail */}
      <div className="grid grid-cols-1 @lg:grid-cols-12 gap-5 items-start">
        <div className="@lg:col-span-7 bg-white rounded-3xl border border-stone-200 p-5 space-y-5">
          <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <p className="text-xs text-stone-500">{selectedRoom.nameEn}</p>
              <h2 className="text-lg @sm:text-xl font-semibold text-stone-900 leading-[1.55] mt-0.5">
                {selectedRoom.nameKm}
              </h2>
            </div>
            <span
              className="w-10 h-10 rounded-xl border border-stone-200 shrink-0"
              style={{ backgroundColor: selectedRoom.accentColor }}
            />
          </div>

          <div className="grid grid-cols-1 @sm:grid-cols-2 gap-3 text-sm">
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1">
              <span className="text-xs text-stone-500 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-700" />
                កម្រិតពន្លឺណែនាំ
              </span>
              <p className="font-bold text-stone-900 tabular-nums">
                {selectedRoom.recommendedLux}
              </p>
              <p className="text-xs text-stone-600">{selectedRoom.kelvinKm}</p>
            </div>

            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1">
              <span className="text-xs text-stone-500 flex items-center gap-1.5">
                <Ruler className="w-3.5 h-3.5 text-amber-700" />
                ស្ទីលស័ក្តិសមបំផុត
              </span>
              <p className="font-semibold text-stone-900">
                {selectedRoom.bestStylesKm.join(' · ')}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-[15px] font-semibold text-stone-900 leading-[1.6]">
              គន្លឹះសំខាន់ៗសម្រាប់បន្ទប់នេះ
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-700">
              {selectedRoom.keyTipsKm.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-xs font-bold text-amber-800 tabular-nums mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Essentials Card */}
        <div className="@lg:col-span-5 bg-white rounded-3xl border border-stone-200 p-5 space-y-4">
          <h3 className="text-[15px] font-semibold text-stone-900 leading-[1.6]">
            គ្រឿងសង្ហារិម និងសម្ភារៈស្នូល
          </h3>
          <p className="text-xs text-stone-500">
            បញ្ជីរបស់សំខាន់ៗដែលគួរផ្តល់អាទិភាពមុនគេក្នុងបន្ទប់ {selectedRoom.nameKm}
          </p>
          <ul className="divide-y divide-stone-100">
            {selectedRoom.essentialsKm.map((item, i) => (
              <li
                key={i}
                className="py-3 flex items-center gap-3 text-sm text-stone-800"
              >
                <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
