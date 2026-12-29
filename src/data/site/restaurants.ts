import { IRestaurant } from "@/types";

// Read from the website's data files on 2026-12-27. Replace with the API response once the endpoint exists.
export const SITE_RESTAURANTS: IRestaurant[] = [
  {
    _id: "ashan",
    name: "Ashan Steakhouse",
    concept: "Steakhouse",
    kosherBadge: "Glatt Kosher",
    kosherInfo: "Kosher · Glatt Kosher, Beit Yosef",
    openTableId: "1561087",
    hoursDays: "Sunday – Thursday",
    meals: [
      {
        meal: "Dinner",
        hours: "6:00 – 10:30"
      }
    ],
    isVisible: true,
    tagline: "An Immersive Steakhouse Experience.",
    text: "Discover an extraordinary steakhouse where sophisticated cuisine meets a futuristic dining environment. Featuring exceptional cuts, inspired presentations, and a distinctive atmosphere, Ashan introduces an exciting new dimension to the steakhouse experience.",
    location: "Inside Casa Nizuc Resort & Spa, Aldea Nizuc, Cancún.",
    info: [
      "Dinner service, reservations recommended.",
      "Included in the Gourmet Kosher Dining Experience (GKDE)."
    ],
    photos: [
      "/images/site/card-casa-nizuc-dining-ashan.webp",
      "/images/site/photos/casa-nizuc-ashan-dining-room.webp",
      "/images/site/photos/casa-nizuc-ashan-sign.webp",
      "/images/site/photos/casa-nizuc-ashan-tuna.webp",
      "/images/site/photos/casa-nizuc-ashan-table.webp",
      "/images/site/photos/casa-nizuc-ashan-dessert.webp",
      "/images/site/photos/casa-nizuc-ashan-lamps.webp",
      "/images/site/photos/casa-nizuc-ashan-sculpture.webp"
    ]
  },
  {
    _id: "zait",
    name: "Zait Mediterranean",
    concept: "Mediterranean",
    kosherBadge: "Glatt Kosher",
    kosherInfo: "Kosher · Glatt Kosher, Beit Yosef",
    openTableId: "1561099",
    hoursDays: "",
    meals: [
      {
        meal: "Dinner",
        hours: "6:00 – 10:30"
      }
    ],
    isVisible: true,
    tagline: "Extraordinary Cuisine. Breathtaking Views.",
    text: "Perched on the 23rd floor, Zait offers a spectacular Mediterranean dining experience with breathtaking 360-degree panoramic views of the lagoon and Caribbean Sea. Discover inspired Mediterranean flavors in an extraordinary setting high above the destination.",
    location: "On the 23rd floor of Casa Nizuc Resort & Spa, Aldea Nizuc, Cancún.",
    info: [
      "Dinner service, reservations recommended.",
      "Home to Casa Nizuc's private Wine Cave.",
      "Included in the Gourmet Kosher Dining Experience (GKDE)."
    ],
    photos: [
      "/images/site/card-casa-nizuc-dining-zait.webp",
      "/images/site/photos/casa-nizuc-dining-zait-terrace.webp"
    ]
  },
  {
    _id: "mayim",
    name: "Mayim Dairy",
    concept: "Dairy Restaurant",
    kosherBadge: "Kosher Chalav Yisroel",
    kosherInfo: "Kosher · Chalav Yisroel",
    openTableId: "",
    hoursDays: "",
    meals: [
      {
        meal: "Breakfast",
        hours: "7:00 – 11:00"
      },
      {
        meal: "Lunch",
        hours: "12:00 – 4:00"
      },
      {
        meal: "Dinner",
        hours: "6:00 – 10:30"
      }
    ],
    isVisible: true,
    tagline: "A Fresh Approach to Dairy Dining.",
    text: "From delicious breakfasts to inviting dairy lunches, Mayim offers a welcoming setting to enjoy fresh flavors, beautifully prepared dishes, and relaxed dining throughout the day.",
    location: "Inside Casa Nizuc Resort & Spa, Aldea Nizuc, Cancún.",
    info: [
      "Breakfast, lunch and dinner.",
      "Included in the Gourmet Kosher Dining Experience (GKDE)."
    ],
    photos: [
      "/images/site/card-casa-nizuc-mayim-buffet.webp",
      "/images/site/photos/casa-nizuc-dining-mayim.webp"
    ]
  },
  {
    _id: "ofek",
    name: "Ofek Rooftop",
    concept: "Sushi & Tapas",
    kosherBadge: "Glatt Kosher",
    kosherInfo: "Kosher · Glatt Kosher, Beit Yosef",
    openTableId: "",
    hoursDays: "",
    meals: [
      {
        meal: "Evening",
        hours: "Premium rooftop: live DJs, weekend events, hookah lounge, cocktails and kosher bites. Lounge access is included in GKDE."
      }
    ],
    isVisible: true,
    tagline: "Elevated Flavors. Rooftop Atmosphere.",
    text: "Discover a vibrant rooftop dining experience featuring creative sushi, flavorful tapas, and a contemporary atmosphere designed for memorable evenings.",
    location: "On the rooftop of Casa Nizuc Resort & Spa, Aldea Nizuc, Cancún.",
    info: [
      "Adults only.",
      "Lounge access is included in the Gourmet Kosher Dining Experience (GKDE)."
    ],
    photos: [
      "/images/site/card-casa-nizuc-dining-ofek.webp",
      "/images/site/photos/casa-nizuc-ofek-rooftop.webp"
    ]
  },
  {
    _id: "noam",
    name: "Noam Coffee Shop",
    concept: "Coffee & Café",
    kosherBadge: "Kosher Chalav Yisroel",
    kosherInfo: "Kosher · Chalav Yisroel",
    openTableId: "",
    hoursDays: "",
    meals: [
      {
        meal: "Breakfast",
        hours: "7:00 – 11:00"
      },
      {
        meal: "Lunch",
        hours: "12:00 – 4:00"
      }
    ],
    isVisible: true,
    tagline: "Your Perfect Coffee Moment.",
    text: "Whether beginning the morning with a freshly brewed coffee, enjoying a delicious pastry, or taking a relaxing afternoon break, Noam offers an inviting café experience throughout the day.",
    location: "Inside Casa Nizuc Resort & Spa, Aldea Nizuc, Cancún.",
    info: [
      "Open throughout the day, no reservation needed.",
      "Included in the Gourmet Kosher Dining Experience (GKDE)."
    ],
    photos: [
      "/images/site/card-casa-nizuc-dining-noam.webp"
    ]
  }
];
