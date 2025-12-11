export const products = [
  // --------------------------------------------------------------------
  // PRODUCT 1
  // --------------------------------------------------------------------
  {
    id: 1,
    name: "Amrutam Kuntal Care Hair Spa | Do-it-yourself Hair Treatment",
    price: "₹ 649",
    volume: "200 ml",
    rating: 4.8,
    reviews: 204,
    image:
      "https://images.pexels.com/photos/3738341/pexels-photo-3738341.jpeg?auto=compress&cs=tinysrgb&w=800",

    gallery: [
      "https://images.pexels.com/photos/3738341/pexels-photo-3738341.jpeg?w=800",
      "https://images.pexels.com/photos/3735638/pexels-photo-3735638.jpeg?w=800",
      "https://images.pexels.com/photos/3735160/pexels-photo-3735160.jpeg?w=800",
    ],

    shortDescription:
      "Revitalizing Ayurvedic hair spa that nourishes dry and frizzy hair.",
    longDescription:
      "Made with Triphala, Bhringraj and Eucalyptus oil, this hair spa strengthens roots, adds shine, reduces stress and promotes growth.",

    ingredients: [
      {
        id: "triphala1",
        name: "Triphala",
        image:
          "https://images.pexels.com/photos/5946791/pexels-photo-5946791.jpeg?w=800",
        shortDescription: "Strengthens hair roots.",
        longDescription:
          "Triphala rejuvenates the scalp, improves circulation and strengthens follicles.",
        benefits: ["Strengthens roots", "Reduces dandruff", "Improves shine"],
      },
      {
        id: "bhringraj1",
        name: "Bhringraj",
        image:
          "https://images.pexels.com/photos/5946792/pexels-photo-5946792.jpeg?w=800",
        shortDescription: "Promotes hair growth.",
        longDescription:
          "Bhringraj nourishes follicles, prevents hair fall and promotes new growth.",
        benefits: ["Boosts growth", "Reduces greying", "Adds shine"],
      },
      {
        id: "eucalyptus1",
        name: "Eucalyptus Oil",
        image:
          "https://images.pexels.com/photos/5946793/pexels-photo-5946793.jpeg?w=800",
        shortDescription: "Reduces scalp irritation.",
        longDescription:
          "Soothes itchy scalp, reduces inflammation and naturally cleanses.",
        benefits: ["Anti-inflammatory", "Cooling", "Cleansing"],
      },
    ],
  },

  // --------------------------------------------------------------------
  // PRODUCT 2
  // --------------------------------------------------------------------
  {
    id: 2,
    name: "Amrutam Herbal Shampoo | Natural & Gentle Hair Cleanser",
    price: "₹ 549",
    volume: "200 ml",
    rating: 4.6,
    reviews: 132,
    image:
      "https://images.pexels.com/photos/3735160/pexels-photo-3735160.jpeg?w=800",

    gallery: [
      "https://images.pexels.com/photos/3735160/pexels-photo-3735160.jpeg?w=800",
      "https://images.pexels.com/photos/3738341/pexels-photo-3738341.jpeg?w=800",
    ],

    shortDescription: "Herbal shampoo for strong, clean and healthy hair.",
    longDescription:
      "An all-natural shampoo enriched with Triphala, Neem and Aloe Vera to nourish the scalp and strengthen hair.",

    ingredients: [
      { id: "triphala2", name: "Triphala" },
      { id: "neem2", name: "Neem" },
      { id: "aloe-vera2", name: "Aloe Vera" },
    ],
  },

  // --------------------------------------------------------------------
  // PRODUCT 3
  // --------------------------------------------------------------------
  {
    id: 3,
    name: "Nari Soundarya Malt | Women’s Wellness Tonic",
    price: "₹ 899",
    volume: "250 g",
    rating: 4.9,
    reviews: 311,
    image:
      "https://images.pexels.com/photos/3734829/pexels-photo-3734829.jpeg?w=800",

    gallery: [
      "https://images.pexels.com/photos/3734829/pexels-photo-3734829.jpeg?w=800",
    ],

    shortDescription: "Ayurvedic formula supporting women's hormonal balance.",
    longDescription:
      "Contains Shatavari, Ashoka and Yashtimadhu that support reproductive health and overall vitality.",

    ingredients: [
      { id: "shatavari3", name: "Shatavari" },
      { id: "ashoka3", name: "Ashoka" },
      { id: "yashtimadhu3", name: "Yashtimadhu" },
    ],
  },

  // --------------------------------------------------------------------
  // PRODUCT 4
  // --------------------------------------------------------------------
  {
    id: 4,
    name: "Brain Key Malt | Boosts Memory & Focus",
    price: "₹ 799",
    volume: "250 g",
    rating: 4.7,
    reviews: 140,
    image:
      "https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?w=800",

    gallery: [
      "https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?w=800",
    ],

    shortDescription: "Sharpen your memory with Brahmi & Shankhpushpi.",
    longDescription:
      "This mind-enhancing Ayurvedic blend supports focus, calmness and brain nourishment.",

    ingredients: [
      { id: "brahmi4", name: "Brahmi" },
      { id: "shankhpushpi4", name: "Shankhpushpi" },
    ],
  },

  // --------------------------------------------------------------------
  // PRODUCT 5
  // --------------------------------------------------------------------
  {
    id: 5,
    name: "Pain Relief Oil | Muscle & Joint Comfort",
    price: "₹ 499",
    volume: "100 ml",
    rating: 4.4,
    reviews: 89,
    image:
      "https://images.pexels.com/photos/6621183/pexels-photo-6621183.jpeg?w=800",

    gallery: [
      "https://images.pexels.com/photos/6621183/pexels-photo-6621183.jpeg?w=800",
    ],

    shortDescription: "Effective oil for joint stiffness and body pain.",
    longDescription:
      "Enriched with Maha Narayan Taila, Eucalyptus and Sesame oil.",

    ingredients: [
      { id: "eucalyptus5", name: "Eucalyptus" },
      { id: "sesame5", name: "Sesame Oil" },
    ],
  },

  // --------------------------------------------------------------------
  // PRODUCT 6–20 (LIGHTWEIGHT PRODUCTS)
  // --------------------------------------------------------------------
  ...Array.from({ length: 15 }).map((_, i) => {
    const base = i + 6;
    return {
      id: base,
      name: `Ayurvedic Wellness Product ${base}`,
      price: `₹ ${400 + base * 20}`,
      volume: "200 ml",
      rating: 4.5,
      reviews: 50 + base * 3,
      image:
        "https://images.pexels.com/photos/6621430/pexels-photo-6621430.jpeg?w=800",
      gallery: [
        "https://images.pexels.com/photos/6621430/pexels-photo-6621430.jpeg?w=800",
      ],
      shortDescription: "A natural Ayurvedic wellness formulation.",
      longDescription:
        "Packed with essential herbs promoting overall balance and holistic health.",
      ingredients: [
        { id: `neem${base}`, name: "Neem" },
        { id: `aloe-vera${base}`, name: "Aloe Vera" },
      ],
    };
  }),
];
