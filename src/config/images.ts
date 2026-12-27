/**
 * Centralized Image Configuration for Auric Cafe Jaipur.
 *
 * Replace any `src` path below with authentic high-resolution café photographs
 * (ideally WebP/AVIF stored in `/public/images/`) when ready.
 * `isEditorialVisual` flags visuals created for the editorial showcase so
 * authentic café photography can be seamlessly swapped in.
 */

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  isEditorialVisual: boolean;
}

export const IMAGES = {
  hero: {
    src: "/images/hero-bg.jpg",
    alt: "Moody candlelit luxury café counter with golden espresso pour into a fluted glass and warm brass pendant lights",
    width: 1920,
    height: 1080,
    isEditorialVisual: true,
  },
  storyInterior: {
    src: "/images/story-interior.jpg",
    alt: "Intimate dark-luxury café seating corner with arched charcoal walls, velvet banquette, and warm brass lamp",
    width: 1200,
    height: 1600,
    isEditorialVisual: true,
  },
  experienceAmbience: {
    src: "/images/exp-ambience.jpg",
    alt: "Twilight rooftop café terrace in Jaipur with sandstone arches, warm string lights, brass lanterns, and acoustic guitar",
    width: 1200,
    height: 1600,
    isEditorialVisual: true,
  },
  experienceFlavours: {
    src: "/images/exp-flavours.jpg",
    alt: "Dramatic overhead dining spread with wood-fired pizza, creamy pink sauce rigatoni, iced coffee, and antique gold cutlery",
    width: 1920,
    height: 1080,
    isEditorialVisual: true,
  },
  experienceMoments: {
    src: "/images/gallery-mocktails.jpg",
    alt: "Two condensation-covered crystal mocktail glasses glowing under warm evening candlelight on a dark bar counter",
    width: 1200,
    height: 1600,
    isEditorialVisual: true,
  },
  menuCoffee: {
    src: "/images/menu-coffee.jpg",
    alt: "Artisan cappuccino with rosetta latte art served in matte charcoal stoneware with rising steam",
    width: 1200,
    height: 1200,
    isEditorialVisual: true,
  },
  menuPizza: {
    src: "/images/menu-pizza.jpg",
    alt: "Wood-fired Kadhai Paneer Tikka pizza with golden blistered crust, charred paneer, and mozzarella",
    width: 1200,
    height: 1200,
    isEditorialVisual: true,
  },
  menuPasta: {
    src: "/images/exp-flavours.jpg",
    alt: "Creamy pink sauce rigatoni pasta alongside wood-fired pizza and chilled coffee on matte black slate",
    width: 1920,
    height: 1080,
    isEditorialVisual: true,
  },
  menuBurger: {
    src: "/images/menu-burger.jpg",
    alt: "Gourmet crispy vegetarian tandoori burger on glossy toasted brioche bun with golden masala fries",
    width: 1200,
    height: 1200,
    isEditorialVisual: true,
  },
  menuSandwich: {
    src: "/images/menu-combo.jpg",
    alt: "Golden toasted garlic bread and warm savoury café plates by candlelight",
    width: 1200,
    height: 1200,
    isEditorialVisual: true,
  },
  menuMomos: {
    src: "/images/menu-momos.jpg",
    alt: "Steamed and lightly seared golden vegetarian momos with toasted sesame and crimson chili garlic dip",
    width: 1200,
    height: 1200,
    isEditorialVisual: true,
  },
  menuDessert: {
    src: "/images/menu-dessert.jpg",
    alt: "Warm dark chocolate brownie topped with melting vanilla gelato and gold-dusted cocoa on obsidian plate",
    width: 1200,
    height: 1200,
    isEditorialVisual: true,
  },
  menuCombo: {
    src: "/images/menu-combo.jpg",
    alt: "Candlelit café date night spread with heart-shaped pizza, garlic bread, and crystal mocktails",
    width: 1200,
    height: 1200,
    isEditorialVisual: true,
  },
  galleryEspresso: {
    src: "/images/hero-bg.jpg",
    alt: "Golden espresso extracting from a portafilter into a fluted glass on black marble",
    width: 1920,
    height: 1080,
    isEditorialVisual: true,
  },
  galleryGarlicBread: {
    src: "/images/menu-combo.jpg",
    alt: "Warm toasted garlic bread and heart-shaped pizza framed by brass cutlery and candlelight",
    width: 1200,
    height: 1200,
    isEditorialVisual: true,
  },
  galleryMocktails: {
    src: "/images/gallery-mocktails.jpg",
    alt: "Ruby strawberry fizz and blue lagoon citrus mocktails in cut-crystal highball glasses on a dark bar counter",
    width: 1200,
    height: 1600,
    isEditorialVisual: true,
  },
} as const satisfies Record<string, ImageAsset>;

