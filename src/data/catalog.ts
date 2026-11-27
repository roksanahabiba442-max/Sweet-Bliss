import { CategoryInfo, CustomerReview, PolicyKey, Product } from '../types';

export const BRAND_ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrBPGpuaWJ0rdJIdDJh4eEzQqjxGLJ_11RDI5MB4NyIi8FpxJKWPxrvZS1k7X1TT1Q3bNgq6kXTvPSJaROEf2-dX_up1fmQHnw9ykdeSJ8C_gWfLW70l5B5IceUCdNkM71fYGSiRgx5nh3HvA4-cfJEqXsttAjd-4fF1Etc4Aup0MlkXSBjHCOGVQuXkKq6QQDiQKqZhBpIJIhhj6LCc1ddNrRBW7mOgkw7sQ86qgs4',
  heroSpread:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCIz0qozLb1TQ5C9069gsLn9uOkbu4v49CE8oM-0rT7rj-r11DOOfooZy_4RWnvyUoOuwDj9hfCUArRnktnQrdDazj5g-kGf2jlFQIdrbruV-hMr-Az8wSn5OdNoWHX3G6ki4zIb7DdrhH_yAs_3_bDYdleNh1HSbcc2aPZm8E5vJ5srNrqChI81RcuulyCv0URaWeLZzi04WfbhKOFE_QtBnoYN7Rg5Qrhm_GRH2q-q17FZGFjvuTa',
  brownies:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDyiebQsEJANXXlROwYLhRWRIqZXdCQ3uLV0C7hsADbNSCV4w03nftnrWhDpSupk1wyMgRgzSnhCOS304HYmlZjWQZEj9MqrBSYpn6rmcrDycJg2W1vfLX5P6H-2Ip_52JvhQy4LI07OToVwaOATEKFvquGHp1CilocwCugHwMnJ-a7rlA5rQWWMU29-JGqDy0QpaWIJy0EYeNydBwtxhuvVioU52cAbe-L5GPQ42c',
  mousseCups:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB0StVtiRcOlkqPYVHBjpupOBxeo5Lahx0L1hL2DG1XxzyV9M_QDH6HZZWB3kCGJN2wsyVAINvv8szbw0qfjsyVbBkB79Oy8Wams25XvZ4L5B7_7BJVaUyh2coDmEGlqefGlJcN-nYMSMj6maZACwk2efqx8xHpB-aPtV9cMjdEM0oIeQcgw8UIPobRYozPPIFvyjweP-Gpf0lGHGJqzImzjNKKiqhAlMEatDWtC7o',
  trufflesBox:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA_QKyuKADTWxZBNuVwOZ0CqI1zM2bPerw6JwWBWMnerXNNJBVE29Mh0y1ddxi33M7Ov3Nm3lhwTPDnyRntrsfVeYfM0P7lKor-MXdXjDYFKcbvpwFlje7E4Ch4EZ_RnsGDFTsg3HGzLiAHHwkQPEE47QIMk9IBQBn7F0Pbw4u92nAqrUqPO523IR7Z_NQ_tANW6cp1zqYukn4xeKet_NsAe3rKg_9dLurL9I-S-ow',
  berryCheesecake:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBMHnSmYsrwj1YQYpAGbEKjRK1Z9jR5pDxV_bcv1falOWe6g3H1FU3GKSAuWCUZ_9sQa5o1VI0byqwWH_KJjnxwhEhtMb5I65qu0tqkWDkpVHf4x5yYReJPnDcwAWJG29R0jFQmNEhWf14F0PJQqptm0-i2l7v623bSDklCj8K_gcKV3XjipkYBPutW2NS5_BUBG1uN3S9NjFZFX7YnhTx9X6inJy3DHxC_8vLetbY',
  oreoCup:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuChxa2LKW18VMNsjoN1CItj_ZE63Tbh-TkNX9J_aVoYVC179erKle5fgaUwc57zoWPUqYN-3j7YU3Cl0CHxModxKirP2EGgxLDRN1LvIjM9c8d3BoViNZwYraqvvdmM0ildvk-mOa_aqZ822jInIpdNkPAgPo2Y8xfigOLLaXWdpN4EGqEiioIDCH-AySd3mwYvyvruW44aDDtoji_lD61UHGMAjLgi3kFjeGfQppo',
  celebrationBox:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBungxK9mc0mEkpu4-C3FXcj7nI08wr7p_AxrH83OoEMLIvVZ6ppu9bSM4tBjjnSADWS486pyEKjdm7EvrrmNv44LX9P6Ve-kBOLH5vnDScYgjEjLD9BXLnJFQJAIXeh2YgSM8PgBCtcMDAYRHYPc3VOXk6Kga2a2hGmB0lNl3sl84-bVPXvm1rMcUsu-rqDFk8kn7ZaDOvV1YWkOyoESi3Mgq90cgsR7FzhzyPd8U',
  favoritesMosaic:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBxD_BD-qR_k6W7FYFv2CJf1B88R8ikjB3UShCSf036j3xgkCaNUOI8Awh7ITnqS-w1USPHl7TbdXrGu4JlLBSbfLEmsMQkcdygyCJuMcWjYSH6SgI483MFA54bTNXSm8LCZ_nscGjRerjMx_8Yi65aUtfpmagKKvNZh9I4Jq9q77CJ6CeJ75v67yVBMNMUuSdtyvsoVWrhJg4er7IHmfewu5BmkaTGRAsm_r_Kk9VRUD3aTNeQhRSe',
  kitchenStory:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBoGXr54W10GE4lphQjFDvgFrYscc9Ay1NWMWnOSOQ3S4JdyqODCMgGcJAWY_cQa2PDq1C3z0qF1BUehqa_vxXwJ9Guj6fSV-97hLsz5y7eDq9lCQxAzViEquty8L0NSmVpxaCjkJ7CoJjOPxHnmaUPk-QliLaMR4i2FisRlcXPl7a9UJmhz44tp3OblBba8d4YV9AUXnihuJJn6mLLVdQe4XBfdK88R9lhuqhO7rc',
};

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'brownies',
    title: 'Brownies',
    subtitle: 'Fudgy dark cocoa & walnut slabs',
    image: BRAND_ASSETS.brownies,
  },
  {
    slug: 'chocolates',
    title: 'Chocolates',
    subtitle: 'Hand-rolled ganache truffles & bonbons',
    image: BRAND_ASSETS.trufflesBox,
  },
  {
    slug: 'dessert-cups',
    title: 'Dessert Cups',
    subtitle: 'Chilled mousse, Oreo & tiramisu cups',
    image: BRAND_ASSETS.mousseCups,
  },
  {
    slug: 'cheesecakes',
    title: 'Cheesecakes',
    subtitle: 'Velvety mini jars & berry swirls',
    image: BRAND_ASSETS.berryCheesecake,
  },
  {
    slug: 'gift-boxes',
    title: 'Gift Boxes',
    subtitle: 'Ribbon-tied assortments for gifting',
    image: BRAND_ASSETS.celebrationBox,
  },
  {
    slug: 'all',
    title: 'Custom Desserts',
    subtitle: 'Birthdays, anniversaries & corporate',
    isCustomRedirect: true,
    image: BRAND_ASSETS.favoritesMosaic,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'sb-brownies',
    slug: 'chocolate-brownies',
    name: 'Chocolate Brownies',
    category: 'brownies',
    categoryLabel: 'Brownies',
    shortDescription:
      'Rich, crinkly-top homemade fudge brownies baked with 70% dark chocolate and sea salt.',
    fullDescription:
      'Baked fresh in small batches in our Dhaka home kitchen, our signature Chocolate Brownies balance a delicate, shiny crackle crust with a deeply fudgy, melt-in-the-mouth center. Crafted with real butter, dark chocolate, and a hint of espresso to deepen the cocoa aroma.',
    price: 750,
    compareAtPrice: 850,
    unitLabel: 'Box of 6',
    rating: 4.9,
    reviewCount: 342,
    image: BRAND_ASSETS.brownies,
    gallery: [BRAND_ASSETS.brownies, BRAND_ASSETS.favoritesMosaic, BRAND_ASSETS.celebrationBox],
    featured: true,
    bestSeller: true,
    egglessAvailable: true,
    highlightNote: 'Editable placeholder price',
    ingredients: [
      '70% Dark Couverture Chocolate',
      'Cultured Unsalted Butter',
      'Unbleached Pastry Flour',
      'Dutch-Processed Cocoa Powder',
      'Brown Sugar & Cane Sugar',
      'Pure Vanilla Extract & Flaky Sea Salt',
    ],
    allergens: 'Contains dairy, wheat, and eggs (eggless batch available on request). May contain traces of tree nuts.',
    shelfLife: 'Best enjoyed warm within 4 days at cool room temperature or up to 7 days refrigerated.',
    variants: [
      { id: 'box-4', label: 'Box of 4 Pcs', price: 520 },
      { id: 'box-6', label: 'Box of 6 Pcs (Signature)', price: 750, compareAtPrice: 850 },
      { id: 'box-12', label: 'Party Box of 12 Pcs', price: 1420, compareAtPrice: 1600 },
    ],
  },
  {
    id: 'sb-mousse-cups',
    slug: 'chocolate-mousse-cups',
    name: 'Chocolate Mousse Cups',
    category: 'dessert-cups',
    categoryLabel: 'Dessert Cups',
    shortDescription:
      'Airy dark chocolate mousse layered with whipped vanilla cream and crisp cocoa curls.',
    fullDescription:
      'Silky, spoonable indulgence packed in sealed individual dessert cups. Each cup layers light dark-chocolate mousse with lightly sweetened chantilly cream and hand-shaved chocolate curls—chilled before dispatch so it arrives velvety across Dhaka.',
    price: 620,
    unitLabel: 'Set of 4 Cups',
    rating: 4.8,
    reviewCount: 189,
    image: BRAND_ASSETS.mousseCups,
    gallery: [BRAND_ASSETS.mousseCups, BRAND_ASSETS.oreoCup, BRAND_ASSETS.heroSpread],
    featured: true,
    bestSeller: true,
    egglessAvailable: true,
    ingredients: [
      'Belgian Dark Chocolate',
      'Fresh Whipping Cream',
      'Pure Vanilla Bean Paste',
      'Cocoa Nibs & Dark Chocolate Curls',
    ],
    allergens: 'Contains dairy. Prepared in a kitchen that handles nuts and wheat.',
    shelfLife: 'Keep refrigerated; best enjoyed chilled within 48 hours of delivery.',
    variants: [
      { id: 'set-2', label: 'Duo Pack (2 Cups)', price: 330 },
      { id: 'set-4', label: 'Sharing Pack (4 Cups)', price: 620 },
      { id: 'set-6', label: 'Gathering Pack (6 Cups)', price: 890 },
    ],
  },
  {
    id: 'sb-mini-cheesecakes',
    slug: 'mini-cheesecakes',
    name: 'Mini Cheesecakes',
    category: 'cheesecakes',
    categoryLabel: 'Cheesecakes',
    shortDescription:
      'Creamy baked cream-cheese jars over toasted biscuit crumb, finished with berry compote.',
    fullDescription:
      'Smooth, tangy-sweet mini cheesecakes set over a buttery golden biscuit crust and crowned with homemade wild berry compote. Sized for solo cravings, romantic dates, or effortless dinner-party dessert tables.',
    price: 380,
    unitLabel: 'Per Jar',
    rating: 4.9,
    reviewCount: 210,
    image: BRAND_ASSETS.berryCheesecake,
    gallery: [BRAND_ASSETS.berryCheesecake, BRAND_ASSETS.favoritesMosaic, BRAND_ASSETS.heroSpread],
    featured: true,
    egglessAvailable: true,
    ingredients: [
      'Cream Cheese',
      'Butter Digestive Biscuit Base',
      'Homemade Strawberry & Raspberry Compote',
      'Fresh Cream & Lemon Zest',
    ],
    allergens: 'Contains dairy and wheat.',
    shelfLife: 'Keep chilled; enjoy within 3 days of delivery.',
    variants: [
      { id: 'jar-1', label: 'Single Jar (Wild Berry)', price: 380 },
      { id: 'jar-2', label: 'Tasting Duo (Berry + Classic)', price: 740 },
      { id: 'jar-4', label: 'Box of 4 Mini Cheesecakes', price: 1440 },
    ],
  },
  {
    id: 'sb-truffles',
    slug: 'handmade-chocolate-truffles',
    name: 'Handmade Chocolate Truffles',
    category: 'chocolates',
    categoryLabel: 'Chocolates',
    shortDescription:
      'Hand-rolled dark ganache truffles coated in roasted hazelnut, cocoa dust, and caramel crunch.',
    fullDescription:
      'Rolled and tempered by hand in small batches, our Handmade Chocolate Truffles bring together dark chocolate ganache, roasted hazelnut praline, and delicate raspberry-infused centers inside a keepsake gift box.',
    price: 1200,
    unitLabel: '12 Pcs Box',
    rating: 5.0,
    reviewCount: 415,
    image: BRAND_ASSETS.trufflesBox,
    gallery: [BRAND_ASSETS.trufflesBox, BRAND_ASSETS.celebrationBox, BRAND_ASSETS.favoritesMosaic],
    featured: true,
    bestSeller: true,
    egglessAvailable: true,
    ingredients: [
      'Dark & Milk Couverture Chocolate',
      'Heavy Cream',
      'Roasted Hazelnuts & Almonds',
      'Unsweetened Cocoa Powder',
    ],
    allergens: 'Contains dairy and tree nuts (hazelnuts, almonds).',
    shelfLife: 'Store in a cool dry place or refrigerate; best within 10 days.',
    variants: [
      { id: 'truffle-6', label: 'Petite Box (6 Truffles)', price: 650 },
      { id: 'truffle-12', label: 'Signature Box (12 Truffles)', price: 1200 },
      { id: 'truffle-24', label: 'Grand Box (24 Truffles)', price: 2280 },
    ],
  },
  {
    id: 'sb-oreo-cups',
    slug: 'oreo-dessert-cups',
    name: 'Oreo Dessert Cups',
    category: 'dessert-cups',
    categoryLabel: 'Dessert Cups',
    shortDescription:
      'Crushed cocoa cookies layered with whipped cream-cheese cloud and dark chocolate drizzle.',
    fullDescription:
      'A crowd-pleasing favorite for students, families, and cozy movie nights. Crisp crushed chocolate sandwich cookies folded into airy vanilla cream cheese mousse and finished with glossy fudge ganache.',
    price: 320,
    unitLabel: 'Per Cup',
    rating: 4.7,
    reviewCount: 155,
    image: BRAND_ASSETS.oreoCup,
    gallery: [BRAND_ASSETS.oreoCup, BRAND_ASSETS.mousseCups, BRAND_ASSETS.favoritesMosaic],
    featured: true,
    egglessAvailable: true,
    ingredients: [
      'Crushed Dark Cocoa Cookies',
      'Whipped Cream & Cream Cheese',
      'Semi-Sweet Chocolate Ganache',
      'Pure Vanilla',
    ],
    allergens: 'Contains dairy, wheat, and soy.',
    shelfLife: 'Keep chilled; enjoy within 48 hours for peak cookie crunch.',
    variants: [
      { id: 'cup-1', label: 'Single Cup', price: 320 },
      { id: 'cup-2', label: 'Duo Pack (2 Cups)', price: 620 },
      { id: 'cup-4', label: 'Squad Pack (4 Cups)', price: 1180 },
    ],
  },
  {
    id: 'sb-gift-box',
    slug: 'assorted-chocolate-gift-boxes',
    name: 'Assorted Chocolate Gift Boxes',
    category: 'gift-boxes',
    categoryLabel: 'Gift Boxes',
    shortDescription:
      'Curated celebration box with fudge brownies, handmade truffles, a mousse cup, and gift card.',
    fullDescription:
      'Designed for birthdays, anniversaries, and thoughtful Dhaka surprises. This curated gift box pairs our richest homemade brownies, hand-rolled truffles, and a chilled dessert cup, tied with satin ribbon and an optional handwritten message card.',
    price: 1650,
    unitLabel: 'Curated Hamper',
    rating: 5.0,
    reviewCount: 98,
    image: BRAND_ASSETS.celebrationBox,
    gallery: [BRAND_ASSETS.celebrationBox, BRAND_ASSETS.trufflesBox, BRAND_ASSETS.brownies],
    featured: true,
    bestSeller: true,
    egglessAvailable: true,
    ingredients: [
      '2 Signature Fudge Brownies',
      '4 Handmade Chocolate Truffles',
      '1 Chilled Mousse Dessert Cup',
      'Personalized Ribbon & Note Card',
    ],
    allergens: 'Contains dairy, wheat, eggs, and tree nuts.',
    shelfLife: 'Enjoy chilled cups within 48 hours; brownies and truffles within 4–7 days.',
    variants: [
      { id: 'classic-box', label: 'Classic Assorted Gift Box', price: 1650 },
      { id: 'deluxe-box', label: 'Deluxe Anniversary Hamper', price: 2450 },
    ],
  },
  {
    id: 'sb-walnut-brownie',
    slug: 'walnut-fudge-brownie-slab',
    name: 'Walnut Fudge Brownie Slab',
    category: 'brownies',
    categoryLabel: 'Brownies',
    shortDescription:
      'Dense dark cocoa brownie studded with toasted walnut halves for warm nutty crunch.',
    fullDescription:
      'Toasted walnuts folded generously through our signature dark chocolate batter, creating a satisfying crunch against a silky fudge crumb.',
    price: 480,
    unitLabel: '4-Piece Slab',
    rating: 4.9,
    reviewCount: 124,
    image: BRAND_ASSETS.brownies,
    gallery: [BRAND_ASSETS.brownies, BRAND_ASSETS.heroSpread],
    bestSeller: true,
    egglessAvailable: true,
    ingredients: ['70% Dark Chocolate', 'Roasted Walnuts', 'Cultured Butter', 'Cocoa Powder'],
    allergens: 'Contains dairy, wheat, eggs, and tree nuts (walnuts).',
    shelfLife: 'Best within 5 days at cool room temperature.',
    variants: [
      { id: 'slab-4', label: '4-Piece Slab', price: 480 },
      { id: 'slab-8', label: '8-Piece Sharing Slab', price: 920 },
    ],
  },
  {
    id: 'sb-praline-bonbons',
    slug: 'hazelnut-praline-chocolates',
    name: 'Hazelnut Praline Chocolates',
    category: 'chocolates',
    categoryLabel: 'Chocolates',
    shortDescription:
      'Crisp milk & dark chocolate shells filled with silky roasted hazelnut gianduja.',
    fullDescription:
      'Delicate molded artisan chocolates filled with slow-ground caramelized hazelnut praline. Crafted for effortless gifting or refined afternoon coffee pairings.',
    price: 980,
    unitLabel: '10 Pcs Box',
    rating: 4.8,
    reviewCount: 87,
    image: BRAND_ASSETS.trufflesBox,
    gallery: [BRAND_ASSETS.trufflesBox, BRAND_ASSETS.celebrationBox],
    egglessAvailable: true,
    ingredients: ['Milk & Dark Chocolate', 'Caramelized Hazelnuts', 'Pure Cocoa Butter'],
    allergens: 'Contains dairy and tree nuts (hazelnuts).',
    shelfLife: 'Store cool; best within 14 days.',
    variants: [
      { id: 'praline-10', label: 'Box of 10 Bonbons', price: 980 },
      { id: 'praline-18', label: 'Box of 18 Bonbons', price: 1680 },
    ],
  },
  {
    id: 'sb-biscoff-cheesecake',
    slug: 'caramel-biscoff-cheesecake-jar',
    name: 'Caramel Biscuit Mini Cheesecake',
    category: 'cheesecakes',
    categoryLabel: 'Cheesecakes',
    shortDescription:
      'Spiced caramelized biscuit crust topped with silky cheesecake and warm caramel glaze.',
    fullDescription:
      'Velvety no-bake cream cheese filling layered with spiced caramelized biscuit crumble and a ribbon of golden caramel drizzle.',
    price: 410,
    unitLabel: 'Per Jar',
    rating: 4.9,
    reviewCount: 142,
    image: BRAND_ASSETS.berryCheesecake,
    gallery: [BRAND_ASSETS.berryCheesecake, BRAND_ASSETS.heroSpread],
    bestSeller: true,
    egglessAvailable: true,
    ingredients: ['Cream Cheese', 'Spiced Caramel Biscuit', 'Whipped Cream', 'Caramel Spread'],
    allergens: 'Contains dairy, wheat, and soy.',
    shelfLife: 'Keep chilled; enjoy within 3 days.',
    variants: [
      { id: 'biscoff-1', label: 'Single Jar', price: 410 },
      { id: 'biscoff-3', label: 'Trio Pack (3 Jars)', price: 1180 },
    ],
  },
  {
    id: 'sb-tasting-trio',
    slug: 'dhaka-tasting-trio-gift-box',
    name: 'Sweet Bliss Tasting Trio Box',
    category: 'gift-boxes',
    categoryLabel: 'Gift Boxes',
    shortDescription:
      'Customer-favorite gift combo with 4 brownies, 6 truffles, and custom ribbon greeting.',
    fullDescription:
      'Our most-ordered Dhaka gifting set—combining 4 signature fudge brownies and 6 handmade truffles in a protective insulated presentation box.',
    price: 1480,
    unitLabel: 'Gift Combo',
    rating: 5.0,
    reviewCount: 204,
    image: BRAND_ASSETS.favoritesMosaic,
    gallery: [BRAND_ASSETS.favoritesMosaic, BRAND_ASSETS.celebrationBox],
    bestSeller: true,
    egglessAvailable: true,
    ingredients: ['4 Fudge Brownies', '6 Handmade Truffles', 'Gift Ribbon & Card'],
    allergens: 'Contains dairy, wheat, eggs, and nuts.',
    shelfLife: 'Enjoy brownies within 4 days and truffles within 10 days.',
    variants: [
      { id: 'trio-std', label: 'Standard Tasting Trio', price: 1480 },
      { id: 'trio-plus', label: 'Trio + 2 Dessert Cups', price: 2050 },
    ],
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Farhana K.',
    initials: 'FK',
    area: 'Gulshan, Dhaka',
    occasion: 'Weekend Family Treat',
    rating: 5,
    quote:
      'The chocolate brownies have that glossy crackly top and a genuinely fudgy center without feeling overly sweet. My whole family finished the box in one evening.',
    productPurchased: 'Chocolate Brownies',
  },
  {
    id: 'rev-2',
    name: 'Tanvir A.',
    initials: 'TA',
    area: 'Dhanmondi, Dhaka',
    occasion: 'Anniversary Gifting',
    rating: 5,
    quote:
      'Ordered an assorted chocolate gift box with a custom chocolate message plaque for our anniversary. Arrived chilled, neatly packed, and felt so thoughtful.',
    productPurchased: 'Assorted Chocolate Gift Boxes',
  },
  {
    id: 'rev-3',
    name: 'Nabila R.',
    initials: 'NR',
    area: 'Uttara, Dhaka',
    occasion: 'Birthday Dinner Table',
    rating: 5,
    quote:
      'The chocolate mousse cups and mini cheesecakes were the highlight of our dinner gathering. Seamless WhatsApp coordination from order to doorstep.',
    productPurchased: 'Chocolate Mousse Cups & Mini Cheesecakes',
  },
];

