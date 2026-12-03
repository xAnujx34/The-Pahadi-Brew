export type MenuCategory = 'Coffee' | 'Cold Beverages' | 'Snacks' | 'Desserts';

export type DietaryType = 'veg' | 'eggless' | 'contains-egg' | 'vegan-option';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  priceInr: number;
  description: string;
  dietary: DietaryType;
  isFavourite?: boolean;
}

export interface SignatureItem {
  id: string;
  name: string;
  priceInr: number;
  description: string;
  mobileDescription: string;
  imageSrc: string;
  imageAlt: string;
  dietary: DietaryType;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Coffee',
  'Cold Beverages',
  'Snacks',
  'Desserts',
];

export const SIGNATURE_FAVOURITES: SignatureItem[] = [
  {
    id: 'sig-cappuccino',
    name: 'Cappuccino',
    priceInr: 149,
    description:
      'Double-shot estate espresso folded into dense, velvety steamed microfoam.',
    mobileDescription: 'Double-shot espresso, velvety microfoam.',
    imageSrc: '/src/assets/images/sig_cappuccino_1796282321233.jpg',
    imageAlt: 'Cappuccino with rosetta latte art in a stoneware cup',
    dietary: 'veg',
  },
  {
    id: 'sig-hazelnut-latte',
    name: 'Hazelnut Latte',
    priceInr: 189,
    description:
      'House-toasted hazelnut praline infused with rich espresso and creamy milk.',
    mobileDescription: 'House hazelnut praline & silky milk.',
    imageSrc: '/src/assets/images/sig_hazelnut_latte_1796282322254.jpg',
    imageAlt: 'Warm Hazelnut Latte in ribbed glass',
    dietary: 'veg',
  },
  {
    id: 'sig-cold-brew',
    name: 'Himalayan Cold Brew',
    priceInr: 199,
    description:
      '18-hour cold-steeped single-origin roast served crisp over hand-cut ice.',
    mobileDescription: '18-hour cold-steeped over hand-cut ice.',
    imageSrc: '/src/assets/images/sig_cold_brew_1796282322703.jpg',
    imageAlt: 'Himalayan Cold Brew over clear hand-cut ice',
    dietary: 'veg',
  },
  {
    id: 'sig-croissant',
    name: 'Chocolate Croissant',
    priceInr: 129,
    description:
      'Crisp cultured-butter pastry laminated around two batons of 70% dark chocolate.',
    mobileDescription: 'Cultured-butter pastry, 70% dark chocolate.',
    imageSrc: '/src/assets/images/sig_croissant_1796282323246.jpg',
    imageAlt: 'Flaky golden Chocolate Croissant on ceramic plate',
    dietary: 'eggless',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Coffee (6 items)
  {
    id: 'coffee-cappuccino',
    name: 'Cappuccino',
    category: 'Coffee',
    priceInr: 149,
    description: 'Double-shot Himalayan estate espresso folded into velvety steamed microfoam.',
    dietary: 'veg',
    isFavourite: true,
  },
  {
    id: 'coffee-hazelnut-latte',
    name: 'Hazelnut Latte',
    category: 'Coffee',
    priceInr: 189,
    description: 'House-toasted hazelnut praline infused with rich espresso and silky milk.',
    dietary: 'veg',
    isFavourite: true,
  },
  {
    id: 'coffee-v60',
    name: 'Pahadi Pour-Over (V60)',
    category: 'Coffee',
    priceInr: 169,
    description: 'Light-roast Chikmagalur & Himalayan blend with bright citrus and almond notes.',
    dietary: 'vegan-option',
  },
  {
    id: 'coffee-cortado',
    name: 'Cinnamon Jaggery Cortado',
    category: 'Coffee',
    priceInr: 159,
    description: 'Equal parts espresso and warm milk sweetened with organic gur and Ceylon cinnamon.',
    dietary: 'veg',
  },
  {
    id: 'coffee-americano',
    name: 'Classic Americano',
    category: 'Coffee',
    priceInr: 129,
    description: 'Double ristretto pulled over hot spring water for a clean, lingering finish.',
    dietary: 'vegan-option',
  },
  {
    id: 'coffee-mocha',
    name: 'Dark Cocoa Mocha',
    category: 'Coffee',
    priceInr: 199,
    description: 'Single-origin Idukki dark chocolate melted into espresso and steamed milk.',
    dietary: 'veg',
  },

  // Cold Beverages (6 items)
  {
    id: 'cold-himalayan-brew',
    name: 'Himalayan Cold Brew',
    category: 'Cold Beverages',
    priceInr: 199,
    description: '18-hour cold-steeped single-origin roast served crisp over hand-cut ice.',
    dietary: 'vegan-option',
    isFavourite: true,
  },
  {
    id: 'cold-espresso-tonic',
    name: 'Espresso Tonic & Rosemary',
    category: 'Cold Beverages',
    priceInr: 209,
    description: 'Chilled botanical tonic, double espresso pull, and fresh garden rosemary.',
    dietary: 'vegan-option',
  },
  {
    id: 'cold-buransh-cooler',
    name: 'Rhododendron Iced Cooler',
    category: 'Cold Beverages',
    priceInr: 159,
    description: 'Traditional Uttarakhand buransh flower cordial with sparkling mountain spring water.',
    dietary: 'vegan-option',
  },
  {
    id: 'cold-caramel-latte',
    name: 'Iced Caramel Latte',
    category: 'Cold Beverages',
    priceInr: 189,
    description: 'House-salted caramel, chilled milk, and a bold double espresso pull.',
    dietary: 'veg',
  },
  {
    id: 'cold-vietnamese',
    name: 'Spiced Vietnamese Iced Coffee',
    category: 'Cold Beverages',
    priceInr: 199,
    description: 'Slow-dripped dark roast layered over sweet condensed milk and cracked ice.',
    dietary: 'veg',
  },
  {
    id: 'cold-matcha-mint',
    name: 'Iced Pahadi Mint Matcha',
    category: 'Cold Beverages',
    priceInr: 219,
    description: 'Ceremonial green tea whisked over oat milk with crushed wild mountain mint.',
    dietary: 'vegan-option',
  },

  // Snacks (6 items)
  {
    id: 'snack-sourdough',
    name: 'Himalayan Herb Sourdough Toast',
    category: 'Snacks',
    priceInr: 219,
    description: 'House-fermented sourdough, whipped ricotta, roasted cherry tomatoes, and wild thyme oil.',
    dietary: 'veg',
  },
  {
    id: 'snack-paneer-bagel',
    name: 'Spiced Paneer Bagel Melt',
    category: 'Snacks',
    priceInr: 229,
    description: 'Toasted sesame bagel, smoky black-pepper paneer, and aged cheddar.',
    dietary: 'veg',
  },
  {
    id: 'snack-brioche',
    name: 'Truffle Butter Brioche',
    category: 'Snacks',
    priceInr: 199,
    description: 'Warm griddled brioche bun with soft-folded herb eggs and chives.',
    dietary: 'contains-egg',
  },
  {
    id: 'snack-granola',
    name: 'Roasted Almond & Sea Salt Granola Bowl',
    category: 'Snacks',
    priceInr: 179,
    description: 'Thick hung curd, raw mountain multiflora honey, and seasonal orchard fruit.',
    dietary: 'veg',
  },
  {
    id: 'snack-mushroom-toastie',
    name: 'Forest Mushroom & Gruyère Toastie',
    category: 'Snacks',
    priceInr: 239,
    description: 'Garlicky sautéed button & shiitake mushrooms pressed in crusty country loaf.',
    dietary: 'veg',
  },
  {
    id: 'snack-buckwheat-crepe',
    name: 'Kuttu & Caramelised Onion Tartine',
    category: 'Snacks',
    priceInr: 209,
    description: 'Crisp Himalayan buckwheat flatbread topped with sweet balsamic onions and goat cheese.',
    dietary: 'veg',
  },

  // Desserts (6 items)
  {
    id: 'dessert-croissant',
    name: 'Chocolate Croissant',
    category: 'Desserts',
    priceInr: 129,
    description: 'Crisp cultured-butter pastry laminated around two batons of 70% dark chocolate.',
    dietary: 'eggless',
    isFavourite: true,
  },
  {
    id: 'dessert-tea-cake',
    name: 'Walnut & Cardamom Tea Cake',
    category: 'Desserts',
    priceInr: 149,
    description: 'Warm brown-butter sponge studded with Uttarakhand walnuts and green cardamom.',
    dietary: 'eggless',
  },
  {
    id: 'dessert-tiramisu',
    name: 'Espresso Tiramisu Jar',
    category: 'Desserts',
    priceInr: 219,
    description: 'Mascarpone cream layered with Pahadi espresso-soaked savoiardi and cocoa.',
    dietary: 'contains-egg',
  },
  {
    id: 'dessert-basque',
    name: 'Burnt Basque Cheesecake',
    category: 'Desserts',
    priceInr: 239,
    description: 'Caramelised crust with a custardy vanilla-bean centre baked fresh each morning.',
    dietary: 'contains-egg',
  },
  {
    id: 'dessert-apple-galette',
    name: 'Harsil Apple & Cinnamon Galette',
    category: 'Desserts',
    priceInr: 179,
    description: 'Rustic flaky shortcrust folded around spiced Uttarakhand orchard apples.',
    dietary: 'eggless',
  },
  {
    id: 'dessert-date-pudding',
    name: 'Warm Jaggery & Date Pudding',
    category: 'Desserts',
    priceInr: 189,
    description: 'Steamed date sponge finished with warm caramelised gur butterscotch sauce.',
    dietary: 'eggless',
  },
];