export const GALLERY_ITEMS = [
  {
    id: "g-1",
    image: IMAGES.hero,
    title: "The Evening Pour",
    category: "Coffee Craft",
    span: "sm:col-span-2 md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto md:h-full md:min-h-[540px]",
  },
  {
    id: "g-2",
    image: IMAGES.storyInterior,
    title: "Arched Quiet Corners",
    category: "Interiors",
    span: "md:col-span-5 aspect-[4/5] md:aspect-auto md:h-[300px]",
  },
  {
    id: "g-3",
    image: IMAGES.menuPizza,
    title: "Charred Crust & Spice",
    category: "Kitchen",
    span: "md:col-span-5 aspect-square md:aspect-auto md:h-[300px]",
  },
  {
    id: "g-4",
    image: IMAGES.experienceAmbience,
    title: "Rooftop Dusk, Jaipur",
    category: "Atmosphere",
    span: "md:col-span-4 aspect-[3/4]",
  },
  {
    id: "g-5",
    image: IMAGES.menuCombo,
    title: "Candlelit Tables for Two",
    category: "Signature Combos",
    span: "md:col-span-4 aspect-[3/4]",
  },
  {
    id: "g-6",
    image: IMAGES.galleryMocktails,
    title: "Botanical Refreshers",
    category: "Beverages",
    span: "md:col-span-4 aspect-[3/4]",
  },
  {
    id: "g-7",
    image: IMAGES.experienceFlavours,
    title: "A Table Shared",
    category: "Signature Spread",
    span: "sm:col-span-2 md:col-span-7 aspect-[16/9] md:aspect-auto md:h-[380px]",
  },
  {
    id: "g-8",
    image: IMAGES.menuDessert,
    title: "Midnight Indulgence",
    category: "Desserts",
    span: "sm:col-span-2 md:col-span-5 aspect-square md:aspect-auto md:h-[380px]",
  },
] as const;

export const MEMORIES_POLAROIDS = [
  {
    id: "m-1",
    image: IMAGES.experienceAmbience,
    caption: "jaipur skies under warm lights",
    date: "The Rooftop",
    rotate: -6,
    offsetY: 0,
    depth: 18,
  },
  {
    id: "m-2",
    image: IMAGES.menuCombo,
    caption: "heart-shaped slices & late talks",
    date: "Date Nights",
    rotate: 4,
    offsetY: 28,
    depth: 26,
  },
  {
    id: "m-3",
    image: IMAGES.storyInterior,
    caption: "our favorite quiet corner",
    date: "Girdhar Marg",
    rotate: -3.5,
    offsetY: -14,
    depth: 14,
  },
  {
    id: "m-4",
    image: IMAGES.menuCoffee,
    caption: "first sip, instant stillness",
    date: "House Brews",
    rotate: 5.5,
    offsetY: 18,
    depth: 22,
  },
  {
    id: "m-5",
    image: IMAGES.menuDessert,
    caption: "one more spoonful, always",
    date: "Sweet Finish",
    rotate: -4.5,
    offsetY: 8,
    depth: 30,
  },
] as const;
