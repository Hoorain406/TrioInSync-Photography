export type PhotoCategory = "Portraits" | "Weddings" | "Fashion" | "Travel" | "Nature" | "Events";

export type Photo = {
  id: string;
  title: string;
  category: PhotoCategory;
  location: string;
  year: string;
  description: string;
  image: string;
  featured?: boolean;
};

export const photos: Photo[] = [
  {
    id: "golden-hour-quiet",
    title: "Golden Hour, Quietly",
    category: "Portraits",
    location: "Islamabad, Pakistan",
    year: "2026",
    description: "A soft portrait session shaped by late-afternoon light, gentle movement, and the beauty of an unhurried moment.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=85",
    featured: true
  },
  {
    id: "the-kind-of-love",
    title: "The Kind of Love",
    category: "Weddings",
    location: "Lahore, Pakistan",
    year: "2026",
    description: "An intimate celebration documented through quiet glances, warm light, and all the little things that make a day unforgettable.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85",
    featured: true
  },
  {
    id: "form-and-feeling",
    title: "Form & Feeling",
    category: "Fashion",
    location: "Karachi, Pakistan",
    year: "2025",
    description: "A fashion story built around sculptural silhouettes, tactile fabrics, and a restrained, earthy palette.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1800&q=85",
    featured: true
  },
  {
    id: "somewhere-slow",
    title: "Somewhere Slow",
    category: "Travel",
    location: "Hunza, Pakistan",
    year: "2025",
    description: "A visual diary of open roads, mountain air, and the feeling of finding a little more space to breathe.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "still-growing",
    title: "Still Growing",
    category: "Nature",
    location: "Murree, Pakistan",
    year: "2025",
    description: "A study of soft greens, changing weather, and the small details that make the natural world feel alive.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "after-the-vows",
    title: "After the Vows",
    category: "Weddings",
    location: "Islamabad, Pakistan",
    year: "2025",
    description: "A wedding story focused on the calm after the ceremony and the candid moments in between.",
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "soft-structure",
    title: "Soft Structure",
    category: "Fashion",
    location: "Lahore, Pakistan",
    year: "2025",
    description: "Clean lines, expressive styling, and natural light come together in this contemporary editorial.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "the-open-road",
    title: "The Open Road",
    category: "Travel",
    location: "Skardu, Pakistan",
    year: "2024",
    description: "A collection of quiet landscapes and the small, unexpected moments found along the way.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "a-little-wild",
    title: "A Little Wild",
    category: "Nature",
    location: "Kaghan Valley, Pakistan",
    year: "2024",
    description: "A love letter to wild places, soft light, and the beauty of a landscape left untouched.",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "the-gathering",
    title: "The Gathering",
    category: "Events",
    location: "Islamabad, Pakistan",
    year: "2024",
    description: "An honest record of a creative gathering, full of conversations, movement, and people being themselves.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "unposed",
    title: "Unposed",
    category: "Portraits",
    location: "Lahore, Pakistan",
    year: "2024",
    description: "Portraits that leave room for personality: easy direction, natural expressions, and no need to perform.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "the-small-details",
    title: "The Small Details",
    category: "Weddings",
    location: "Murree, Pakistan",
    year: "2024",
    description: "A thoughtful look at the flowers, textures, and handmade details surrounding a meaningful day.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "city-in-between",
    title: "City, In Between",
    category: "Travel",
    location: "Karachi, Pakistan",
    year: "2024",
    description: "Street corners, late afternoon shadows, and the small scenes that make a city feel personal.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "earth-toned",
    title: "Earth Toned",
    category: "Fashion",
    location: "Islamabad, Pakistan",
    year: "2023",
    description: "A pared-back editorial with warm neutrals, considered styling, and a focus on shape and texture.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "field-notes",
    title: "Field Notes",
    category: "Nature",
    location: "Nathia Gali, Pakistan",
    year: "2023",
    description: "A seasonal study of forest paths, mist, and the colors that arrive just before the rain.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "the-long-table",
    title: "The Long Table",
    category: "Events",
    location: "Lahore, Pakistan",
    year: "2023",
    description: "A warm, documentary-style collection celebrating people, food, and the joy of being together.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "morning-light",
    title: "Morning Light",
    category: "Portraits",
    location: "Islamabad, Pakistan",
    year: "2023",
    description: "A calm morning portrait session with soft shadows and an emphasis on honest, unforced expression.",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: "wildflower-season",
    title: "Wildflower Season",
    category: "Nature",
    location: "Swat, Pakistan",
    year: "2023",
    description: "A celebration of color, delicate details, and the fleeting beauty of a season in bloom.",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1800&q=85"
  }
];

export const categories = ["All", "Portraits", "Weddings", "Fashion", "Travel", "Nature", "Events"] as const;
export type CategoryFilter = (typeof categories)[number];
