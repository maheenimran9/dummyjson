export interface PostDoc {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

export interface ProductDoc {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  sku: string;
  tags: string[];
}

export interface UserDoc {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  birthDate: string;
  role: string;
  company: {
    department: string;
    name: string;
    title: string;
  };
  address: {
    city: string;
    state: string;
    country: string;
  };
}

export interface RecipeDoc {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  rating: number;
  reviewCount: number;
  mealType: string[];
}

const POST_BASE: Omit<PostDoc, 'id'>[] = [
  {
    title: 'His mother had always taught him',
    body: "His mother had always taught him not to ever think of himself as better than others. He'd tried to live by this motto, even when competition pushed him toward shortcuts.",
    tags: ['history', 'american', 'crime'],
    reactions: { likes: 192, dislikes: 25 },
    views: 305,
    userId: 121,
  },
  {
    title: 'He was an expert but not in a discipline',
    body: 'He was an expert but not in a discipline that anyone could fully appreciate. He knew how to hold the room without raising his voice once.',
    tags: ['french', 'fiction', 'english'],
    reactions: { likes: 859, dislikes: 32 },
    views: 4884,
    userId: 91,
  },
  {
    title: 'Dave watched as the forest burned up on the hill',
    body: 'Dave watched as the forest burned up on the hill, only a few miles from her house. The amber glow painted the kitchen window long past midnight.',
    tags: ['magical', 'history', 'french'],
    reactions: { likes: 1448, dislikes: 39 },
    views: 4152,
    userId: 16,
  },
  {
    title: 'All he wanted was a candy bar',
    body: "All he wanted was a candy bar. It didn't seem like a difficult request, yet the corner store was locked fifteen minutes early.",
    tags: ['mystery', 'english', 'american'],
    reactions: { likes: 359, dislikes: 18 },
    views: 4548,
    userId: 47,
  },
  {
    title: 'Hopes and dreams were dashed that day',
    body: 'Hopes and dreams were dashed that day. It should have been expected, but it still came as a shock to everyone standing on the pier.',
    tags: ['crime', 'mystery', 'love'],
    reactions: { likes: 119, dislikes: 30 },
    views: 626,
    userId: 131,
  },
  {
    title: 'The old lighthouse kept its steady beam',
    body: 'Through thick coastal fog and biting wind, the rotating lens cut clean arcs across the harbor entrance every twelve seconds.',
    tags: ['maritime', 'classic', 'fiction'],
    reactions: { likes: 412, dislikes: 11 },
    views: 1980,
    userId: 24,
  },
  {
    title: 'Notes from a quiet morning commute',
    body: 'The 6:40 train always smelled faintly of roasted coffee and damp wool coats, while commuters scrolled silently through overnight headlines.',
    tags: ['urban', 'journal', 'slice-of-life'],
    reactions: { likes: 274, dislikes: 9 },
    views: 1420,
    userId: 58,
  },
  {
    title: 'Why small distributed teams ship faster',
    body: 'When three engineers share clear ownership of a service boundary, coordination overhead drops and code review cycles stay under two hours.',
    tags: ['engineering', 'software', 'architecture'],
    reactions: { likes: 623, dislikes: 14 },
    views: 3890,
    userId: 12,
  },
  {
    title: 'Designing resilient pagination in REST APIs',
    body: 'Predictable limit and skip parameters paired with total record counts make client-side data tables effortless to paginate and cache.',
    tags: ['api', 'backend', 'mongodb'],
    reactions: { likes: 518, dislikes: 7 },
    views: 2710,
    userId: 33,
  },
  {
    title: 'Rain over the terracotta rooftops of Lahore',
    body: 'Monsoon clouds gathered quickly above the walled city, turning dusty courtyards into cool mirrors reflecting warm lantern light.',
    tags: ['travel', 'culture', 'essay'],
    reactions: { likes: 940, dislikes: 15 },
    views: 5120,
    userId: 74,
  },
  {
    title: 'The clockmaker who refused digital quartz',
    body: 'Every brass gear inside his workshop was cut by hand on a century-old lathe that hummed softly through afternoon tea.',
    tags: ['craft', 'history', 'biography'],
    reactions: { likes: 305, dislikes: 6 },
    views: 1650,
    userId: 82,
  },
  {
    title: 'Lessons learned migrating legacy schemas',
    body: 'Zero-downtime migrations begin with additive fields, dual-write verification, and patient backfill workers rather than big-bang locks.',
    tags: ['database', 'engineering', 'devops'],
    reactions: { likes: 487, dislikes: 19 },
    views: 2945,
    userId: 19,
  },
];

export const SEED_POSTS: PostDoc[] = Array.from({ length: 35 }, (_, idx) => {
  const base = POST_BASE[idx % POST_BASE.length];
  const cycle = Math.floor(idx / POST_BASE.length);
  return {
    id: idx + 1,
    title: cycle === 0 ? base.title : `${base.title} (Part ${cycle + 1})`,
    body: base.body,
    tags: [...base.tags],
    reactions: {
      likes: base.reactions.likes + cycle * 27,
      dislikes: base.reactions.dislikes + cycle * 3,
    },
    views: base.views + cycle * 190,
    userId: base.userId,
  };
});

const PRODUCT_BASE: Omit<ProductDoc, 'id'>[] = [
  {
    title: 'Essence Mascara Lash Princess',
    description: 'Volumizing and lengthening mascara formula designed for clump-free daily definition.',
    category: 'beauty',
    price: 9.99,
    discountPercentage: 7.17,
    rating: 4.94,
    stock: 48,
    brand: 'Essence',
    sku: 'RCH45Q1A',
    tags: ['beauty', 'mascara'],
  },
  {
    title: 'Eyeshadow Palette with Mirror',
    description: 'Twelve versatile matte and shimmer shades housed in a compact travel mirror case.',
    category: 'beauty',
    price: 19.99,
    discountPercentage: 5.5,
    rating: 4.32,
    stock: 34,
    brand: 'Glamour Beauty',
    sku: 'GLM89P2B',
    tags: ['beauty', 'eyeshadow'],
  },
  {
    title: 'Mechanical Tactile Keyboard 75%',
    description: 'Hot-swappable aluminum 75% mechanical keyboard with PBT double-shot keycaps and USB-C.',
    category: 'electronics',
    price: 129.0,
    discountPercentage: 10.0,
    rating: 4.81,
    stock: 22,
    brand: 'KeyForge',
    sku: 'KF7501TC',
    tags: ['electronics', 'keyboard', 'workspace'],
  },
  {
    title: 'Studio Noise-Canceling Headphones',
    description: 'Over-ear wireless headphones featuring 40-hour battery life and spatial acoustic tuning.',
    category: 'electronics',
    price: 249.5,
    discountPercentage: 12.5,
    rating: 4.75,
    stock: 19,
    brand: 'SonicCraft',
    sku: 'SC902ANC',
    tags: ['audio', 'wireless', 'electronics'],
  },
  {
    title: 'Annibale Colombo Bedside Table',
    description: 'Solid walnut bedside table crafted with mortise joinery and brushed brass pulls.',
    category: 'furniture',
    price: 389.99,
    discountPercentage: 8.2,
    rating: 4.66,
    stock: 14,
    brand: 'Annibale Colombo',
    sku: 'AC389WNT',
    tags: ['furniture', 'bedroom', 'wood'],
  },
  {
    title: 'Nordic Ceramic Pour-Over Kettle',
    description: 'Precision gooseneck stainless kettle with matte ceramic coating and built-in thermometer.',
    category: 'kitchen',
    price: 64.0,
    discountPercentage: 6.0,
    rating: 4.88,
    stock: 57,
    brand: 'Kettlera',
    sku: 'KT440PRC',
    tags: ['kitchen', 'coffee', 'ceramic'],
  },
  {
    title: 'Minimalist Oak Desk Organizer',
    description: 'Modular white oak desk tray built for fountain pens, notebooks, and charging cables.',
    category: 'office',
    price: 42.5,
    discountPercentage: 4.5,
    rating: 4.54,
    stock: 73,
    brand: 'AtelierWood',
    sku: 'AW102OAK',
    tags: ['office', 'desk', 'wood'],
  },
  {
    title: 'Cold-Pressed Organic Olive Oil',
    description: 'Single-estate extra virgin olive oil bottled in dark UV-protective glass.',
    category: 'groceries',
    price: 24.99,
    discountPercentage: 5.0,
    rating: 4.79,
    stock: 92,
    brand: 'TerraVerde',
    sku: 'TV500EVO',
    tags: ['groceries', 'pantry', 'organic'],
  },
];

export const SEED_PRODUCTS: ProductDoc[] = Array.from({ length: 32 }, (_, idx) => {
  const base = PRODUCT_BASE[idx % PRODUCT_BASE.length];
  const cycle = Math.floor(idx / PRODUCT_BASE.length);
  return {
    id: idx + 1,
    title: cycle === 0 ? base.title : `${base.title} Series ${cycle + 1}`,
    description: base.description,
    category: base.category,
    price: Number((base.price + cycle * 5).toFixed(2)),
    discountPercentage: base.discountPercentage,
    rating: Number(Math.min(5, base.rating - cycle * 0.05).toFixed(2)),
    stock: Math.max(4, base.stock - cycle * 3),
    brand: base.brand,
    sku: `${base.sku}-${idx + 1}`,
    tags: [...base.tags],
  };
});

const USER_BASE: Omit<UserDoc, 'id'>[] = [
  {
    firstName: 'Emily',
    lastName: 'Johnson',
    age: 28,
    gender: 'female',
    email: 'emily.johnson@example.com',
    phone: '+1 555-019-2841',
    username: 'emilys',
    birthDate: '1998-05-30',
    role: 'admin',
    company: { department: 'Engineering', name: 'Dooley, Kozey and Cronin', title: 'Sales Manager' },
    address: { city: 'Phoenix', state: 'Arizona', country: 'United States' },
  },
  {
    firstName: 'Michael',
    lastName: 'Williams',
    age: 35,
    gender: 'male',
    email: 'michael.williams@example.com',
    phone: '+1 555-014-7732',
    username: 'michaelw',
    birthDate: '1991-08-14',
    role: 'moderator',
    company: { department: 'Support', name: 'Spinka Group', title: 'Support Lead' },
    address: { city: 'Houston', state: 'Texas', country: 'United States' },
  },
  {
    firstName: 'Ayesha',
    lastName: 'Siddiqui',
    age: 25,
    gender: 'female',
    email: 'ayesha.siddiqui@example.com',
    phone: '+92 300-555-0182',
    username: 'ayeshas',
    birthDate: '2001-02-19',
    role: 'developer',
    company: { department: 'Platform', name: 'Indus Cloud Labs', title: 'Backend Engineer' },
    address: { city: 'Karachi', state: 'Sindh', country: 'Pakistan' },
  },
  {
    firstName: 'Liam',
    lastName: 'OConnor',
    age: 31,
    gender: 'male',
    email: 'liam.oconnor@example.com',
    phone: '+353 1-555-0149',
    username: 'liamc',
    birthDate: '1995-11-04',
    role: 'user',
    company: { department: 'Design', name: 'Northstar Studio', title: 'Product Designer' },
    address: { city: 'Dublin', state: 'Leinster', country: 'Ireland' },
  },
  {
    firstName: 'Sophia',
    lastName: 'Martinez',
    age: 29,
    gender: 'female',
    email: 'sophia.martinez@example.com',
    phone: '+1 555-017-9043',
    username: 'sophiam',
    birthDate: '1997-03-22',
    role: 'user',
    company: { department: 'Marketing', name: 'Vanguard Media', title: 'Growth Analyst' },
    address: { city: 'Austin', state: 'Texas', country: 'United States' },
  },
  {
    firstName: 'Hassan',
    lastName: 'Raza',
    age: 27,
    gender: 'male',
    email: 'hassan.raza@example.com',
    phone: '+92 321-555-0194',
    username: 'hassanr',
    birthDate: '1999-09-08',
    role: 'developer',
    company: { department: 'Engineering', name: 'Crescent Systems', title: 'Full Stack Developer' },
    address: { city: 'Lahore', state: 'Punjab', country: 'Pakistan' },
  },
  {
    firstName: 'Hannah',
    lastName: 'Weber',
    age: 33,
    gender: 'female',
    email: 'hannah.weber@example.com',
    phone: '+49 30-555-0166',
    username: 'hannahw',
    birthDate: '1993-07-11',
    role: 'moderator',
    company: { department: 'Operations', name: 'Klangwerk GmbH', title: 'Operations Director' },
    address: { city: 'Berlin', state: 'Berlin', country: 'Germany' },
  },
  {
    firstName: 'Kenji',
    lastName: 'Takahashi',
    age: 30,
    gender: 'male',
    email: 'kenji.takahashi@example.com',
    phone: '+81 3-5555-0123',
    username: 'kenjit',
    birthDate: '1996-12-03',
    role: 'user',
    company: { department: 'Research', name: 'Kyoto Optics', title: 'Systems Architect' },
    address: { city: 'Tokyo', state: 'Tokyo', country: 'Japan' },
  },
];

export const SEED_USERS: UserDoc[] = Array.from({ length: 32 }, (_, idx) => {
  const base = USER_BASE[idx % USER_BASE.length];
  const cycle = Math.floor(idx / USER_BASE.length);
  const suffix = cycle === 0 ? '' : `${cycle + 1}`;
  return {
    id: idx + 1,
    firstName: base.firstName,
    lastName: cycle === 0 ? base.lastName : `${base.lastName} ${cycle + 1}`,
    age: base.age + cycle,
    gender: base.gender,
    email: base.email.replace('@', `${suffix}@`),
    phone: base.phone,
    username: `${base.username}${suffix}`,
    birthDate: base.birthDate,
    role: base.role,
    company: { ...base.company },
    address: { ...base.address },
  };
});

const RECIPE_BASE: Omit<RecipeDoc, 'id'>[] = [
  {
    name: 'Classic Margherita Pizza',
    ingredients: ['Pizza dough', 'Tomato sauce', 'Fresh mozzarella cheese', 'Fresh basil leaves', 'Olive oil', 'Salt and pepper'],
    instructions: [
      'Preheat the oven to 475°F (245°C).',
      'Roll out the pizza dough and spread tomato sauce evenly.',
      'Top with slices of fresh mozzarella and fresh basil leaves.',
      'Drizzle with olive oil and bake for 12–15 minutes until golden.',
    ],
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Easy',
    cuisine: 'Italian',
    caloriesPerServing: 300,
    tags: ['Pizza', 'Italian'],
    rating: 4.6,
    reviewCount: 98,
    mealType: ['Dinner'],
  },
  {
    name: 'Vegetarian Stir-Fry',
    ingredients: ['Firm tofu', 'Broccoli florets', 'Bell peppers', 'Carrots', 'Soy sauce', 'Sesame oil', 'Ginger and garlic'],
    instructions: [
      'Cube the tofu and sear in a hot wok until crisp.',
      'Add sliced vegetables and stir-fry over high heat for 4 minutes.',
      'Whisk soy sauce, sesame oil, ginger, and garlic, then toss to coat.',
    ],
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 3,
    difficulty: 'Medium',
    cuisine: 'Asian',
    caloriesPerServing: 250,
    tags: ['Vegetarian', 'Stir-fry', 'Asian'],
    rating: 4.7,
    reviewCount: 64,
    mealType: ['Lunch'],
  },
  {
    name: 'Chicken Karahi Lahori Style',
    ingredients: ['Chicken', 'Ripe tomatoes', 'Ginger julienne', 'Green chilies', 'Crushed coriander', 'Cumin', 'Ghee'],
    instructions: [
      'Brown chicken pieces in hot ghee with a pinch of salt.',
      'Add halved tomatoes and simmer covered until skins soften.',
      'Reduce gravy on high flame with crushed coriander, cumin, ginger, and green chilies.',
    ],
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: 'Medium',
    cuisine: 'Pakistani',
    caloriesPerServing: 410,
    tags: ['Karahi', 'Pakistani', 'Main Course'],
    rating: 4.9,
    reviewCount: 142,
    mealType: ['Dinner'],
  },
  {
    name: 'Chocolate Chip Skillet Cookies',
    ingredients: ['Unsalted butter', 'Brown sugar', 'Granulated sugar', 'All-purpose flour', 'Dark chocolate chips', 'Vanilla extract'],
    instructions: [
      'Cream softened butter with both sugars until light and fluffy.',
      'Fold in flour, baking soda, and dark chocolate chips.',
      'Bake at 350°F (175°C) for 11 minutes until edges are golden.',
    ],
    prepTimeMinutes: 15,
    cookTimeMinutes: 11,
    servings: 6,
    difficulty: 'Easy',
    cuisine: 'American',
    caloriesPerServing: 320,
    tags: ['Dessert', 'Cookies', 'Baking'],
    rating: 4.8,
    reviewCount: 115,
    mealType: ['Dessert', 'Snack'],
  },
  {
    name: 'Mango Lassi Smoothie',
    ingredients: ['Ripe mango pulp', 'Plain yogurt', 'Cold milk', 'Cardamom powder', 'Honey'],
    instructions: [
      'Combine mango pulp, yogurt, milk, and honey in a blender.',
      'Blend until silky smooth and finish with a pinch of cardamom.',
    ],
    prepTimeMinutes: 5,
    cookTimeMinutes: 0,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'South Asian',
    caloriesPerServing: 185,
    tags: ['Drink', 'Mango', 'Summer'],
    rating: 4.85,
    reviewCount: 83,
    mealType: ['Breakfast', 'Snack'],
  },
  {
    name: 'Garlic Herb Roasted Salmon',
    ingredients: ['Salmon fillets', 'Lemon juice', 'Garlic cloves', 'Fresh dill', 'Olive oil', 'Sea salt'],
    instructions: [
      'Brush salmon fillets with olive oil, minced garlic, and lemon juice.',
      'Roast at 400°F (205°C) for 14 minutes and garnish with chopped dill.',
    ],
    prepTimeMinutes: 10,
    cookTimeMinutes: 14,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Mediterranean',
    caloriesPerServing: 360,
    tags: ['Seafood', 'Healthy', 'Dinner'],
    rating: 4.75,
    reviewCount: 72,
    mealType: ['Dinner'],
  },
  {
    name: 'Beef Tacos Al Pastor',
    ingredients: ['Corn tortillas', 'Marinated beef strips', 'Pineapple chunks', 'White onion', 'Cilantro', 'Lime wedges'],
    instructions: [
      'Grill marinated beef and diced pineapple until lightly charred.',
      'Warm corn tortillas and assemble with onion, cilantro, and fresh lime.',
    ],
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Medium',
    cuisine: 'Mexican',
    caloriesPerServing: 340,
    tags: ['Tacos', 'Mexican', 'Street Food'],
    rating: 4.65,
    reviewCount: 91,
    mealType: ['Lunch', 'Dinner'],
  },
  {
    name: 'Quinoa Avocado Harvest Bowl',
    ingredients: ['Cooked quinoa', 'Ripe avocado', 'Roasted chickpeas', 'Cherry tomatoes', 'Baby spinach', 'Tahini dressing'],
    instructions: [
      'Layer warm quinoa and fresh spinach in serving bowls.',
      'Top with roasted chickpeas, sliced avocado, tomatoes, and tahini dressing.',
    ],
    prepTimeMinutes: 12,
    cookTimeMinutes: 15,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Mediterranean',
    caloriesPerServing: 390,
    tags: ['Vegan', 'Bowl', 'Healthy'],
    rating: 4.6,
    reviewCount: 54,
    mealType: ['Lunch'],
  },
];

export const SEED_RECIPES: RecipeDoc[] = Array.from({ length: 32 }, (_, idx) => {
  const base = RECIPE_BASE[idx % RECIPE_BASE.length];
  const cycle = Math.floor(idx / RECIPE_BASE.length);
  return {
    id: idx + 1,
    name: cycle === 0 ? base.name : `${base.name} Edition ${cycle + 1}`,
    ingredients: [...base.ingredients],
    instructions: [...base.instructions],
    prepTimeMinutes: base.prepTimeMinutes,
    cookTimeMinutes: base.cookTimeMinutes,
    servings: base.servings,
    difficulty: base.difficulty,
    cuisine: base.cuisine,
    caloriesPerServing: base.caloriesPerServing,
    tags: [...base.tags],
    rating: base.rating,
    reviewCount: base.reviewCount + cycle * 12,
    mealType: [...base.mealType],
  };
});
