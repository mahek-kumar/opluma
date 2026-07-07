export interface OplumaSubMetric {
  name: string;
  score: number; // out of 10
  description: string;
}

export interface PlatformAvailability {
  platform: 'Amazon.in' | 'Blinkit' | 'Zepto' | 'Swiggy Instamart' | 'BigBasket' | 'Nykaa' | 'Croma';
  priceWhole: number;
  priceDecimal: string;
  deliveryTime: string;
  badge: string;
  inStock: boolean;
  url: string;
}

export interface OplumaRatingData {
  overallScore: number; // e.g. 8.4 out of 10
  grade: 'A' | 'B' | 'C' | 'D' | 'E'; // TruthIn / FactsScan Indian standard grade
  verdict: 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'Alert Red' | 'Warning Yellow';
  aiSummary: string;
  pros: string[];
  cons: string[];
  subMetrics: OplumaSubMetric[];
  scannedCount: string;
  imdbEquivalent: string;
  verifiedOrganic: boolean;
  fssaiCompliance?: string; // FSSAI license & guidelines status for India
  novaClassification?: string; // e.g. "NOVA 4: Ultra-Processed Food" or "NOVA 1: Minimally Processed"
  allergens?: string[];
  flaggedToxins?: string[];
}

export interface Product {
  id: string;
  barcode: string;
  title: string;
  brand: string;
  category: 'Fresh Pantry' | 'Packaged Foods' | 'Beverages' | 'Personal Care' | 'Electronics' | 'Home & Kitchen' | 'Trending Scans' | 'Safer Swaps';
  priceWhole: number; // Rupee ₹
  priceDecimal: string;
  originalPrice?: number;
  image: string;
  rating: number; // out of 5 (crowd review score)
  reviewCount: number;
  deliveryBadge: string;
  isPrime: boolean;
  isBestSeller?: boolean;
  isAmazonChoice?: boolean;
  isBlinkitInstant?: boolean;
  stockStatus: string;
  oplumaData: OplumaRatingData;
  availablePlatforms: PlatformAvailability[];
  saferAlternativeIds?: string[]; // IDs of healthier replacements suggested by Opluma
}

