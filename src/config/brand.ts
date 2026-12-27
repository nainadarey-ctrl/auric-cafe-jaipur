export const BRAND = {
  name: "Auric Cafe",
  shortName: "AURIC",
  city: "Jaipur",
  tagline: "Where Moments Turn Golden",
  description:
    "Discover Auric Cafe in Malviya Nagar, Jaipur. A dark-luxury café destination blending Italian & continental flavours, rooftop ambience, handcrafted coffee, and memorable evenings.",
  siteUrl: "https://auriccafejaipur.in", // Update with final production domain

  // Verified business details (cross-checked via District, Swiggy & local listings)
  location: {
    area: "Malviya Nagar",
    addressLine1: "Plot No. 14/71, Sector 5, Girdhar Marg",
    addressLine2: "Niti Nagar, Near Amit Bhardwaj Petrol Pump & WTP",
    cityStatePin: "Jaipur, Rajasthan 302017",
    fullAddress:
      "Plot No. 14/71, Sector 5, Girdhar Marg, Niti Nagar, Near Amit Bhardwaj Petrol Pump & World Trade Park, Malviya Nagar, Jaipur, Rajasthan 302017",
    landmark: "Near World Trade Park (WTP) & Amit Bhardwaj Petrol Pump",
    // Approximate coordinates for Sector 5, Girdhar Marg, Malviya Nagar, Jaipur
    coordinates: {
      lat: 26.8544,
      lng: 75.8058,
    },
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Auric+Cafe+Plot+14%2F71+Girdhar+Marg+Malviya+Nagar+Jaipur+302017",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Auric+Cafe+Girdhar+Marg+Malviya+Nagar+Jaipur+302017&output=embed",
  },

  contact: {
    // Verified via public local listing (Magicpin). Confirm before final launch.
    phoneDisplay: "+91 63671 37959",
    phoneHref: "tel:+916367137959",
    whatsappHref: "https://wa.me/916367137959",
    email: "hello@auriccafejaipur.in", // Editable placeholder
    phoneVerified: true,
  },

  hours: {
    display: "11:00 AM – 11:00 PM",
    days: "Monday – Sunday",
    opens: "11:00",
    closes: "23:00",
    note: "Daily including weekends. Confirm holiday timings directly.",
  },

  // Ordering & Dining Discovery Links
  links: {
    swiggy: "https://www.swiggy.com/city/jaipur/auric-cafe-malviya-nagar-rest1385187",
    district: "https://www.district.in/dining/jaipur/auric-cafe-malviya-nagar",
    // Direct Zomato listing slug was not publicly indexed; links to live Zomato Jaipur search until owner sets exact restaurant URL.
    zomato: "https://www.zomato.com/jaipur/restaurants?q=Auric+Cafe+Malviya+Nagar",
    zomatoVerifiedDirectUrl: false,
    instagram: "https://www.instagram.com/explore/tags/auriccafejaipur/",
    instagramHandle: "@auriccafejaipur", // Verify exact handle before launch
    instagramVerifiedDirectUrl: false,
  },

  cuisines: ["Italian", "Continental", "Fast Food", "Specialty Coffee", "Beverages"],
  dietaryNote: "Pure Vegetarian options available",
  costForTwo: "₹500 – ₹700 for two (approx.)",
  highlights: [
    "Rooftop & Indoor Ambience",
    "Evening Live Music Vibes",
    "Signature Heart-Shaped Pizzas",
    "Late Evening Cafe Hangouts",
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Experience", href: "#experience" },
  { label: "Menu", href: "#menu" },
  { label: "Memories", href: "#memories" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;
