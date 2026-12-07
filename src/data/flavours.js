export const FLAVOURS = [
  {
    id: 'mint',
    name: 'Mint Choco Chip',
    tab: 'Mint',
    word: 'Mint',
    tagline: 'Garden-fresh peppermint cream studded with crisp 70% dark cacao shards.',
    notes: ['Cool Peppermint', 'Dark Cacao Crunch', 'Velvet Cream'],
    calories: 190,
    price: 4.5,
    badge: 'Bestseller',
    backdrop: '#2FBF5C',
    accentDark: '#136B30',
    ink: '#FFFFFF',
    shadowCol: 'rgba(10,70,30,.22)',
    shadowDark: false,
    wrapperImg: './assets/mint.png',
    wrapperSize: [471, 983],
    anatomy: {
      origin: 'Willamette Valley Peppermint Oil',
      crunch: 'Single-Origin Peruvian Cacao Nibs',
      texture: 'Whipped Double-Cream Base',
    },
  },
  {
    id: 'cookies',
    name: 'Cookies & Cream',
    tab: 'Cookies',
    word: 'Cookies',
    tagline: 'Sweet cream gelato folded with crushed Dutch-cocoa wafer biscuits.',
    notes: ['Dutch Cocoa Wafer', 'Sweet Cream', 'Fudge Swirl'],
    calories: 210,
    price: 4.5,
    badge: 'Fan Favourite',
    backdrop: '#1F6FDB',
    accentDark: '#0D3B80',
    ink: '#FFFFFF',
    shadowCol: 'rgba(10,30,90,.22)',
    shadowDark: false,
    wrapperImg: './assets/cookies.png',
    wrapperSize: [476, 985],
    anatomy: {
      origin: 'Grass-Fed Jersey Sweet Cream',
      crunch: 'House-Baked Black Cocoa Cookies',
      texture: 'Slow-Churned Low-Air Core',
    },
  },
  {
    id: 'mango',
    name: 'Mango Magic',
    tab: 'Mango',
    word: 'Mango',
    tagline: 'Sun-ripened Alphonso mango puree spun into a silky tropical bar.',
    notes: ['Alphonso Mango', 'Zesty Lime Hint', 'Silky Sorbetto'],
    calories: 150,
    price: 4.5,
    badge: 'Real Fruit',
    backdrop: '#FBA91B',
    accentDark: '#8F5600',
    ink: '#FFFFFF',
    shadowCol: 'rgba(120,60,0,.22)',
    shadowDark: false,
    wrapperImg: './assets/mango.png',
    wrapperSize: [481, 992],
    anatomy: {
      origin: 'Ratnagiri Alphonso Mango Harvest',
      crunch: 'Pressed Green Lime Zest Oil',
      texture: 'Dairy-Light Tropical Sorbetto',
    },
  },
  {
    id: 'strawberry',
    name: 'Strawberry Blush',
    tab: 'Strawberry',
    word: 'Strawberry',
    tagline: 'Crushed summer strawberries macerated in honey and sweet milk.',
    notes: ['Crushed Berries', 'Wildflower Honey', 'Creamy Blush'],
    calories: 165,
    price: 4.5,
    badge: 'Summer Pick',
    backdrop: '#F04C7D',
    accentDark: '#8A153A',
    ink: '#FFFFFF',
    shadowCol: 'rgba(100,10,40,.22)',
    shadowDark: false,
    wrapperImg: './assets/strawberry.png',
    wrapperSize: [454, 978],
    anatomy: {
      origin: 'Hand-Picked Albion Strawberries',
      crunch: 'Freeze-Dried Berry Ribbons',
      texture: 'Cultured Sweet Milk Cream',
    },
  },
  {
    id: 'vanilla',
    name: 'Vanilla Dream',
    tab: 'Vanilla',
    word: 'Vanilla',
    tagline: 'Speckled Madagascar bourbon vanilla bean in rich golden custard.',
    notes: ['Bourbon Vanilla', 'Golden Custard', 'Warm Caramel'],
    calories: 185,
    price: 4.5,
    badge: 'Signature Classic',
    backdrop: '#F7E6BE',
    accentDark: '#5A2A14',
    ink: '#5A2A14',
    shadowCol: 'rgba(255,255,255,.45)',
    shadowDark: true,
    wrapperImg: './assets/vanilla.png',
    wrapperSize: [447, 979],
    anatomy: {
      origin: 'Whole-Cured Madagascar Vanilla Pods',
      crunch: 'Toasted Brown-Butter Finish',
      texture: 'French-Style Custard Base',
    },
  },
  {
    id: 'chocolate',
    name: 'Chocolate Fudge',
    tab: 'Chocolate',
    word: 'Chocolate',
    tagline: 'Velvety roasted cacao fudge dipped in a snap-crisp Belgian shell.',
    notes: ['Belgian Fudge', 'Roasted Cacao', 'Espresso Hint'],
    calories: 225,
    price: 4.75,
    badge: 'Rich & Bold',
    backdrop: '#6E2C14',
    accentDark: '#3A1407',
    ink: '#FFFFFF',
    shadowCol: 'rgba(30,10,0,.30)',
    shadowDark: true,
    wrapperImg: './assets/chocolate.png',
    wrapperSize: [431, 951],
    anatomy: {
      origin: '72% Belgian Callebaut Dark Chocolate',
      crunch: 'Tempered Snap-Coat Shell',
      texture: 'Dense Molten Fudge Center',
    },
  },
];

export const SLOTS = [
  { x: 380, y: 165, layer: 'fruit' },   // A
  { x: 960, y: 228, layer: 'fruit' },   // B
  { x: 298, y: 470, layer: 'fruit' },   // C
  { x: 1245, y: 455, layer: 'fruit' },  // D
  { x: 955, y: 590, layer: 'fruit' },   // E
  { x: -10, y: 580, layer: 'corner' },  // F blurred, bottom-left
  { x: 1283, y: 35, layer: 'corner' },  // G blurred, top-right
];

