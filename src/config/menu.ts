import { IMAGES, ImageAsset } from "./images";

export type MenuCategoryId =
  | "combos"
  | "pizza"
  | "coffee"
  | "pasta"
  | "burgers"
  | "starters"
  | "sandwiches"
  | "momos"
  | "desserts";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  description: string;
  /** Exact verified price (e.g. "₹269"). Null when live price should be viewed on Swiggy. */
  price: string | null;
  priceVerified: boolean;
  isVeg: boolean;
  isSignature?: boolean;
  image: ImageAsset;
  note?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "combos",
    label: "Signature Combos",
    subtitle: "Curated spreads designed for evenings, dates, and celebrations",
  },
  {
    id: "pizza",
    label: "Pizza",
    subtitle: "Golden blistered crusts topped with bold Indian & Italian flavours",
  },
  {
    id: "coffee",
    label: "Coffee & Beverages",
    subtitle: "Classic espresso pours, cold coffees, and shimmering house mocktails",
  },
  {
    id: "pasta",
    label: "Pasta",
    subtitle: "Silky house-made sauces folded with herbs and melted cheese",
  },
  {
    id: "burgers",
    label: "Burgers",
    subtitle: "Toasted brioche builds packed with crisp patties and smoky dressings",
  },
  {
    id: "starters",
    label: "Starters & Sides",
    subtitle: "Shareable warm plates straight from the hearth and fryer",
  },
  {
    id: "sandwiches",
    label: "Sandwiches",
    subtitle: "Golden-grilled stacked classics layered with spiced paneer",
  },
  {
    id: "momos",
    label: "Momos",
    subtitle: "Comforting café favourites paired with bright house chili dip",
  },
  {
    id: "desserts",
    label: "Desserts",
    subtitle: "Warm chocolate finishes crafted to linger on the palate",
  },
];

/**
 * Menu sourced from public Auric Cafe Malviya Nagar listings (Swiggy ID 1385187 & District).
 * Items with `priceVerified: true` carry exact indexed prices.
 * Items with `price: null` omit fabricated prices and prompt guests to view live Swiggy pricing.
 * Replace or extend this file whenever the café updates its dine-in menu.
 */