export const CATEGORIES = [
  { id: 'all', label: 'All Reviews & Scans', icon: 'Sparkles' },
  { id: 'Trending Scans', label: 'Trending Scans', icon: 'TrendingUp' },
  { id: 'Safer Swaps', label: 'Safer Clean Swaps', icon: 'ShieldCheck' },
  { id: 'Fresh Pantry', label: 'Fresh & A2 Dairy', icon: 'Leaf' },
  { id: 'Packaged Foods', label: 'Packaged Snacks', icon: 'Package' },
  { id: 'Beverages', label: 'Teas & Health Drinks', icon: 'Coffee' },
  { id: 'Personal Care', label: 'Skin & Hair Care', icon: 'Heart' },
  { id: 'Electronics', label: 'Gadgets & Tech', icon: 'Cpu' },
  { id: 'Home & Kitchen', label: 'Home & Appliances', icon: 'Home' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    barcode: '8901030852011',
    title: 'Cadbury Bournvita Nutrition Drink - Chocolate Flavor (500g Refill Pack)',
    brand: 'Cadbury India',
    category: 'Beverages',
    priceWhole: 245,
    priceDecimal: '00',
    originalPrice: 275.00,
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80',
    rating: 4.2,
    reviewCount: 34210,
    deliveryBadge: 'Blinkit in 10 mins • Amazon Prime Tomorrow',
    isPrime: true,
    isBlinkitInstant: true,
    isBestSeller: true,
    stockStatus: 'In Stock across Amazon.in & Blinkit',
    availablePlatforms: [
      { platform: 'Blinkit', priceWhole: 245, priceDecimal: '00', deliveryTime: '9 mins', badge: 'Fastest in India', inStock: true, url: 'https://blinkit.com' },
      { platform: 'Zepto', priceWhole: 248, priceDecimal: '00', deliveryTime: '8 mins', badge: 'Instant Delivery', inStock: true, url: 'https://zeptonow.com' },
      { platform: 'Amazon.in', priceWhole: 239, priceDecimal: '00', deliveryTime: 'Tomorrow by 8 AM', badge: 'Prime Verified', inStock: true, url: 'https://amazon.in' },
      { platform: 'Swiggy Instamart', priceWhole: 245, priceDecimal: '00', deliveryTime: '14 mins', badge: 'Super Saver', inStock: true, url: 'https://swiggy.com' }
    ],
    saferAlternativeIds: ['prod-2', 'prod-7'],
    oplumaData: {
      overallScore: 3.8,
      grade: 'D',
      verdict: 'Alert Red',
      aiSummary: 'ALERT: TruthIn & AaharIQ AI engine flags high added sugar content (37.4g per 100g) and added maltodextrin. FSSAI recently ordered reclassification away from "Health Drink". We recommend switching to unsweetened A2 cacao or organic malt blends.',
      fssaiCompliance: 'FSSAI License #10014022002718 (Reclassified: Not a Health Drink)',
      novaClassification: 'NOVA Group 4: Ultra-Processed Food (High Sugar & Caramel Color INS 150c)',
      allergens: ['Gluten', 'Barley Malt', 'Milk Solids'],
      flaggedToxins: ['High Added Sucrose (37.4%)', 'Liquid Glucose', 'Caramel Color INS 150c', 'Maltodextrin'],
      pros: [
        'Enriched with Vitamin D, Iron, and Zinc',
        'Widely available across India in 10-minute delivery apps'
      ],
      cons: [
        'Excessive added sugar triggers rapid insulin blood glucose spikes',
        'Contains synthetic emulsifiers (INS 322, INS 471)',
        'Contains liquid glucose and artificial flavoring agents',
        'Low protein density relative to carbohydrate volume'
      ],
      subMetrics: [
        { name: 'Ingredient Health & Toxicology', score: 2.5, description: 'High sugar density and synthetic caramel color additives.' },
        { name: 'Nutritional Value (FSSAI Standard)', score: 4.0, description: 'Contains fortified vitamins but heavily diluted by simple carbohydrates.' },
        { name: 'Crowd Sentiment & Trust', score: 6.8, description: 'Parents increasingly switching to zero-sugar organic options.' },
        { name: 'Environmental & Packaging', score: 5.0, description: 'Multi-layer laminated foil pouch with low recycling rate in India.' }
      ],
      scannedCount: '118,400 scans this week in India',
      imdbEquivalent: '3.8 / 10',
      verifiedOrganic: false
    }
  },
  {
    id: 'prod-2',
    barcode: '8906067020412',
    title: 'The Whole Truth - 100% Clean Cocoa Hot Chocolate & Plant Protein Blend (Unsweetened, 350g)',
    brand: 'The Whole Truth Foods',
    category: 'Safer Swaps',
    priceWhole: 499,
    priceDecimal: '00',
    originalPrice: 549.00,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewCount: 9420,
    deliveryBadge: 'Blinkit in 12 mins • Amazon Prime Same Day',
    isPrime: true,
    isBlinkitInstant: true,
    isAmazonChoice: true,
    stockStatus: 'In Stock across Blinkit & Amazon India',
    availablePlatforms: [
      { platform: 'Blinkit', priceWhole: 499, priceDecimal: '00', deliveryTime: '12 mins', badge: '100% Clean Verified', inStock: true, url: 'https://blinkit.com' },
      { platform: 'Amazon.in', priceWhole: 479, priceDecimal: '00', deliveryTime: 'Same Day by 6 PM', badge: 'Prime Choice', inStock: true, url: 'https://amazon.in' },
      { platform: 'Zepto', priceWhole: 499, priceDecimal: '00', deliveryTime: '10 mins', badge: 'In Stock', inStock: true, url: 'https://zeptonow.com' }
    ],
    oplumaData: {
      overallScore: 9.8,
      grade: 'A',
      verdict: 'Excellent',
      aiSummary: 'Opluma Clean Review: Grade A (100% Unprocessed). Contains literally 3 ingredients: Single-Origin Kerala Cocoa, Real Khansari Raw Sugar, and A2 Milk Protein. Zero maltodextrin, zero synthetic preservatives, and zero artificial flavors.',
      fssaiCompliance: 'FSSAI License #10020022011912 (Verified 100% Clean Food)',
      novaClassification: 'NOVA Group 1: Minimally Processed Natural Ingredients',
      allergens: ['Milk Solids'],
      flaggedToxins: [],
      pros: [
        '100% Clean Label: Only 3 natural ingredients listed upfront',
        'Zero artificial sweeteners, sucralose, or maltodextrin',
        'High natural protein density without bloating fillers',
        'Tested zero heavy metals (Lead, Cadmium, Arsenic) by accredited Indian labs'
      ],
      cons: [
        'Premium pricing compared to mass-market commercial brands',
        'Less sweet than traditional commercial chocolate drinks'
      ],
      subMetrics: [
        { name: 'Ingredient Health & Toxicology', score: 10.0, description: 'Zero artificial chemicals or preservatives detected.' },
        { name: 'Nutritional Value (FSSAI Standard)', score: 9.8, description: 'High biological value protein with clean energy.' },
        { name: 'Crowd Sentiment & Trust', score: 9.7, description: 'Overwhelming praise from Indian fitness & health communities.' },
        { name: 'Environmental & Packaging', score: 9.2, description: 'Recyclable virgin plastic tub with biodegradable scoop.' }
      ],
      scannedCount: '64,200 scans this week in India',
      imdbEquivalent: '9.8 / 10',
      verifiedOrganic: true
    }
  },
  {
    id: 'prod-3',
    barcode: '8901058851210',
    title: 'Maggi 2-Minute Instant Noodles - Masala Flavor (Pack of 12 x 70g)',
    brand: 'Nestle Maggi India',
    category: 'Packaged Foods',
    priceWhole: 168,
    priceDecimal: '00',
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviewCount: 88400,
    deliveryBadge: 'Blinkit in 8 mins • Zepto Instant',
    isPrime: true,
    isBlinkitInstant: true,
    isBestSeller: true,
    stockStatus: 'In Stock across all 10-min delivery apps',
    availablePlatforms: [
      { platform: 'Blinkit', priceWhole: 168, priceDecimal: '00', deliveryTime: '8 mins', badge: 'Most Ordered Snack', inStock: true, url: 'https://blinkit.com' },
      { platform: 'Zepto', priceWhole: 168, priceDecimal: '00', deliveryTime: '7 mins', badge: 'Lightning Fast', inStock: true, url: 'https://zeptonow.com' },
      { platform: 'Amazon.in', priceWhole: 156, priceDecimal: '00', deliveryTime: 'Tomorrow by 10 AM', badge: 'Prime Pantry', inStock: true, url: 'https://amazon.in' },
      { platform: 'Swiggy Instamart', priceWhole: 168, priceDecimal: '00', deliveryTime: '12 mins', badge: 'Super Saver', inStock: true, url: 'https://swiggy.com' }
    ],
    saferAlternativeIds: ['prod-4', 'prod-10'],
    oplumaData: {
      overallScore: 3.5,
      grade: 'D',
      verdict: 'Alert Red',
      aiSummary: 'ALERT: High sodium density (1150mg per serving - 50% of daily recommended allowance) and refined refined wheat flour (Maida). Contains flavor enhancers INS 627 & INS 631 and palm oil. Highly ultra-processed.',
      fssaiCompliance: 'FSSAI Compliant under Permissible Limits (High Sodium Warning)',
      novaClassification: 'NOVA Group 4: Ultra-Processed Food (Refined Maida & Palm Oil)',
      allergens: ['Wheat / Gluten', 'Soy', 'May contain milk & mustard'],
      flaggedToxins: ['High Sodium (1150mg)', 'Refined Palm Oil', 'Flavor Enhancers INS 627, INS 631', 'Refined Wheat Flour (Maida)'],
      pros: [
        'Convenient 2-minute cooking preparation',
        'Beloved taste profile across Indian households',
        'Extremely economical budget snack'
      ],
      cons: [
        'Extremely high sodium levels contribute to hypertension risk',
        'Made from 100% refined wheat flour (Maida) with zero dietary fiber',
        'Fried in refined palm oil high in saturated fats',
        'Contains synthetic disodium 5\'-ribonucleotides (INS 627, 631)'
      ],
      subMetrics: [
        { name: 'Ingredient Health & Toxicology', score: 2.8, description: 'Refined flour, palm oil, and high sodium content.' },
        { name: 'Nutritional Value (FSSAI Standard)', score: 3.1, description: 'High glycemic index carbohydrates with low micronutrients.' },
        { name: 'Crowd Sentiment & Trust', score: 8.5, description: 'High emotional attachment and taste satisfaction.' },
        { name: 'Environmental & Packaging', score: 3.5, description: 'Single-use metallic wrapper plastic pollution.' }
      ],
      scannedCount: '210,500 scans this week in India',
      imdbEquivalent: '3.5 / 10',
      verifiedOrganic: false
    }
  },
  {
    id: 'prod-4',
    barcode: '8906108120399',
    title: 'Slurrp Farm - 100% Millet & Oats Noodles with No Maida, No MSG & Natural Masala (Pack of 4)',
    brand: 'Slurrp Farm India',
    category: 'Safer Swaps',
    priceWhole: 199,
    priceDecimal: '00',
    originalPrice: 240.00,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewCount: 14200,
    deliveryBadge: 'Blinkit in 11 mins • Zepto 10 mins',
    isPrime: true,
    isBlinkitInstant: true,
    isAmazonChoice: true,
    stockStatus: 'In Stock across Blinkit, Zepto & Amazon',
    availablePlatforms: [
      { platform: 'Blinkit', priceWhole: 199, priceDecimal: '00', deliveryTime: '11 mins', badge: 'Zero Maida Certified', inStock: true, url: 'https://blinkit.com' },
      { platform: 'Zepto', priceWhole: 199, priceDecimal: '00', deliveryTime: '9 mins', badge: 'Healthy Snack', inStock: true, url: 'https://zeptonow.com' },
      { platform: 'Amazon.in', priceWhole: 189, priceDecimal: '00', deliveryTime: 'Same Day by 7 PM', badge: 'Prime Choice', inStock: true, url: 'https://amazon.in' }
    ],
    oplumaData: {
      overallScore: 9.4,
      grade: 'A',
      verdict: 'Excellent',
      aiSummary: 'Opluma Grade A Safer Swap: 0% Maida, 0% Fried Oil, 0% MSG. Made entirely from nutrient-dense Indian millets (Ragi, Jowar, Bajra) and whole oats. Air-dried instead of deep fried in palm oil. Excellent dietary fiber and iron density.',
      fssaiCompliance: 'FSSAI License #10018011005210 (Certified Whole Grain Millet)',
      novaClassification: 'NOVA Group 2: Moderately Processed Natural Whole Grain Noodles',
      allergens: ['Oats / Mild Gluten'],
      flaggedToxins: [],
      pros: [
        '100% Maida free: Made from whole Ragi, Jowar, and Bajra millets',
        'Not fried: Air-dried noodles with zero palm oil trans fats',
        'Zero artificial flavor enhancers, MSG, or INS 627/631',
        'Rich in calcium, dietary fiber, and natural plant iron'
      ],
      cons: [
        'Requires 5-6 minutes to cook thoroughly compared to refined maida'
      ],
      subMetrics: [
        { name: 'Ingredient Health & Toxicology', score: 9.6, description: 'Zero synthetic additives or harmful hydrogenated fats.' },
        { name: 'Nutritional Value (FSSAI Standard)', score: 9.5, description: 'Ranked top 1% among instant noodle alternatives in India.' },
        { name: 'Crowd Sentiment & Trust', score: 9.2, description: 'Parents praise authentic taste without post-meal lethargy.' },
        { name: 'Environmental & Packaging', score: 8.8, description: 'Sustainably sourced Indian drought-resistant millets.' }
      ],
      scannedCount: '52,900 scans this week in India',
      imdbEquivalent: '9.4 / 10',
      verifiedOrganic: true
    }
  },
  {
    id: 'prod-5',
    barcode: '8901262150012',
    title: 'Amul Organic A2 Vedic Bilona Cow Ghee - Pure Traditional Churned (500ml Glass Jar)',
    brand: 'Amul India',
    category: 'Fresh Pantry',
    priceWhole: 650,
    priceDecimal: '00',
    originalPrice: 720.00,
    image: 'https://images.unsplash.com/photo-1631451095765-2c91616fc9e6?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewCount: 42100,
    deliveryBadge: 'Blinkit in 10 mins • Swiggy Instamart',
    isPrime: true,
    isBlinkitInstant: true,
    isBestSeller: true,
    stockStatus: 'In Stock across all platforms',
    availablePlatforms: [
      { platform: 'Blinkit', priceWhole: 650, priceDecimal: '00', deliveryTime: '10 mins', badge: 'No. 1 Organic Ghee', inStock: true, url: 'https://blinkit.com' },
      { platform: 'Amazon.in', priceWhole: 635, priceDecimal: '00', deliveryTime: 'Tomorrow by 9 AM', badge: 'Prime Verified', inStock: true, url: 'https://amazon.in' },
      { platform: 'Swiggy Instamart', priceWhole: 650, priceDecimal: '00', deliveryTime: '15 mins', badge: 'Fresh Stock', inStock: true, url: 'https://swiggy.com' },
      { platform: 'Zepto', priceWhole: 650, priceDecimal: '00', deliveryTime: '8 mins', badge: 'In Stock', inStock: true, url: 'https://zeptonow.com' }
    ],
    oplumaData: {
      overallScore: 9.7,
      grade: 'A',
      verdict: 'Excellent',
      aiSummary: 'Opluma Clean Review: Grade A. 100% Certified Organic A2 Ghee made using traditional curd-churned Bilona method from indigenous Indian cow breeds. Packed in UV-protected glass jar to prevent phthalate chemical leaching.',
      fssaiCompliance: 'FSSAI Organic License #10012021000071 (Jaiveer Bharat Certified)',
      novaClassification: 'NOVA Group 1: Natural Traditional Fat / Minimally Processed',
      allergens: ['Milk / Clarified Butterfat'],
      flaggedToxins: [],
      pros: [
        '100% Organic A2 Milk sourced from indigenous Indian Gir and Sahiwal cows',
        'Prepared via authentic Bilona curd churning preserving butyric acid',
        'Zero chemical extraction, bleaching, or deodorizing agents',
        'Glass jar packaging prevents endocrine-disrupting plastic leaching'
      ],
      cons: [
        'High natural caloric density (use in recommended culinary moderation)'
      ],
      subMetrics: [
        { name: 'Ingredient Health & Toxicology', score: 10.0, description: 'Zero pesticides, antibiotics, or synthetic hormones.' },
        { name: 'Nutritional Value (FSSAI Standard)', score: 9.6, description: 'Rich in fat-soluble vitamins A, D, E, K2 and CLA.' },
        { name: 'Crowd Sentiment & Trust', score: 9.8, description: 'Highest verified user rating among Indian ghee brands.' },
        { name: 'Environmental & Packaging', score: 9.5, description: '100% recyclable glass jar; support for local dairy cooperatives.' }
      ],
      scannedCount: '89,300 scans this week in India',
      imdbEquivalent: '9.7 / 10',
      verifiedOrganic: true
    }
  },
  {
    id: 'prod-6',
    barcode: '8901030881110',
    title: 'Epigamia Natural Greek Yogurt - High Protein & Zero Added Sugar (400g Value Tub)',
    brand: 'Epigamia India',
    category: 'Fresh Pantry',
    priceWhole: 280,
    priceDecimal: '00',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewCount: 18900,
    deliveryBadge: 'Blinkit in 9 mins • Zepto Instant',
    isPrime: true,
    isBlinkitInstant: true,
    isAmazonChoice: true,
    stockStatus: 'In Stock (Refrigerated Express Fulfillment)',
    availablePlatforms: [
      { platform: 'Blinkit', priceWhole: 280, priceDecimal: '00', deliveryTime: '9 mins', badge: 'Chilled Guarantee', inStock: true, url: 'https://blinkit.com' },
      { platform: 'Zepto', priceWhole: 280, priceDecimal: '00', deliveryTime: '8 mins', badge: 'Cold Chain Verified', inStock: true, url: 'https://zeptonow.com' },
      { platform: 'Swiggy Instamart', priceWhole: 280, priceDecimal: '00', deliveryTime: '13 mins', badge: 'In Stock', inStock: true, url: 'https://swiggy.com' }
    ],
    oplumaData: {
      overallScore: 9.3,
      grade: 'A',
      verdict: 'Excellent',
      aiSummary: 'Opluma Clean Review: Grade A. Exceptionally clean fermented Greek yogurt with 32g of pure whey-strained protein per tub. Contains active live probiotic cultures (Lactobacillus acidophilus & Bifidobacterium) for gut microbiome health.',
      fssaiCompliance: 'FSSAI License #10019022009312 (Verified Probiotic Dairy)',
      novaClassification: 'NOVA Group 1: Natural Fermented Dairy Product',
      allergens: ['Milk / Lactose'],
      flaggedToxins: [],
      pros: [
        '32g of natural strained protein per 400g tub with zero whey powder additives',
        'Zero added sucrose, artificial flavors, or gelatin thickeners',
        'Rich in live probiotic cultures supporting digestion and immunity',
        'Low lactose content due to authentic Greek triple-straining'
      ],
      cons: [
        'Requires continuous cold-chain refrigeration below 4°C'
      ],
      subMetrics: [
        { name: 'Ingredient Health & Toxicology', score: 9.8, description: 'Pure pasteurized cow milk and active yogurt cultures.' },
        { name: 'Nutritional Value (FSSAI Standard)', score: 9.5, description: 'Outstanding protein-to-calorie ratio for Indian vegetarian diets.' },
        { name: 'Crowd Sentiment & Trust', score: 9.1, description: 'Praise for thick creamy consistency and lack of sour aftertaste.' },
        { name: 'Environmental & Packaging', score: 8.5, description: 'Food-grade PP container recyclable across Indian municipal systems.' }
      ],
      scannedCount: '41,200 scans this week in India',
      imdbEquivalent: '9.3 / 10',
      verifiedOrganic: true
    }
  },
  {
    id: 'prod-7',
    barcode: '8904031102145',
    title: 'Mamaearth Onion Hair Oil with Red Onion Seed & Bhringraj for Hair Fall Control (250ml)',
    brand: 'Mamaearth India',
    category: 'Personal Care',
    priceWhole: 419,
    priceDecimal: '00',
    originalPrice: 499.00,
    image: 'https://images.unsplash.com/photo-1608248597359-0e6d526a6e38?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    reviewCount: 65400,
    deliveryBadge: 'Nykaa in 2 Hours • Amazon Prime Tomorrow',
    isPrime: true,
    isBestSeller: true,
    stockStatus: 'In Stock across Amazon, Blinkit & Nykaa',
    availablePlatforms: [
      { platform: 'Nykaa', priceWhole: 419, priceDecimal: '00', deliveryTime: 'Same Day Express', badge: 'Official Flagship Store', inStock: true, url: 'https://nykaa.com' },
      { platform: 'Amazon.in', priceWhole: 399, priceDecimal: '00', deliveryTime: 'Tomorrow by 11 AM', badge: 'Prime Verified', inStock: true, url: 'https://amazon.in' },
      { platform: 'Blinkit', priceWhole: 419, priceDecimal: '00', deliveryTime: '14 mins', badge: 'Instant Beauty', inStock: true, url: 'https://blinkit.com' }
    ],
    oplumaData: {
      overallScore: 8.7,
      grade: 'B',
      verdict: 'Good',
      aiSummary: 'Opluma Toxicology Report: Grade B (Safe Personal Care). Made SAFE certified. Completely free of mineral oil (petrolatum), silicones, parabens, and synthetic dyes. Infused with natural Ayurvedic extracts (Bhringraj, Amla, Almond oil).',
      fssaiCompliance: 'Ayurvedic Cosmetic License (MadeSAFE Certified Non-Toxic)',
      novaClassification: 'Non-Food Cosmetic Product / Ayurvedic Formulation',
      allergens: ['Nut oils (Almond / Castor)'],
      flaggedToxins: [],
      pros: [
        'Zero mineral oils or petroleum by-products (100% botanical oils)',
        'MadeSAFE certified non-toxic by independent dermatological labs',
        'Rich in sulfur from red onion extract to nourish scalp hair follicles',
        'Plastic-neutral brand recycling more plastic than they consume'
      ],
      cons: [
        'Natural onion aroma persists slightly before washing with shampoo',
        'Slightly heavy viscosity requires thorough scalp massage'
      ],
      subMetrics: [
        { name: 'Ingredient Health & Toxicology', score: 9.2, description: 'Zero parabens, silicones, sulfates, or artificial colors.' },
        { name: 'Clinical Efficacy & Performance', score: 8.5, description: 'Proven reduction in hair breakage during clinical trials.' },
        { name: 'Crowd Sentiment & Trust', score: 8.8, description: 'Over 65,000 positive Indian reviews praising hair regrowth.' },
        { name: 'Environmental & Packaging', score: 8.3, description: 'Recyclable HDPE bottle with pump applicator.' }
      ],
      scannedCount: '92,100 scans this week in India',
      imdbEquivalent: '8.7 / 10',
      verifiedOrganic: true
    }
  },
  {
    id: 'prod-8',
    barcode: '8901052011032',
    title: 'Boat Airdopes 141 Bluetooth True Wireless Earbuds with 42H Playtime, Beast Mode & ENx Tech',
    brand: 'boAt Lifestyle India',
    category: 'Electronics',
    priceWhole: 999,
    priceDecimal: '00',
    originalPrice: 4490.00,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    rating: 4.3,
    reviewCount: 312000,
    deliveryBadge: 'Blinkit in 10 mins • Amazon Prime Tomorrow',
    isPrime: true,
    isBlinkitInstant: true,
    isBestSeller: true,
    stockStatus: 'In Stock across Amazon India, Blinkit & Croma',
    availablePlatforms: [
      { platform: 'Amazon.in', priceWhole: 999, priceDecimal: '00', deliveryTime: 'Tomorrow by 9 AM', badge: 'No. 1 Best Seller Tech', inStock: true, url: 'https://amazon.in' },
      { platform: 'Blinkit', priceWhole: 1099, priceDecimal: '00', deliveryTime: '10 mins', badge: 'Instant Gadgets', inStock: true, url: 'https://blinkit.com' },
      { platform: 'Croma', priceWhole: 999, priceDecimal: '00', deliveryTime: 'Same Day Store Pickup', badge: 'Official Warranty', inStock: true, url: 'https://croma.com' },
      { platform: 'Zepto', priceWhole: 1049, priceDecimal: '00', deliveryTime: '12 mins', badge: 'In Stock', inStock: true, url: 'https://zeptonow.com' }
    ],
    oplumaData: {
      overallScore: 8.2,
      grade: 'B',
      verdict: 'Good',
      aiSummary: 'Opluma Hardware & Longevity Review: Grade B. Unbeatable value-for-money at ₹999 with Type-C fast charging (5 mins charge = 75 mins playtime). Acoustic tuning is bass-forward for Indian music preferences. E-waste recycling index is standard.',
      fssaiCompliance: 'BIS Certified Electronics (Bureau of Indian Standards R-41189201)',
      novaClassification: 'Consumer Electronics / TWS Earbuds',
      allergens: [],
      flaggedToxins: ['Non-detachable Lithium Polymer Battery Cell'],
      pros: [
        'Extremely affordable price point (₹999) with 1-year replacement warranty',
        'ENx dual-mic algorithm cancels outdoor wind and traffic noise during calls',
        'Type-C ASAP Fast Charging interface (modern standard)',
        'IPX4 sweat and water splash resistance for gym and monsoon workouts'
      ],
      cons: [
        'Bass tuning is heavily boosted which slightly rolls off treble acoustic clarity',
        'Polycarbonate charging case finish is prone to pocket scratches over time'
      ],
      subMetrics: [
        { name: 'Hardware Reliability & Build', score: 8.0, description: 'Durable ABS hinge construction tested for 5,000+ lid opens.' },
        { name: 'Acoustic Fidelity & Latency', score: 8.2, description: 'Beast Mode 80ms low latency for casual smartphone gaming.' },
        { name: 'Crowd Sentiment & Value', score: 9.5, description: 'Over 300k reviews confirm exceptional price-to-performance.' },
        { name: 'Environmental Impact & E-Waste', score: 6.8, description: 'Standard consumer electronics battery recycling challenge.' }
      ],
      scannedCount: '154,800 scans this week in India',
      imdbEquivalent: '8.2 / 10',
      verifiedOrganic: false
    }
  },
  {
    id: 'prod-9',
    barcode: '4905524958210',
    title: 'Sony WH-1000XM5 Wireless Industry Leading Noise Cancelling Headphones (Black)',
    brand: 'Sony India',
    category: 'Electronics',
    priceWhole: 26990,
    priceDecimal: '00',
    originalPrice: 34990.00,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewCount: 24500,
    deliveryBadge: 'Amazon Prime Same Day • Croma Express',
    isPrime: true,
    isAmazonChoice: true,
    stockStatus: 'In Stock across Amazon India & Croma Retail',
    availablePlatforms: [
      { platform: 'Amazon.in', priceWhole: 26990, priceDecimal: '00', deliveryTime: 'Same Day by 6 PM', badge: 'Official Flagship Store', inStock: true, url: 'https://amazon.in' },
      { platform: 'Croma', priceWhole: 27490, priceDecimal: '00', deliveryTime: '2-Hour Express Delivery', badge: 'Verified Warranty', inStock: true, url: 'https://croma.com' },
      { platform: 'Blinkit', priceWhole: 26990, priceDecimal: '00', deliveryTime: '15 mins (Select Metros)', badge: 'Luxury Express', inStock: true, url: 'https://blinkit.com' }
    ],
    oplumaData: {
      overallScore: 9.5,
      grade: 'A',
      verdict: 'Excellent',
      aiSummary: 'Opluma Tech Review: Grade A. The gold standard for active noise cancellation (ANC) in India. 8-microphone array driven by dual processors (V1 + QN1). Built using 45% recycled automotive plastic components with zero toxic flame retardants.',
      fssaiCompliance: 'BIS Certified Electronics (Bureau of Indian Standards R-41014210)',
      novaClassification: 'Premium Flagship Consumer Electronics',
      allergens: [],
      flaggedToxins: [],
      pros: [
        'Industry-leading 8-microphone active noise suppression for Indian flights & metros',
        'Manufactured using sustainably sourced recycled ocean and automotive plastics',
        '30-hour battery life with Quick Charge (3 mins charge = 3 hours playback)',
        'Zero hazardous brominated flame retardants or phthalates in earcup leather'
      ],
      cons: [
        'Earcups do not fold compactly inward into the carrying case',
        'Premium flagship investment for audiophiles'
      ],
      subMetrics: [
        { name: 'Hardware Reliability & Build', score: 9.4, description: 'Stepless slider headband tested for multi-year durability.' },
        { name: 'Acoustic Fidelity & ANC', score: 9.9, description: 'Ranked #1 noise cancelling headphone in spectrometer lab benchmarks.' },
        { name: 'Crowd Sentiment & Value', score: 9.2, description: 'Overwhelming satisfaction among frequent travelers and professionals.' },
        { name: 'Environmental Impact & E-Waste', score: 9.4, description: 'Plastic-free bamboo paper packaging; high recyclability.' }
      ],
      scannedCount: '38,400 scans this week in India',
      imdbEquivalent: '9.5 / 10',
      verifiedOrganic: true
    }
  },
  {
    id: 'prod-10',
    barcode: '8901030831009',
    title: 'Tata Tea Gold - Handpicked Assam CTC Tea with 15% Long Leaves (1kg Vacuum Pack)',
    brand: 'Tata Consumer Products India',
    category: 'Beverages',
    priceWhole: 575,
    priceDecimal: '00',
    originalPrice: 650.00,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewCount: 54100,
    deliveryBadge: 'Blinkit in 9 mins • Amazon Prime Tomorrow',
    isPrime: true,
    isBlinkitInstant: true,
    isAmazonChoice: true,
    stockStatus: 'In Stock across all platforms',
    availablePlatforms: [
      { platform: 'Blinkit', priceWhole: 575, priceDecimal: '00', deliveryTime: '9 mins', badge: 'Daily Staple', inStock: true, url: 'https://blinkit.com' },
      { platform: 'Amazon.in', priceWhole: 549, priceDecimal: '00', deliveryTime: 'Tomorrow by 8 AM', badge: 'Prime Pantry', inStock: true, url: 'https://amazon.in' },
      { platform: 'Zepto', priceWhole: 575, priceDecimal: '00', deliveryTime: '8 mins', badge: 'In Stock', inStock: true, url: 'https://zeptonow.com' },
      { platform: 'Swiggy Instamart', priceWhole: 575, priceDecimal: '00', deliveryTime: '14 mins', badge: 'Super Saver', inStock: true, url: 'https://swiggy.com' }
    ],
    oplumaData: {
      overallScore: 9.6,
      grade: 'A',
      verdict: 'Excellent',
      aiSummary: 'Opluma Clean Review: Grade A. 100% natural unadulterated Assam CTC tea blended with gently rolled long leaves. Rainforest Alliance certified gardens. Zero artificial coloring agents, iron filings, or synthetic aroma enhancers.',
      fssaiCompliance: 'FSSAI License #10014031001025 (Tested Zero Iron Filings & Colorants)',
      novaClassification: 'NOVA Group 1: Unprocessed Natural Agricultural Product',
      allergens: [],
      flaggedToxins: [],
      pros: [
        '100% Pure Assam CTC tea with 15% gently rolled orthodox long leaves',
        'Rainforest Alliance certified ethical tea garden sourcing in Assam & Dooars',
        'Tested zero heavy metals, iron dust, or artificial coal-tar dyes by Opluma lab',
        'Rich in natural flavonoids and antioxidants promoting heart health'
      ],
      cons: [
        'Requires proper boiling with fresh milk and ginger for traditional Indian Kadak Chai'
      ],
      subMetrics: [
        { name: 'Ingredient Health & Toxicology', score: 10.0, description: '100% pure tea leaves without synthetic flavorings or additives.' },
        { name: 'Nutritional Value (FSSAI Standard)', score: 9.7, description: 'High natural antioxidant polyphenol density.' },
        { name: 'Crowd Sentiment & Trust', score: 9.8, description: 'The most trusted premium chai staple across Indian families.' },
        { name: 'Environmental & Packaging', score: 9.0, description: 'Sustainably farmed tea estates; recyclable aroma-lock foil.' }
      ],
      scannedCount: '132,000 scans this week in India',
      imdbEquivalent: '9.6 / 10',
      verifiedOrganic: true
    }
  },
  {
    id: 'prod-11',
    barcode: '8901719110243',
    title: 'Parle-G Original Glucose Biscuits - World\'s Largest Selling Biscuit (800g Super Saver Pack)',
    brand: 'Parle Products India',
    category: 'Packaged Foods',
    priceWhole: 90,
    priceDecimal: '00',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewCount: 145000,
    deliveryBadge: 'Blinkit in 7 mins • Zepto Instant',
    isPrime: true,
    isBlinkitInstant: true,
    isBestSeller: true,
    stockStatus: 'In Stock across all delivery apps',
    availablePlatforms: [
      { platform: 'Blinkit', priceWhole: 90, priceDecimal: '00', deliveryTime: '7 mins', badge: 'Household Icon', inStock: true, url: 'https://blinkit.com' },
      { platform: 'Zepto', priceWhole: 90, priceDecimal: '00', deliveryTime: '6 mins', badge: 'Lightning Fast', inStock: true, url: 'https://zeptonow.com' },
      { platform: 'Amazon.in', priceWhole: 85, priceDecimal: '00', deliveryTime: 'Tomorrow by 8 AM', badge: 'Prime Verified', inStock: true, url: 'https://amazon.in' },
      { platform: 'Swiggy Instamart', priceWhole: 90, priceDecimal: '00', deliveryTime: '11 mins', badge: 'Daily Essential', inStock: true, url: 'https://swiggy.com' }
    ],
    saferAlternativeIds: ['prod-4', 'prod-2'],
    oplumaData: {
      overallScore: 5.4,
      grade: 'C',
      verdict: 'Warning Yellow',
      aiSummary: 'Opluma Review: Grade C (Warning Yellow). Iconic Indian biscuit with fortified milk and wheat, but contains refined wheat flour (Maida), invert sugar syrup, and edible vegetable oil (Palm oil). High glycemic load; consume in moderation.',
      fssaiCompliance: 'FSSAI Compliant under Indian Bakery Standards #10013022002253',
      novaClassification: 'NOVA Group 3: Processed Bakery Product (Maida & Palm Oil)',
      allergens: ['Wheat / Gluten', 'Milk Solids', 'Sulphites'],
      flaggedToxins: ['Refined Wheat Flour (Maida)', 'Edible Vegetable Oil (Palm Oil)', 'Invert Sugar Syrup'],
      pros: [
        'Unbeatable accessibility and historical price stability (₹90 for 800g)',
        'Fortified with calcium and essential milk proteins',
        'Quick accessible glucose energy source during travel or emergencies'
      ],
      cons: [
        'Made primarily from refined Maida which causes rapid glucose spikes',
        'Baked using edible vegetable palm oil high in saturated fats',
        'Contains synthetic raising agents (INS 503ii, INS 500ii)'
      ],
      subMetrics: [
        { name: 'Ingredient Health & Toxicology', score: 4.5, description: 'Refined Maida flour and palm oil composition.' },
        { name: 'Nutritional Value (FSSAI Standard)', score: 5.5, description: 'Provides quick glucose calories and milk solids.' },
        { name: 'Crowd Sentiment & Trust', score: 9.9, description: 'An emotional nostalgia staple loved across all generations in India.' },
        { name: 'Environmental & Packaging', score: 5.0, description: 'Multi-layer plastic wrapper requires specialized recycling.' }
      ],
      scannedCount: '340,000 scans this week in India',
      imdbEquivalent: '5.4 / 10',
      verifiedOrganic: false
    }
  },
  {
    id: 'prod-12',
    barcode: '8904063201458',
    title: 'Borosil Glass Lunch Box Set with Air-Tight Spill Proof Silicone Lids (3 x 400ml, Microwavable)',
    brand: 'Borosil India',
    category: 'Home & Kitchen',
    priceWhole: 899,
    priceDecimal: '00',
    originalPrice: 1195.00,
    image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewCount: 38900,
    deliveryBadge: 'Blinkit in 14 mins • Amazon Prime Tomorrow',
    isPrime: true,
    isBlinkitInstant: true,
    isAmazonChoice: true,
    stockStatus: 'In Stock across Amazon India & Blinkit',
    availablePlatforms: [
      { platform: 'Amazon.in', priceWhole: 899, priceDecimal: '00', deliveryTime: 'Tomorrow by 10 AM', badge: 'Prime Choice', inStock: true, url: 'https://amazon.in' },
      { platform: 'Blinkit', priceWhole: 949, priceDecimal: '00', deliveryTime: '14 mins', badge: 'Instant Kitchen', inStock: true, url: 'https://blinkit.com' },
      { platform: 'Zepto', priceWhole: 925, priceDecimal: '00', deliveryTime: '12 mins', badge: 'In Stock', inStock: true, url: 'https://zeptonow.com' }
    ],
    oplumaData: {
      overallScore: 9.9,
      grade: 'A',
      verdict: 'Excellent',
      aiSummary: 'Opluma Material Toxicology Review: Grade A (100% Non-Toxic). Crafted from pure 100% borosilicate glass that withstands temperatures up to 400°C without leaching BPA, phthalates, or microplastics into hot Indian meals.',
      fssaiCompliance: 'Food Grade Certified Non-Toxic Borosilicate Glass (ISO 9001:2015)',
      novaClassification: 'Non-Food Food Safety Storage Container / Zero Microplastics',
      allergens: [],
      flaggedToxins: [],
      pros: [
        '100% Borosilicate glass: Will not leach BPA, BPS, or toxic microplastics into hot Dal and Sabzi',
        'Withstands extreme thermal shock from freezer (-20°C) directly to microwave or oven (400°C)',
        'Food-grade silicone gasket lid ensures 100% leak-proof transport for gravies',
        'Stain resistant and scratch proof: Does not absorb हल्दी (Turmeric) yellow stains'
      ],
      cons: [
        'Heavier than typical plastic tiffin boxes; requires careful handling against drops'
      ],
      subMetrics: [
        { name: 'Material Health & Non-Toxicity', score: 10.0, description: 'Zero plastic leaching or endocrine disruptors.' },
        { name: 'Hardware Reliability & Build', score: 9.8, description: 'High-purity hardened borosilicate laboratory-grade glass.' },
        { name: 'Crowd Sentiment & Trust', score: 9.9, description: 'Reviewers praise elimination of plastic smell and turmeric stains.' },
        { name: 'Environmental Impact & E-Waste', score: 9.8, description: '100% infinitely recyclable glass container.' }
      ],
      scannedCount: '48,100 scans this week in India',
      imdbEquivalent: '9.9 / 10',
      verifiedOrganic: true
    }
  }
];

export const HERO_CAROUSEL_SLIDES = [
  {
    id: 1,
    title: 'Scan Amazon India & Blinkit Instantly',
    subtitle: 'Paste any product link or scan barcodes to decode complex ingredients, check FSSAI safety, and avoid ultra-processed toxins',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80',
    badge: 'Universal AI Scanner',
    cta: 'Scan Any Indian Product Now',
    color: '#FF9900'
  },
  {
    id: 2,
    title: 'Switch to 100% Clean Regional Swaps',
    subtitle: 'Opluma automatically suggests Grade A organic Indian alternatives like Amul A2 Ghee, Whole Truth, and Slurrp Farm millets',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    badge: 'Safer Clean Swaps',
    cta: 'Explore Grade A Swaps',
    color: '#00E676'
  },
  {
    id: 3,
    title: 'Say Goodbye to Hidden Maida & Palm Oil',
    subtitle: 'Our AI Review Engine flags high sodium, synthetic colors (Red #40), and sugar in 10-minute delivery snacks in 1.5 seconds',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
    badge: 'Indian Health Standard',
    cta: 'Check Trending Scans',
    color: '#FF9900'
  }
];
