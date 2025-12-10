const dotenv = require('dotenv');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const { connectDB } = require('../config/database');

dotenv.config({ path: `${__dirname}/../.env` });

const image = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

const cat = (category, items) => items.map((i) => ({ category, ...i }));

const products = [
  ...cat('grocery', [
    { brand: 'FreshFarm', name: 'Basmati Rice 5kg', price: 699, stock: 120, image: image('photo-1586201375761-83865001e31c'), description: 'Premium long-grain basmati rice.' },
    { brand: 'Harvest', name: 'Whole Wheat Flour 5kg', price: 289, stock: 150, image: image('photo-1604908177545-042c7ab5f4c2'), description: 'Stone-ground atta for soft rotis.' },
    { brand: 'PureGold', name: 'Sunflower Oil 1L', price: 149, stock: 200, image: image('photo-1470246973918-29a93221c455'), description: 'Light refined oil for daily cooking.' },
    { brand: 'DailyDairy', name: 'Organic Cow Ghee 1L', price: 899, stock: 80, image: image('photo-1481391032119-d89fee407e44'), description: 'Aromatic organic cow ghee.' },
    { brand: 'Beanly', name: 'Roasted Coffee Beans 500g', price: 499, stock: 60, image: image('photo-1509042239860-f550ce710b93'), description: 'Medium roast Arabica beans.' },
    { brand: 'MorningLeaf', name: 'Green Tea Bags (50)', price: 199, stock: 90, image: image('photo-1506617420156-8e4536971650'), description: 'Antioxidant-rich green tea.' },
    { brand: 'NutriLife', name: 'Almonds 500g', price: 529, stock: 70, image: image('photo-1601004890684-d8cbf643f5f2'), description: 'Crunchy Californian almonds.' },
    { brand: 'NutriLife', name: 'Cashews 500g', price: 599, stock: 65, image: image('photo-1598373182133-5e4d5a2b1c89'), description: 'Whole cashews for snacking.' },
    { brand: 'SpiceRoute', name: 'Turmeric Powder 500g', price: 159, stock: 110, image: image('photo-1615484477201-1a0b36bb3165'), description: 'High-curcumin turmeric powder.' },
    { brand: 'SpiceRoute', name: 'Cumin Seeds 500g', price: 189, stock: 90, image: image('photo-1601004890684-d8cbf643f5f2'), description: 'Aromatic cumin seeds.' },
    { brand: 'PulsePro', name: 'Toor Dal 1kg', price: 169, stock: 140, image: image('photo-1504674900247-0877df9cc836'), description: 'Protein-rich unpolished toor dal.' },
    { brand: 'PulsePro', name: 'Chana Dal 1kg', price: 149, stock: 130, image: image('photo-1467003909585-2f8a72700288'), description: 'Nutty chana dal for curries.' },
    { brand: 'BakersJoy', name: 'All-Purpose Flour 1kg', price: 89, stock: 160, image: image('photo-1481391032119-d89fee407e44'), description: 'Refined flour for baking.' },
    { brand: 'SweetBeat', name: 'Brown Sugar 1kg', price: 149, stock: 140, image: image('photo-1504674900247-0877df9cc836'), description: 'Moist brown sugar with molasses.' },
    { brand: 'MorningLeaf', name: 'Oats 1kg', price: 179, stock: 120, image: image('photo-1522184216315-dc2f9f13dc1d'), description: 'Whole rolled oats breakfast.' },
    { brand: 'BerryGood', name: 'Honey 500g', price: 249, stock: 100, image: image('photo-1506617420156-8e4536971650'), description: 'Pure multifloral honey.' },
    { brand: 'CrunchMunch', name: 'Granola 500g', price: 229, stock: 90, image: image('photo-1514996937319-344454492b37'), description: 'Crunchy oats, nuts, seeds.' },
    { brand: 'DairyPure', name: 'UHT Milk 1L', price: 75, stock: 220, image: image('photo-1580915411963-0f9be64d0a98'), description: 'Long-life toned milk.' },
    { brand: 'DailyDairy', name: 'Greek Yogurt 400g', price: 149, stock: 80, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Thick Greek yogurt.' },
    { brand: 'SnackJoy', name: 'Multigrain Bread', price: 65, stock: 70, image: image('photo-1604908177545-042c7ab5f4c2'), description: 'Soft multigrain loaf.' }
  ]),

  ...cat('skincare', [
    { brand: 'GlowCare', name: 'Vitamin C Serum 30ml', price: 699, stock: 90, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Brightening serum 10% VC.' },
    { brand: 'HydraPlus', name: 'Hyaluronic Serum 30ml', price: 749, stock: 85, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Multi-weight HA hydration.' },
    { brand: 'SoftSilk', name: 'Moisturizing Cream 50g', price: 399, stock: 120, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Ceramide daily moisturizer.' },
    { brand: 'PureShield', name: 'Sunscreen SPF50 50ml', price: 549, stock: 100, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Broad spectrum, no cast.' },
    { brand: 'ClearSkin', name: 'Salicylic Face Wash 150ml', price: 299, stock: 140, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Oil-control BHA cleanser.' },
    { brand: 'GentleGlow', name: 'Creamy Cleanser 150ml', price: 279, stock: 150, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Sulfate-free gentle wash.' },
    { brand: 'NightRenew', name: 'Retinol Serum 30ml', price: 799, stock: 70, image: image('photo-1522335789203-aabd1fc54bc9'), description: '0.3% retinol starter.' },
    { brand: 'Soothix', name: 'Aloe Gel 200ml', price: 199, stock: 160, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Cooling pure aloe gel.' },
    { brand: 'ToneUp', name: 'Niacinamide Toner 150ml', price: 349, stock: 130, image: image('photo-1522335789203-aabd1fc54bc9'), description: '5% niacinamide toner.' },
    { brand: 'HydraPlus', name: 'Hydrating Toner 150ml', price: 329, stock: 140, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Panthenol + HA toner.' },
    { brand: 'SoftSilk', name: 'Body Lotion 400ml', price: 349, stock: 150, image: image('photo-1522335789203-aabd1fc54bc9'), description: '24h shea moisture.' },
    { brand: 'LipCare', name: 'Lip Balm SPF20', price: 149, stock: 200, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Hydrating balm with SPF.' },
    { brand: 'GlowCare', name: 'Clay Mask 100g', price: 329, stock: 110, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Detox charcoal-kaolin mask.' },
    { brand: 'EyesUp', name: 'Under Eye Cream 15ml', price: 449, stock: 90, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Caffeine peptide de-puff.' },
    { brand: 'NightRenew', name: 'Overnight Repair Cream 50g', price: 599, stock: 95, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Barrier-repair ceramides.' },
    { brand: 'GentleGlow', name: 'Micellar Water 250ml', price: 249, stock: 140, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Rinse-free makeup remover.' },
    { brand: 'ToneUp', name: 'PHA Toner 150ml', price: 369, stock: 100, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Gentle exfoliating toner.' },
    { brand: 'PureShield', name: 'Mineral Sunscreen SPF40', price: 579, stock: 80, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Zinc-based mineral SPF.' },
    { brand: 'ClearSkin', name: 'AHA BHA Peel 30ml', price: 649, stock: 75, image: image('photo-1522335789203-aabd1fc54bc9'), description: '10% AHA + 2% BHA.' },
    { brand: 'HydraPlus', name: 'Sleeping Mask 50g', price: 559, stock: 85, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Overnight hydration mask.' }
  ]),

  ...cat('household', [
    { brand: 'Sparkle', name: 'Dishwash Liquid 1L', price: 159, stock: 180, image: image('photo-1523475472560-d2df97ec485c'), description: 'Lemon grease-fighter.' },
    { brand: 'BrightHome', name: 'Floor Cleaner 1L', price: 169, stock: 170, image: image('photo-1523475472560-d2df97ec485c'), description: 'Disinfectant floor wash.' },
    { brand: 'SoftTouch', name: 'Liquid Detergent 1L', price: 199, stock: 160, image: image('photo-1523475472560-d2df97ec485c'), description: 'Color-safe detergent.' },
    { brand: 'Airy', name: 'Air Freshener 300ml', price: 129, stock: 140, image: image('photo-1523475472560-d2df97ec485c'), description: 'Instant lavender freshener.' },
    { brand: 'CleanPro', name: 'Glass Cleaner 500ml', price: 109, stock: 150, image: image('photo-1523475472560-d2df97ec485c'), description: 'Streak-free shine.' },
    { brand: 'ShineUp', name: 'Surface Wipes (50)', price: 199, stock: 130, image: image('photo-1523475472560-d2df97ec485c'), description: 'Antibacterial wipes.' },
    { brand: 'SafeHands', name: 'Handwash Refill 750ml', price: 149, stock: 180, image: image('photo-1523475472560-d2df97ec485c'), description: 'Moisturizing handwash.' },
    { brand: 'Sparkle', name: 'Dish Scrubber Pack', price: 89, stock: 160, image: image('photo-1523475472560-d2df97ec485c'), description: 'Non-scratch scrub pads.' },
    { brand: 'FreshBags', name: 'Garbage Bags (30)', price: 149, stock: 200, image: image('photo-1523475472560-d2df97ec485c'), description: 'Leak-proof tie handles.' },
    { brand: 'BrightHome', name: 'Toilet Cleaner 500ml', price: 99, stock: 190, image: image('photo-1523475472560-d2df97ec485c'), description: 'Thick gel toilet cleaner.' },
    { brand: 'SoftTouch', name: 'Fabric Conditioner 500ml', price: 129, stock: 150, image: image('photo-1523475472560-d2df97ec485c'), description: 'Softens clothes fresh scent.' },
    { brand: 'MopIt', name: 'Microfiber Mop', price: 499, stock: 90, image: image('photo-1523475472560-d2df97ec485c'), description: '360 microfiber mop set.' },
    { brand: 'DustAway', name: 'Duster Set (2)', price: 179, stock: 120, image: image('photo-1523475472560-d2df97ec485c'), description: 'Static microfiber duster.' },
    { brand: 'GuardPlus', name: 'Insect Repellent Spray', price: 149, stock: 140, image: image('photo-1523475472560-d2df97ec485c'), description: 'Mosquito protection spray.' },
    { brand: 'Airy', name: 'Room Diffuser', price: 349, stock: 100, image: image('photo-1523475472560-d2df97ec485c'), description: 'Reed diffuser vanilla.' },
    { brand: 'CleanPro', name: 'Steel Scrub (3)', price: 79, stock: 160, image: image('photo-1523475472560-d2df97ec485c'), description: 'Tough steel scrubbers.' },
    { brand: 'FreshBags', name: 'Ziplock Bags (50)', price: 199, stock: 150, image: image('photo-1523475472560-d2df97ec485c'), description: 'Reusable storage bags.' },
    { brand: 'GuardPlus', name: 'Vaporizer Refill', price: 119, stock: 170, image: image('photo-1523475472560-d2df97ec485c'), description: 'Mosquito liquid refill.' },
    { brand: 'BrightHome', name: 'Bleach 1L', price: 99, stock: 140, image: image('photo-1523475472560-d2df97ec485c'), description: 'Multipurpose bleach.' },
    { brand: 'SafeHands', name: 'Hand Sanitizer 500ml', price: 159, stock: 160, image: image('photo-1523475472560-d2df97ec485c'), description: '70% alcohol sanitizer.' }
  ]),

  ...cat('beverages', [
    { brand: 'FizzUp', name: 'Cola 1.25L', price: 85, stock: 200, image: image('photo-1544145945-f90425340c7b'), description: 'Classic fizzy cola drink.' },
    { brand: 'FizzUp', name: 'Orange Soda 1.25L', price: 85, stock: 180, image: image('photo-1544145945-f90425340c7b'), description: 'Citrusy orange soda.' },
    { brand: 'Hydro', name: 'Mineral Water 1L', price: 25, stock: 400, image: image('photo-1522778119026-d647f0596c20'), description: 'Pure mineral water.' },
    { brand: 'Hydro', name: 'Sparkling Water 750ml', price: 60, stock: 180, image: image('photo-1522778119026-d647f0596c20'), description: 'Lightly sparkling water.' },
    { brand: 'EnerG', name: 'Energy Drink 250ml', price: 95, stock: 220, image: image('photo-1581382575286-441b418a0093'), description: 'B-vitamin energy boost.' },
    { brand: 'CoolBrew', name: 'Cold Brew Coffee 250ml', price: 129, stock: 140, image: image('photo-1509042239860-f550ce710b93'), description: 'Ready-to-drink cold brew.' },
    { brand: 'Zest', name: 'Lemon Iced Tea 500ml', price: 79, stock: 150, image: image('photo-1506617420156-8e4536971650'), description: 'Refreshing lemon iced tea.' },
    { brand: 'Zest', name: 'Peach Iced Tea 500ml', price: 79, stock: 150, image: image('photo-1506617420156-8e4536971650'), description: 'Juicy peach iced tea.' },
    { brand: 'Vital', name: 'Coconut Water 500ml', price: 89, stock: 160, image: image('photo-1544145945-f90425340c7b'), description: 'Natural electrolyte drink.' },
    { brand: 'Vital', name: 'Aloe Vera Drink 500ml', price: 95, stock: 140, image: image('photo-1544145945-f90425340c7b'), description: 'Cooling aloe beverage.' },
    { brand: 'Pulse', name: 'Protein Shake 330ml', price: 149, stock: 120, image: image('photo-1544145945-f90425340c7b'), description: 'High protein ready shake.' },
    { brand: 'GreenSip', name: 'Matcha Latte 300ml', price: 139, stock: 90, image: image('photo-1522184216315-dc2f9f13dc1d'), description: 'Creamy matcha latte.' },
    { brand: 'MorningLeaf', name: 'Herbal Infusion 250ml', price: 99, stock: 130, image: image('photo-1506617420156-8e4536971650'), description: 'Caffeine-free herbal drink.' },
    { brand: 'BerryPop', name: 'Mixed Berry Juice 1L', price: 169, stock: 140, image: image('photo-1544145945-f90425340c7b'), description: 'No added sugar juice.' },
    { brand: 'Sunny', name: 'Mango Nectar 1L', price: 159, stock: 150, image: image('photo-1544145945-f90425340c7b'), description: 'Rich mango nectar.' },
    { brand: 'FreshPress', name: 'Orange Juice 1L', price: 149, stock: 180, image: image('photo-1544145945-f90425340c7b'), description: 'Cold-pressed orange juice.' },
    { brand: 'FreshPress', name: 'Apple Juice 1L', price: 149, stock: 170, image: image('photo-1544145945-f90425340c7b'), description: 'Cloudy apple juice.' },
    { brand: 'ChocoSip', name: 'Chocolate Milk 500ml', price: 69, stock: 190, image: image('photo-1580915411963-0f9be64d0a98'), description: 'Rich cocoa milk drink.' },
    { brand: 'Vital', name: 'Electrolyte Drink 500ml', price: 89, stock: 160, image: image('photo-1522778119026-d647f0596c20'), description: 'Hydration with electrolytes.' },
    { brand: 'Hydro', name: 'Infused Water Lime 1L', price: 59, stock: 200, image: image('photo-1522778119026-d647f0596c20'), description: 'Lime infused water.' }
  ]),

  ...cat('snacks', [
    { brand: 'CrunchIt', name: 'Potato Chips Classic 150g', price: 79, stock: 220, image: image('photo-1504674900247-0877df9cc836'), description: 'Classic salted chips.' },
    { brand: 'CrunchIt', name: 'Potato Chips BBQ 150g', price: 79, stock: 210, image: image('photo-1504674900247-0877df9cc836'), description: 'Smoky BBQ chips.' },
    { brand: 'TrailMix', name: 'Nut & Berry Mix 200g', price: 199, stock: 140, image: image('photo-1601004890684-d8cbf643f5f2'), description: 'Roasted nuts with berries.' },
    { brand: 'TrailMix', name: 'Protein Mix 200g', price: 219, stock: 130, image: image('photo-1601004890684-d8cbf643f5f2'), description: 'High-protein nut mix.' },
    { brand: 'SnackJoy', name: 'Granola Bars (6)', price: 149, stock: 150, image: image('photo-1514996937319-344454492b37'), description: 'Honey almond granola bars.' },
    { brand: 'SnackJoy', name: 'Protein Bars (4)', price: 199, stock: 130, image: image('photo-1514996937319-344454492b37'), description: '20g protein bars.' },
    { brand: 'BakedBite', name: 'Nacho Chips 200g', price: 99, stock: 180, image: image('photo-1504674900247-0877df9cc836'), description: 'Crispy corn nachos.' },
    { brand: 'BakedBite', name: 'Salsa Dip 200g', price: 129, stock: 140, image: image('photo-1504674900247-0877df9cc836'), description: 'Chunky tomato salsa.' },
    { brand: 'Munchies', name: 'Masala Peanuts 200g', price: 89, stock: 170, image: image('photo-1504674900247-0877df9cc836'), description: 'Spiced roasted peanuts.' },
    { brand: 'Munchies', name: 'Chana Jor 200g', price: 79, stock: 160, image: image('photo-1504674900247-0877df9cc836'), description: 'Tangy chana jor garam.' },
    { brand: 'SweetBeat', name: 'Dark Chocolate 70% 90g', price: 149, stock: 120, image: image('photo-1509042239860-f550ce710b93'), description: 'Single-origin dark chocolate.' },
    { brand: 'SweetBeat', name: 'Milk Chocolate 90g', price: 129, stock: 150, image: image('photo-1509042239860-f550ce710b93'), description: 'Creamy milk chocolate.' },
    { brand: 'CookieJar', name: 'Choco Chip Cookies 300g', price: 149, stock: 160, image: image('photo-1481391032119-d89fee407e44'), description: 'Loaded choco chip cookies.' },
    { brand: 'CookieJar', name: 'Oatmeal Raisin Cookies 300g', price: 149, stock: 150, image: image('photo-1481391032119-d89fee407e44'), description: 'Chewy oat raisin cookies.' },
    { brand: 'PopStar', name: 'Microwave Popcorn Butter', price: 99, stock: 200, image: image('photo-1504674900247-0877df9cc836'), description: 'Buttery popcorn packs.' },
    { brand: 'PopStar', name: 'Microwave Popcorn Caramel', price: 109, stock: 180, image: image('photo-1504674900247-0877df9cc836'), description: 'Caramel popcorn packs.' },
    { brand: 'CrunchMunch', name: 'Rice Cakes (6)', price: 89, stock: 150, image: image('photo-1514996937319-344454492b37'), description: 'Plain rice cakes snack.' },
    { brand: 'CrunchMunch', name: 'Peanut Butter Cups (6)', price: 189, stock: 130, image: image('photo-1509042239860-f550ce710b93'), description: 'Peanut butter filled cups.' },
    { brand: 'TrailMix', name: 'Wasabi Peas 150g', price: 129, stock: 140, image: image('photo-1504674900247-0877df9cc836'), description: 'Spicy wasabi peas.' },
    { brand: 'SnackJoy', name: 'Protein Puffs 100g', price: 119, stock: 150, image: image('photo-1514996937319-344454492b37'), description: 'High-protein baked puffs.' }
  ]),

  ...cat('bakery', [
    { brand: 'BakeHouse', name: 'Sourdough Loaf', price: 149, stock: 80, image: image('photo-1604908177545-042c7ab5f4c2'), description: 'Handcrafted sourdough bread.' },
    { brand: 'BakeHouse', name: 'Baguette', price: 89, stock: 90, image: image('photo-1604908177545-042c7ab5f4c2'), description: 'Crispy French baguette.' },
    { brand: 'SweetCrumb', name: 'Chocolate Muffins (4)', price: 129, stock: 120, image: image('photo-1481391032119-d89fee407e44'), description: 'Rich chocolate muffins.' },
    { brand: 'SweetCrumb', name: 'Blueberry Muffins (4)', price: 139, stock: 110, image: image('photo-1481391032119-d89fee407e44'), description: 'Bursting blueberry muffins.' },
    { brand: 'BakeHouse', name: 'Croissants (4)', price: 159, stock: 100, image: image('photo-1481391032119-d89fee407e44'), description: 'Buttery flaky croissants.' },
    { brand: 'BakeHouse', name: 'Garlic Bread', price: 119, stock: 120, image: image('photo-1481391032119-d89fee407e44'), description: 'Garlic herb baguette.' },
    { brand: 'SweetCrumb', name: 'Cinnamon Rolls (4)', price: 169, stock: 90, image: image('photo-1481391032119-d89fee407e44'), description: 'Glazed cinnamon rolls.' },
    { brand: 'BakeHouse', name: 'Multigrain Bread', price: 99, stock: 140, image: image('photo-1604908177545-042c7ab5f4c2'), description: 'Seeded multigrain loaf.' },
    { brand: 'BakeHouse', name: 'Focaccia', price: 149, stock: 80, image: image('photo-1604908177545-042c7ab5f4c2'), description: 'Herb olive focaccia.' },
    { brand: 'SweetCrumb', name: 'Banana Bread', price: 139, stock: 100, image: image('photo-1481391032119-d89fee407e44'), description: 'Moist banana loaf.' },
    { brand: 'SweetCrumb', name: 'Brownies (6)', price: 179, stock: 110, image: image('photo-1481391032119-d89fee407e44'), description: 'Fudgy chocolate brownies.' },
    { brand: 'BakeHouse', name: 'Bagels (4)', price: 129, stock: 120, image: image('photo-1481391032119-d89fee407e44'), description: 'Boiled and baked bagels.' },
    { brand: 'BakeHouse', name: 'Burger Buns (6)', price: 99, stock: 160, image: image('photo-1481391032119-d89fee407e44'), description: 'Soft sesame buns.' },
    { brand: 'BakeHouse', name: 'Hot Dog Buns (6)', price: 99, stock: 150, image: image('photo-1481391032119-d89fee407e44'), description: 'Classic hot dog buns.' },
    { brand: 'BakeHouse', name: 'Pita Bread (6)', price: 119, stock: 140, image: image('photo-1481391032119-d89fee407e44'), description: 'Pocket pita breads.' },
    { brand: 'BakeHouse', name: 'Tortilla Wraps (8)', price: 139, stock: 150, image: image('photo-1481391032119-d89fee407e44'), description: 'Soft flour tortillas.' },
    { brand: 'SweetCrumb', name: 'Cheesecake Slice', price: 129, stock: 80, image: image('photo-1481391032119-d89fee407e44'), description: 'Classic baked cheesecake.' },
    { brand: 'SweetCrumb', name: 'Tiramisu Cup', price: 149, stock: 90, image: image('photo-1481391032119-d89fee407e44'), description: 'Espresso tiramisu cup.' },
    { brand: 'SweetCrumb', name: 'Lemon Tart', price: 139, stock: 85, image: image('photo-1481391032119-d89fee407e44'), description: 'Tangy lemon tart slice.' },
    { brand: 'BakeHouse', name: 'Plain Paratha (5)', price: 119, stock: 140, image: image('photo-1481391032119-d89fee407e44'), description: 'Ready-to-heat parathas.' }
  ]),

  ...cat('dairy', [
    { brand: 'DairyPure', name: 'Toned Milk 1L', price: 65, stock: 220, image: image('photo-1580915411963-0f9be64d0a98'), description: 'Toned fresh milk.' },
    { brand: 'DairyPure', name: 'Full Cream Milk 1L', price: 75, stock: 210, image: image('photo-1580915411963-0f9be64d0a98'), description: 'Rich full cream milk.' },
    { brand: 'DailyDairy', name: 'Greek Yogurt 400g', price: 149, stock: 120, image: image('photo-1582719478250-c89cae4dc85b'), description: 'High-protein Greek yogurt.' },
    { brand: 'DailyDairy', name: 'Probiotic Yogurt 400g', price: 139, stock: 130, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Gut-friendly yogurt.' },
    { brand: 'CheeseCo', name: 'Cheddar 200g', price: 189, stock: 140, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Sharp cheddar block.' },
    { brand: 'CheeseCo', name: 'Mozzarella 200g', price: 179, stock: 150, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Stretchy mozzarella.' },
    { brand: 'CheeseCo', name: 'Parmesan 150g', price: 249, stock: 100, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Aged parmesan wedge.' },
    { brand: 'DairyPure', name: 'Paneer 200g', price: 89, stock: 200, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Fresh paneer cubes.' },
    { brand: 'Creamy', name: 'Fresh Cream 200ml', price: 89, stock: 170, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Rich cooking cream.' },
    { brand: 'Creamy', name: 'Whipping Cream 200ml', price: 119, stock: 140, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Whip-ready cream.' },
    { brand: 'Butterly', name: 'Salted Butter 200g', price: 119, stock: 180, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Creamy salted butter.' },
    { brand: 'Butterly', name: 'Unsalted Butter 200g', price: 119, stock: 170, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Baking unsalted butter.' },
    { brand: 'DairyPure', name: 'Ghee 500ml', price: 479, stock: 120, image: image('photo-1481391032119-d89fee407e44'), description: 'Pure cow ghee.' },
    { brand: 'DailyDairy', name: 'Buttermilk 500ml', price: 39, stock: 200, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Chilled spiced chaas.' },
    { brand: 'DailyDairy', name: 'Lassi Sweet 500ml', price: 49, stock: 190, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Sweetened lassi drink.' },
    { brand: 'DailyDairy', name: 'Lassi Salted 500ml', price: 49, stock: 190, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Salted lassi drink.' },
    { brand: 'CheeseCo', name: 'Cream Cheese 200g', price: 199, stock: 120, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Spreadable cream cheese.' },
    { brand: 'YumMilk', name: 'Chocolate Milk 500ml', price: 69, stock: 180, image: image('photo-1580915411963-0f9be64d0a98'), description: 'Cocoa flavored milk.' },
    { brand: 'YumMilk', name: 'Strawberry Milk 500ml', price: 69, stock: 170, image: image('photo-1580915411963-0f9be64d0a98'), description: 'Berry flavored milk.' },
    { brand: 'DairyPure', name: 'Kefir 500ml', price: 129, stock: 110, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Fermented probiotic kefir.' }
  ]),

  ...cat('electronics', [
    { brand: 'Volt', name: 'Power Bank 10000mAh', price: 1299, stock: 90, image: image('photo-1517336714731-489689fd1ca8'), description: 'Fast-charge compact power bank.' },
    { brand: 'Volt', name: 'USB-C Cable 1m', price: 199, stock: 200, image: image('photo-1517336714731-489689fd1ca8'), description: 'Durable braided USB-C cable.' },
    { brand: 'SoundPeak', name: 'Wireless Earbuds', price: 2499, stock: 80, image: image('photo-1518442250608-2c45f07c38e1'), description: 'Bluetooth ANC earbuds.' },
    { brand: 'SoundPeak', name: 'Over-Ear Headphones', price: 2999, stock: 70, image: image('photo-1518442250608-2c45f07c38e1'), description: 'Comfort ANC headphones.' },
    { brand: 'BrightLite', name: 'LED Bulb 12W', price: 129, stock: 220, image: image('photo-1489515217757-5fd1be406fef'), description: 'Energy saving LED bulb.' },
    { brand: 'BrightLite', name: 'Smart Bulb RGB', price: 699, stock: 150, image: image('photo-1489515217757-5fd1be406fef'), description: 'Wi-Fi RGB smart bulb.' },
    { brand: 'HomeTech', name: 'Smart Plug', price: 899, stock: 140, image: image('photo-1489515217757-5fd1be406fef'), description: 'Voice-control smart plug.' },
    { brand: 'Volt', name: 'Car Charger Dual USB', price: 299, stock: 180, image: image('photo-1517336714731-489689fd1ca8'), description: 'Dual port quick charger.' },
    { brand: 'Volt', name: 'Wall Charger 20W', price: 499, stock: 190, image: image('photo-1517336714731-489689fd1ca8'), description: 'PD 20W fast charger.' },
    { brand: 'CaseMate', name: 'Phone Case (Generic)', price: 399, stock: 160, image: image('photo-1517336714731-489689fd1ca8'), description: 'Shockproof phone case.' },
    { brand: 'CaseMate', name: 'Screen Protector 2-Pack', price: 299, stock: 200, image: image('photo-1517336714731-489689fd1ca8'), description: 'Tempered glass protectors.' },
    { brand: 'SoundPeak', name: 'Bluetooth Speaker', price: 1999, stock: 120, image: image('photo-1518442250608-2c45f07c38e1'), description: 'Portable waterproof speaker.' },
    { brand: 'BrightLite', name: 'Clip Lamp USB', price: 349, stock: 150, image: image('photo-1489515217757-5fd1be406fef'), description: 'USB clip-on reading lamp.' },
    { brand: 'Volt', name: 'HDMI Cable 2m', price: 249, stock: 170, image: image('photo-1517336714731-489689fd1ca8'), description: 'High-speed HDMI 2m.' },
    { brand: 'Volt', name: 'Surge Protector 4-Port', price: 699, stock: 130, image: image('photo-1517336714731-489689fd1ca8'), description: 'Surge protected strip.' },
    { brand: 'Volt', name: 'AA Rechargeable (4)', price: 499, stock: 160, image: image('photo-1517336714731-489689fd1ca8'), description: 'AA Ni-MH batteries.' },
    { brand: 'Volt', name: 'AAA Rechargeable (4)', price: 449, stock: 160, image: image('photo-1517336714731-489689fd1ca8'), description: 'AAA Ni-MH batteries.' },
    { brand: 'SoundPeak', name: 'USB Mic', price: 1599, stock: 90, image: image('photo-1518442250608-2c45f07c38e1'), description: 'Plug-and-play USB mic.' },
    { brand: 'BrightLite', name: 'Desk Lamp LED', price: 999, stock: 110, image: image('photo-1489515217757-5fd1be406fef'), description: 'Dimmable desk lamp.' },
    { brand: 'HomeTech', name: 'Wi-Fi Camera', price: 2499, stock: 70, image: image('photo-1518442250608-2c45f07c38e1'), description: 'Smart indoor camera.' }
  ]),

  ...cat('personal-care', [
    { brand: 'FreshMint', name: 'Toothpaste 150g', price: 89, stock: 220, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Fluoride toothpaste.' },
    { brand: 'FreshMint', name: 'Toothbrush Soft', price: 49, stock: 300, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Soft bristle brush.' },
    { brand: 'GlowCare', name: 'Deodorant Roll-On', price: 129, stock: 200, image: image('photo-1522335789203-aabd1fc54bc9'), description: '48h odor protection.' },
    { brand: 'GlowCare', name: 'Body Wash 250ml', price: 179, stock: 180, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Moisturizing body wash.' },
    { brand: 'SoftSilk', name: 'Hand Cream 50ml', price: 149, stock: 170, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Shea butter hand cream.' },
    { brand: 'TrimPro', name: '3-Blade Razor', price: 199, stock: 150, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Smooth glide razor.' },
    { brand: 'TrimPro', name: 'Razor Cartridges (4)', price: 299, stock: 130, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Pack of 4 cartridges.' },
    { brand: 'GentleCare', name: 'Shampoo 340ml', price: 229, stock: 180, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Sulfate-free shampoo.' },
    { brand: 'GentleCare', name: 'Conditioner 340ml', price: 229, stock: 170, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Hydrating conditioner.' },
    { brand: 'GlowCare', name: 'Talcum Powder 200g', price: 99, stock: 190, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Fresh talc powder.' },
    { brand: 'FreshMint', name: 'Mouthwash 500ml', price: 149, stock: 160, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Alcohol-free mouthwash.' },
    { brand: 'GlowCare', name: 'Face Wipes (30)', price: 129, stock: 170, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Cleansing face wipes.' },
    { brand: 'GentleCare', name: 'Hair Serum 100ml', price: 259, stock: 140, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Anti-frizz hair serum.' },
    { brand: 'TrimPro', name: 'Beard Oil 50ml', price: 199, stock: 130, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Nourishing beard oil.' },
    { brand: 'TrimPro', name: 'Beard Comb', price: 99, stock: 180, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Wooden beard comb.' },
    { brand: 'GentleCare', name: 'Dry Shampoo 150ml', price: 239, stock: 120, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Instant refresh spray.' },
    { brand: 'FreshMint', name: 'Whitening Toothpaste', price: 99, stock: 200, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Whitening formula.' },
    { brand: 'GlowCare', name: 'Body Lotion 250ml', price: 199, stock: 170, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Hydrating body lotion.' },
    { brand: 'GentleCare', name: 'Anti-Dandruff Shampoo', price: 239, stock: 150, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'ZPTO formula shampoo.' },
    { brand: 'GlowCare', name: 'Shower Puff', price: 79, stock: 200, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Soft exfoliating puff.' }
  ]),

  ...cat('baby-care', [
    { brand: 'BabySoft', name: 'Diapers Small (30)', price: 399, stock: 140, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Soft leak-lock diapers.' },
    { brand: 'BabySoft', name: 'Diapers Medium (30)', price: 429, stock: 150, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Comfortable medium diapers.' },
    { brand: 'BabySoft', name: 'Diapers Large (30)', price: 449, stock: 160, image: image('photo-1582719478250-c89cae4dc85b'), description: 'Leak-guard large diapers.' },
    { brand: 'PureBaby', name: 'Baby Wipes (80)', price: 149, stock: 200, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Aloe infused wipes.' },
    { brand: 'PureBaby', name: 'Baby Lotion 200ml', price: 199, stock: 170, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Gentle baby lotion.' },
    { brand: 'PureBaby', name: 'Baby Shampoo 200ml', price: 189, stock: 160, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Tear-free shampoo.' },
    { brand: 'PureBaby', name: 'Baby Wash 200ml', price: 189, stock: 160, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Mild head-to-toe wash.' },
    { brand: 'SnugSleep', name: 'Baby Swaddle (2)', price: 399, stock: 120, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Soft cotton swaddles.' },
    { brand: 'SnugSleep', name: 'Baby Blanket', price: 499, stock: 100, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Warm fleece blanket.' },
    { brand: 'TinySteps', name: 'Baby Socks (5)', price: 129, stock: 180, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Cotton baby socks.' },
    { brand: 'TinySteps', name: 'Baby Mittens (3)', price: 99, stock: 190, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Soft mittens set.' },
    { brand: 'CarePlus', name: 'Baby Bottle 250ml', price: 199, stock: 170, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'BPA-free feeding bottle.' },
    { brand: 'CarePlus', name: 'Bottle Sterilizer', price: 1299, stock: 80, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Electric steam sterilizer.' },
    { brand: 'CarePlus', name: 'Bottle Brush', price: 99, stock: 200, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Dual head bottle brush.' },
    { brand: 'BabySoft', name: 'Diaper Rash Cream 50g', price: 199, stock: 150, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Soothing rash cream.' },
    { brand: 'PureBaby', name: 'Baby Powder 200g', price: 149, stock: 170, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Talc-free baby powder.' },
    { brand: 'TinySteps', name: 'Teether Toy', price: 129, stock: 160, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Food-grade silicone teether.' },
    { brand: 'TinySteps', name: 'Rattle Toy', price: 149, stock: 150, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Soft sound rattle.' },
    { brand: 'SnugSleep', name: 'Waterproof Bed Pad', price: 249, stock: 140, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Reusable bed protector.' },
    { brand: 'CarePlus', name: 'Nasal Aspirator', price: 199, stock: 120, image: image('photo-1522335789203-aabd1fc54bc9'), description: 'Gentle nasal aspirator.' }
  ])
];

async function seed() {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`Inserted ${products.length} products`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  mongoose.disconnect();
});