export const POLICIES: Record<PolicyKey, { title: string; updated: string; sections: { heading: string; body: string }[] }> = {
  delivery: {
    title: 'Dhaka Delivery Policy',
    updated: 'Editable Placeholder Policy',
    sections: [
      {
        heading: 'Fresh Batch Preparation',
        body: 'All Sweet Bliss brownies, chocolates, dessert cups, and cheesecakes are prepared in small batches in Dhaka. Orders placed before our daily cutoff are scheduled for same-day or next-day dispatch depending on kitchen capacity.',
      },
      {
        heading: 'Protective & Insulated Packaging',
        body: 'Chilled items such as mousse cups, mini cheesecakes, and truffles are packed in cushioned, temperature-conscious boxes to preserve texture during transit across Dhaka.',
      },
      {
        heading: 'Delivery Fees & Pickup (Placeholder)',
        body: 'Delivery charges vary by Dhaka zone and are shown as editable placeholder rates during checkout until confirmed via WhatsApp. Optional kitchen pickup is available by scheduled time slot.',
      },
    ],
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    updated: 'Editable Placeholder Policy',
    sections: [
      {
        heading: 'Order Cancellations',
        body: 'Standard catalog orders may be cancelled or rescheduled at least 6 hours before batch preparation begins. Custom celebration boxes and personalized chocolate messages require 24 hours notice.',
      },
      {
        heading: 'Quality & Transit Care',
        body: 'If your dessert box arrives damaged or incorrect, please share a photo on WhatsApp within 2 hours of delivery so we can arrange a prompt replacement or resolution.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    updated: 'Editable Placeholder Policy',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'We collect only the contact, delivery area, and gift note details needed to prepare and coordinate your Dhaka dessert order or WhatsApp inquiry.',
      },
      {
        heading: 'Data Usage',
        body: 'Your phone number and email are used strictly for order updates, delivery coordination, and optional newsletter drops if you subscribe.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Editable Placeholder Policy',
    sections: [
      {
        heading: 'Pricing & Placeholder Estimates',
        body: 'All menu prices displayed in Bangladeshi Taka (৳) serve as transparent storefront pricing. Custom orders and corporate gift hampers are finalized with an itemized quote prior to preparation.',
      },
      {
        heading: 'Allergens & Storage',
        body: 'Our homemade Dhaka kitchen handles dairy, wheat, eggs, soy, and tree nuts. Please mention any dietary restrictions or eggless requests when ordering.',
      },
    ],
  },
};
