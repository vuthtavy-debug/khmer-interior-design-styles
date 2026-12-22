export type TabId =
  | 'home'
  | 'styles'
  | 'color-rule'
  | 'rooms'
  | 'materials'
  | 'budget'
  | 'checklist'
  | 'saved';

export interface ColorSlot {
  hex: string;
  nameKm: string;
  nameEn: string;
  usageKm: string;
}

export interface ColorRulePalette {
  id: string;
  titleKm: string;
  titleEn: string;
  dominant60: ColorSlot;
  secondary30: ColorSlot;
  accent10: ColorSlot;
}

export type StyleCategory =
  | 'all'
  | 'calm-natural'
  | 'modern-luxury'
  | 'culture-warm';

export type HomeTypeOption = 'condo' | 'villa' | 'shophouse';

export interface InteriorStyle {
  id: string;
  nameKm: string;
  nameEn: string;
  moodKm: string;
  category: Exclude<StyleCategory, 'all'>;
  categoryLabelKm: string;
  homeTypes: HomeTypeOption[];
  imageUrl?: string;
  heroImageUrl?: string;
  svgMotif:
    | 'scandinavian'
    | 'mid-century'
    | 'modern-industrial'
    | 'modern-coastal'
    | 'japandi-zen'
    | 'futuristic-minimal'
    | 'cottagecore'
    | 'eco-luxury'
    | 'default';
  summaryKm: string;
  featuresKm: string[];
  materialsKm: string[];
  lightingKelvin: string;
  idealRoomsKm: string;
  budgetPerSqmUsd: [number, number];
  palette: ColorRulePalette;
}

export interface RoomGuide {
  id: string;
  nameKm: string;
  nameEn: string;
  bestStylesKm: string[];
  recommendedLux: string;
  kelvinKm: string;
  keyTipsKm: string[];
  essentialsKm: string[];
  accentColor: string;
}

export interface MaterialSpec {
  id: string;
  nameKm: string;
  nameEn: string;
  categoryKm: string;
  swatchColors: [string, string, string];
  textureNoteKm: string;
  bestForKm: string;
  careTipKm: string;
}

export interface ChecklistItem {
  id: string;
  phaseKm: 'រៀបចំប្លង់' | 'ពណ៌ និងជញ្ជាំង' | 'គ្រឿងសង្ហារិម' | 'ភ្លើង និងតុបតែង';
  titleKm: string;
  done: boolean;
}

export interface SavedCustomPalette extends ColorRulePalette {
  createdAt: number;
}