export const MENU_ITEMS: MenuItem[] = [
  // SIGNATURE COMBOS
  {
    id: "combo-family",
    name: "Auric Family Special",
    category: "combos",
    description:
      '1 Large Crazy Twist Pizza (14"), 1 Large OTC Pizza (14"), White or Pink Sauce Pasta, Cheese Garlic Bread, 4 Mocktails (Blue Lagoon, Strawberry, Virgin Mojito, Blackcurrant), and Brownie.',
    price: "₹1,979",
    priceVerified: true,
    isVeg: true,
    isSignature: true,
    image: IMAGES.experienceFlavours,
  },
  {
    id: "combo-date-night",
    name: "Auric Date Night Combo",
    category: "combos",
    description:
      "Warm Cheese Garlic Bread, 2 refreshing Mojitos, and a rich Brownie served with Ice Cream — tailored for unhurried evenings for two.",
    price: "₹899",
    priceVerified: true,
    isVeg: true,
    isSignature: true,
    image: IMAGES.menuCombo,
  },
  {
    id: "combo-exec-lunch",
    name: "Executive Lunch Combo",
    category: "combos",
    description:
      "Choice of White or Pink Sauce Pasta, freshly grilled Paneer Tikka Sandwich, and a chilled Medium Cold Coffee.",
    price: "₹699",
    priceVerified: true,
    isVeg: true,
    isSignature: true,
    image: IMAGES.menuPasta,
  },
  {
    id: "combo-coffee-meeting",
    name: "Coffee Meeting Combo",
    category: "combos",
    description:
      "Hot Cappuccino, Café Latte, or Americano paired alongside our warm, golden Cheese Garlic Bread.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.menuCoffee,
    note: "Live price on Swiggy",
  },

  // PIZZAS
  {
    id: "pizza-kadhai-paneer",
    name: "Kadhai Paneer Tikka Pizza",
    category: "pizza",
    description:
      "Tandoori-marinated paneer tikka infused with rich Kadhai spices, bubbling mozzarella, and signature tomato sauce on a golden crust.",
    price: "₹269",
    priceVerified: true,
    isVeg: true,
    isSignature: true,
    image: IMAGES.menuPizza,
  },
  {
    id: "pizza-spicy-love",
    name: "Spicy Love Pizza",
    category: "pizza",
    description:
      "Bold vegetarian pie loaded with jalapeños, red paprika, crisp onions, black olives, mozzarella cheese, tomato sauce, and Italian herbs.",
    price: "₹249",
    priceVerified: true,
    isVeg: true,
    isSignature: true,
    image: IMAGES.menuPizza,
  },
  {
    id: "pizza-makhni-paneer",
    name: "Makhni Paneer Pizza",
    category: "pizza",
    description:
      "Velvety spiced makhni gravy meets smoky paneer cubes and generous melted mozzarella — a beloved Jaipur café classic.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.menuPizza,
    note: "Live price on Swiggy",
  },
  {
    id: "pizza-veggie-delight",
    name: "Veggie Delight Pizza",
    category: "pizza",
    description:
      "Garden-fresh peppers, onions, sweet corn, and aromatic herbs over signature marinara and melted mozzarella.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.menuPizza,
    note: "Live price on Swiggy",
  },
  {
    id: "pizza-crazy-twist",
    name: "Crazy Twist Pizza",
    category: "pizza",
    description:
      "House-signature loaded crust layered with vibrant toppings and extra cheese — featured in our Family Special spread.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.menuCombo,
    note: "Available in combos & live menu",
  },
  {
    id: "pizza-otc",
    name: "OTC Pizza",
    category: "pizza",
    description:
      "Classic Onion, Tomato & Capsicum trio baked crisp with signature seasoning and stretchy mozzarella.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.menuPizza,
    note: "Live price on Swiggy",
  },

  // COFFEE & BEVERAGES
  {
    id: "bev-cappuccino",
    name: "Classic Cappuccino",
    category: "coffee",
    description:
      "Balanced double espresso crowned with velvety micro-foam and aromatic golden crema.",
    price: null,
    priceVerified: false,
    isVeg: true,
    isSignature: true,
    image: IMAGES.menuCoffee,
    note: "Live price on Swiggy",
  },
  {
    id: "bev-latte",
    name: "Café Latte",
    category: "coffee",
    description:
      "Smooth roasted espresso folded gently with silky steamed milk for a mellow, comforting pour.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.menuCoffee,
    note: "Live price on Swiggy",
  },
  {
    id: "bev-americano",
    name: "Hot Americano",
    category: "coffee",
    description:
      "Pure espresso lengthened with hot water — clean, crisp, and deeply aromatic.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.galleryEspresso,
    note: "Live price on Swiggy",
  },
  {
    id: "bev-cold-coffee",
    name: "Signature Cold Coffee",
    category: "coffee",
    description:
      "Thick, chilled blended coffee finished smooth and frothy — a staple alongside every afternoon plate.",
    price: null,
    priceVerified: false,
    isVeg: true,
    isSignature: true,
    image: IMAGES.experienceFlavours,
    note: "Live price on Swiggy",
  },
  {
    id: "bev-mocktails",
    name: "House Mocktail Quartet",
    category: "coffee",
    description:
      "Refreshing sparkling pours available in Blue Lagoon, Strawberry, Virgin Mojito, and Blackcurrant.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.galleryMocktails,
    note: "Live price on Swiggy",
  },

  // PASTA
  {
    id: "pasta-pink",
    name: "Pink Sauce Pasta",
    category: "pasta",
    description:
      "Rich blush fusion of tangy tomato and velvety cream tossed with pasta, aromatic herbs, and melted cheese.",
    price: null,
    priceVerified: false,
    isVeg: true,
    isSignature: true,
    image: IMAGES.menuPasta,
    note: "Live price on Swiggy",
  },
  {
    id: "pasta-white",
    name: "White Sauce Pasta",
    category: "pasta",
    description:
      "Silky butter-garlic cream sauce gently spiced with black pepper, oregano, and sautéed vegetables.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.menuPasta,
    note: "Live price on Swiggy",
  },

  // BURGERS
  {
    id: "burger-tandoori",
    name: "Tandoori Burger",
    category: "burgers",
    description:
      "Crisp vegetarian patty dressed with smoky tandoori mayo, crunchy lettuce, and onions inside a warm toasted bun.",
    price: null,
    priceVerified: false,
    isVeg: true,
    isSignature: true,
    image: IMAGES.menuBurger,
    note: "Live price on Swiggy",
  },
  {
    id: "burger-peri-peri",
    name: "Peri Peri Veg Burger",
    category: "burgers",
    description:
      "Fiery peri-peri seasoned crunch layered with cooling house sauce and fresh greens.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.menuBurger,
    note: "Live price on Swiggy",
  },
  {
    id: "burger-veggie-farm",
    name: "Veggie Farm Burger",
    category: "burgers",
    description:
      "Wholesome farm-vegetable patty with crisp toppings and creamy signature dressing.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.menuBurger,
    note: "Live price on Swiggy",
  },
  {
    id: "burger-aloo-tikki",
    name: "Aloo Tikki Burger",
    category: "burgers",
    description:
      "Nostalgic golden spiced potato tikki paired with crisp onion rings and zesty house sauces.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.menuBurger,
    note: "Live price on Swiggy",
  },

  // STARTERS & SIDES
  {
    id: "starter-garlic-bread",
    name: "Cheese Garlic Bread",
    category: "starters",
    description:
      "Oven-toasted slices brushed with garlic herb butter and buried under bubbling browned mozzarella.",
    price: null,
    priceVerified: false,
    isVeg: true,
    isSignature: true,
    image: IMAGES.galleryGarlicBread,
    note: "Live price on Swiggy",
  },
  {
    id: "starter-masala-fries",
    name: "Masala Fries",
    category: "starters",
    description:
      "Crisp golden potato fries tossed straight out of the fryer in tangy signature house masala.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.menuBurger,
    note: "Live price on Swiggy",
  },

  // SANDWICHES
  {
    id: "sandwich-paneer-tikka",
    name: "Paneer Tikka Sandwich",
    category: "sandwiches",
    description:
      "Char-spiced paneer tikka cubes, crisp vegetables, and melted cheese pressed golden between toasted slices.",
    price: null,
    priceVerified: false,
    isVeg: true,
    isSignature: true,
    image: IMAGES.menuSandwich,
    note: "Live price on Swiggy",
  },

  // MOMOS
  {
    id: "momos-house",
    name: "Classic Cafe Momos",
    category: "momos",
    description:
      "Delicate parcels stuffed with seasoned veggies, served hot with vibrant roasted chili-garlic dip. Featured in snack & group spreads.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.menuMomos,
    note: "Live price on Swiggy",
  },

  // DESSERTS
  {
    id: "dessert-brownie",
    name: "Brownie with Ice Cream",
    category: "desserts",
    description:
      "Warm, fudgy dark chocolate brownie paired with velvety vanilla ice cream for the ultimate contrast.",
    price: null,
    priceVerified: false,
    isVeg: true,
    isSignature: true,
    image: IMAGES.menuDessert,
    note: "Included in Date Night Combo (₹899)",
  },
  {
    id: "dessert-choco-lava",
    name: "Choco Lava Cake",
    category: "desserts",
    description:
      "Tender dark cocoa cake concealing a molten chocolate centre that flows on the first spoonful.",
    price: null,
    priceVerified: false,
    isVeg: true,
    image: IMAGES.menuDessert,
    note: "Live price on Swiggy",
  },
];
