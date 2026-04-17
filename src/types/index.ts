export interface Candy {
  id: string;
  name_nl: string;
  name_en: string;
  brand: string;
  type: 'schepsnoep' | 'verpakt';
  description_nl: string;
  description_en: string;
  jamin_product_url: string;
  image_url: string;
  fallback_illustration: string;
}

export interface Vibe {
  id: string;
  name_nl: string;
  name_en: string;
  tagline_nl: string;
  tagline_en: string;
  color_primary: string;
  color_secondary: string;
  color_text: string;
  emoji: string;
  sound: string;
  intro_text_nl: string;
  intro_text_en: string;
  candies: Candy[];
}

export interface SavedBag {
  id: string;
  vibe_id: string;
  vibe_name_nl: string;
  vibe_name_en: string;
  vibe_emoji: string;
  vibe_color: string;
  candies: Candy[];
  saved_at: string;
}