export const SHDATA = [
  [345, 650, 170, 24],
  [720, 708, 320, 30],
  [1318, 638, 160, 22],
  [1045, 760, 150, 22],
];

export const PIECES = {
  mint: [
    { item: 1, w: 110, rot: -12, mirror: false },
    { item: 2, w: 150, rot: 0, mirror: false },
    { item: 3, w: 125, rot: 10, mirror: false },
    { item: 1, w: 115, rot: 25, mirror: false },
    { item: 2, w: 140, rot: -20, mirror: true },
    { item: 2, w: 255, rot: 0, mirror: false },
    { item: 1, w: 200, rot: 20, mirror: false },
  ],
  cookies: [
    { item: 3, w: 100, rot: 0, mirror: false },
    { item: 1, w: 150, rot: -15, mirror: false },
    { item: 2, w: 140, rot: 8, mirror: false },
    { item: 1, w: 140, rot: 20, mirror: false },
    { item: 3, w: 105, rot: 30, mirror: false },
    { item: 1, w: 255, rot: 0, mirror: false },
    { item: 2, w: 200, rot: 15, mirror: false },
  ],
  mango: [
    { item: 2, w: 140, rot: -10, mirror: false },
    { item: 3, w: 130, rot: 15, mirror: false },
    { item: 1, w: 150, rot: 0, mirror: false },
    { item: 2, w: 145, rot: 20, mirror: false },
    { item: 1, w: 140, rot: -12, mirror: false },
    { item: 1, w: 260, rot: 0, mirror: false },
    { item: 3, w: 200, rot: 20, mirror: false },
  ],
  strawberry: [
    { item: 1, w: 128, rot: 0, mirror: false },
    { item: 2, w: 117, rot: 20, mirror: false },
    { item: 3, w: 140, rot: -10, mirror: false },
    { item: 3, w: 135, rot: 15, mirror: false },
    { item: 2, w: 146, rot: -15, mirror: false },
    { item: 1, w: 245, rot: 0, mirror: false },
    { item: 1, w: 200, rot: 20, mirror: false },
  ],
  vanilla: [
    { item: 1, w: 125, rot: 0, mirror: false },
    { item: 3, w: 150, rot: -20, mirror: false },
    { item: 2, w: 150, rot: 8, mirror: false },
    { item: 1, w: 130, rot: 15, mirror: false },
    { item: 3, w: 145, rot: 25, mirror: true },
    { item: 1, w: 250, rot: 0, mirror: false },
    { item: 2, w: 210, rot: 20, mirror: false },
  ],
  chocolate: [
    { item: 2, w: 115, rot: -15, mirror: false },
    { item: 1, w: 145, rot: 10, mirror: false },
    { item: 3, w: 140, rot: 0, mirror: false },
    { item: 2, w: 125, rot: 25, mirror: false },
    { item: 1, w: 140, rot: -10, mirror: true },
    { item: 1, w: 260, rot: 0, mirror: false },
    { item: 2, w: 200, rot: 20, mirror: false },
  ],
};

export const COV = [
  [0, 0], [0.031, 0.006], [0.134, 0.012], [0.206, 0.023],
  [0.278, 0.047], [0.34, 0.07], [0.412, 0.105], [0.485, 0.158],
  [0.546, 0.246], [0.583, 0.55], [0.62, 0.825], [0.69, 0.9],
  [0.79, 0.94], [0.85, 0.956], [0.93, 0.975], [1, 1],
];

export const DUR = 970;
export const FACTORS = { word: 0.4, shadow: 0.3, stick: 0.15, fruit: 0.55, corner: 0.75 };
export const LKEYS = ['word', 'shadow', 'stick', 'fruit', 'corner'];
export const WRAPPER_TARGET_H = 550;
export const WRAPPER_TOP_Y = 120;
export const WRAPPER_ANGLE = 16;

export const CRAFT_PILLARS = [
  {
    num: '01',
    title: 'Single-Origin Glaze & Crunch',
    desc: 'Every chocolate chip and dip shell uses 70%+ Belgian and Peruvian cacao, tempered for a clean audible snap before melting on the tongue.',
  },
  {
    num: '02',
    title: 'Low-Air, Slow-Churned Core',
    desc: 'We churn at half the industry overrun so every bite feels dense, velvety, and naturally rich—never icy or foamy.',
  },
  {
    num: '03',
    title: 'Real Purees & Whole Pods',
    desc: 'Alphonso mangoes from Ratnagiri, Albion strawberries, and whole-cured Madagascar vanilla beans. Zero synthetic dyes or corn syrup.',
  },
];

export const REVIEWS = [
  {
    quote: '“The Mango Magic bar tastes like biting straight into a chilled Alphonso mango—absurdly silky with zero artificial aftertaste.”',
    author: 'Maya Lin',
    role: 'Food Editor · Bon Appétit Dispatch',
    flavour: 'Mango Magic',
  },
  {
    quote: '“Finally a Mint Choco Chip stick that uses real peppermint leaf oil instead of toothpaste flavouring. Our freezer stays stocked.”',
    author: 'Daniel Okafor',
    role: 'Pastry Chef · Hearth & Rye',
    flavour: 'Mint Choco Chip',
  },
  {
    quote: '“The custom 6-pack arrives rock-solid in dry ice within two hours. Vanilla Dream is pure nostalgia elevated.”',
    author: 'Elena Rostova',
    role: 'Verified Chillix Club Member',
    flavour: 'Vanilla Dream',
  },
];
