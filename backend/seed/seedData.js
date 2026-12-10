const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Food = require("../models/Food");
const Content = require("../models/Content");

const foods = [
  // ---------------- Fruits ----------------
  { name: "Apple", category: "Fruits", image: "/images/foods/apple.jpg",
    description: "A crisp, sweet fruit and one of the most widely eaten fruits in the world.",
    benefits: "Supports digestion and heart health; a good source of everyday fiber.",
    nutrients: "Fiber, Vitamin C, antioxidants, natural sugars.",
    servingInformation: "Eat whole with the skin on, sliced into oatmeal, or as a snack." },
  { name: "Banana", category: "Fruits", image: "/images/foods/banana.jpg",
    description: "A soft, energy-dense fruit that's easy to eat on the go.",
    benefits: "Provides quick, natural energy and supports healthy muscle function.",
    nutrients: "Potassium, Vitamin B6, fiber, natural sugars.",
    servingInformation: "Eat on its own, sliced into cereal, or blended into a smoothie." },
  { name: "Orange", category: "Fruits", image: "/images/foods/orange.jpg",
    description: "A juicy citrus fruit known for its refreshing taste.",
    benefits: "Supports immune health thanks to its high Vitamin C content.",
    nutrients: "Vitamin C, fiber, folate.",
    servingInformation: "Eat fresh as a snack or juice it (with the pulp for extra fiber)." },
  { name: "Grapes", category: "Fruits", image: "/images/foods/grapes.jpg",
    description: "Small, sweet fruits that grow in clusters, eaten fresh or dried.",
    benefits: "Contain antioxidants that support overall cell health.",
    nutrients: "Natural sugars, Vitamin K, antioxidants.",
    servingInformation: "Rinse well and eat fresh, or freeze for a cool snack." },
  { name: "Strawberry", category: "Fruits", image: "/images/foods/strawberry.jpg",
    description: "A bright red berry with a naturally sweet-tart flavor.",
    benefits: "High in Vitamin C and antioxidants for general everyday wellness.",
    nutrients: "Vitamin C, manganese, fiber.",
    servingInformation: "Add to yogurt, oatmeal, or eat fresh as a snack." },
  { name: "Watermelon", category: "Fruits", image: "/images/foods/watermelon.jpg",
    description: "A large, juicy fruit that's mostly water, popular in hot weather.",
    benefits: "Helps with hydration alongside regular water intake.",
    nutrients: "Vitamin A, Vitamin C, high water content.",
    servingInformation: "Serve chilled, cubed, or blended into a light juice." },
  { name: "Mango", category: "Fruits", image: "/images/foods/mango.jpg",
    description: "A tropical fruit known for its sweet, rich flavor.",
    benefits: "A good source of Vitamin A which supports healthy vision.",
    nutrients: "Vitamin A, Vitamin C, fiber.",
    servingInformation: "Eat ripe and fresh, or add to salads and smoothies." },
  { name: "Pineapple", category: "Fruits", image: "/images/foods/pineapple.jpg",
    description: "A tropical fruit with a distinctive sweet and tangy taste.",
    benefits: "Contains bromelain, a natural enzyme, along with Vitamin C.",
    nutrients: "Vitamin C, manganese, fiber.",
    servingInformation: "Eat fresh, grilled, or added to fruit salads." },

  // ---------------- Vegetables ----------------
  { name: "Spinach", category: "Vegetables", image: "/images/foods/spinach.jpg",
    description: "A leafy green vegetable that is easy to add to almost any meal.",
    benefits: "Rich in iron and helps support healthy vision and bones.",
    nutrients: "Iron, Vitamin A, Vitamin K, folate.",
    servingInformation: "Sauté lightly, blend into a smoothie, or toss into salads." },
  { name: "Carrot", category: "Vegetables", image: "/images/foods/carrot.jpg",
    description: "A naturally sweet root vegetable, eaten raw or cooked.",
    benefits: "Supports eye health and adds fiber to meals.",
    nutrients: "Beta-carotene (Vitamin A), fiber, potassium.",
    servingInformation: "Eat raw as a snack, roasted, or added to soups and stews." },
  { name: "Broccoli", category: "Vegetables", image: "/images/foods/broccoli.jpg",
    description: "A green cruciferous vegetable with small, tree-like florets.",
    benefits: "Provides fiber and supports overall everyday nutrition.",
    nutrients: "Vitamin C, Vitamin K, fiber.",
    servingInformation: "Steam, roast, or stir-fry lightly to keep it crisp." },
  { name: "Tomato", category: "Vegetables", image: "/images/foods/tomato.jpg",
    description: "A juicy, versatile vegetable (botanically a fruit) used in countless dishes.",
    benefits: "Contains lycopene, an antioxidant linked to general wellness.",
    nutrients: "Vitamin C, potassium, lycopene.",
    servingInformation: "Eat raw in salads, or cooked into sauces and curries." },
  { name: "Cucumber", category: "Vegetables", image: "/images/foods/cucumber.jpg",
    description: "A cool, crunchy vegetable with a high water content.",
    benefits: "Supports hydration and adds crunch with very few calories.",
    nutrients: "Water, Vitamin K, small amounts of potassium.",
    servingInformation: "Slice into salads, sandwiches, or eat plain as a snack." },
  { name: "Potato", category: "Vegetables", image: "/images/foods/potato.jpg",
    description: "A starchy root vegetable that is a staple food in many cultures.",
    benefits: "A good source of potassium and everyday energy.",
    nutrients: "Complex carbohydrates, potassium, Vitamin C.",
    servingInformation: "Boil, bake, or roast with the skin on for extra fiber." },
  { name: "Bell Pepper", category: "Vegetables", image: "/images/foods/bell-pepper.jpg",
    description: "A crunchy, colorful vegetable available in red, yellow, and green.",
    benefits: "One of the richest everyday vegetable sources of Vitamin C.",
    nutrients: "Vitamin C, Vitamin A, fiber.",
    servingInformation: "Eat raw with dips, or sauté into stir-fries." },
  { name: "Cauliflower", category: "Vegetables", image: "/images/foods/cauliflower.jpg",
    description: "A mild-tasting cruciferous vegetable, often used as a low-carb substitute.",
    benefits: "Provides fiber and fits well into a variety of everyday meals.",
    nutrients: "Vitamin C, Vitamin K, fiber.",
    servingInformation: "Roast, steam, or rice it as a lighter alternative to grains." },

  // ---------------- Grains ----------------
  { name: "Brown Rice", category: "Grains", image: "/images/foods/brown-rice.jpg",
    description: "A whole grain that keeps its fiber-rich outer bran layer.",
    benefits: "Provides steady, longer-lasting energy compared to refined grains.",
    nutrients: "Complex carbohydrates, fiber, magnesium, B vitamins.",
    servingInformation: "Use as a base for bowls, or pair with vegetables and protein." },
  { name: "Oats", category: "Grains", image: "/images/foods/oats.jpg",
    description: "A wholesome breakfast grain known for its soluble fiber content.",
    benefits: "May help support healthy cholesterol levels as part of a balanced diet.",
    nutrients: "Beta-glucan fiber, protein, iron, B vitamins.",
    servingInformation: "Cook with milk or water; top with fruit and nuts." },
  { name: "Whole Wheat Bread", category: "Grains", image: "/images/foods/whole-wheat-bread.jpg",
    description: "Bread made from the entire wheat grain, keeping more fiber than white bread.",
    benefits: "A better everyday source of fiber than refined white bread.",
    nutrients: "Complex carbohydrates, fiber, B vitamins.",
    servingInformation: "Use for sandwiches, or toast with a healthy topping." },
  { name: "Quinoa", category: "Grains", image: "/images/foods/quinoa.jpg",
    description: "A small, protein-rich seed cooked and eaten like a grain.",
    benefits: "One of the few plant foods that provides a complete protein profile.",
    nutrients: "Plant protein, fiber, magnesium, iron.",
    servingInformation: "Cook like rice; use as a base for salads and bowls." },
  { name: "Barley", category: "Grains", image: "/images/foods/barley.jpg",
    description: "A chewy, hearty whole grain often used in soups and stews.",
    benefits: "High fiber content that may support healthy digestion.",
    nutrients: "Fiber, selenium, B vitamins.",
    servingInformation: "Add to soups, stews, or use in place of rice." },
  { name: "Whole Wheat Pasta", category: "Grains", image: "/images/foods/whole-wheat-pasta.jpg",
    description: "Pasta made from whole wheat flour instead of refined flour.",
    benefits: "Provides more fiber than regular pasta for the same portion.",
    nutrients: "Complex carbohydrates, fiber, B vitamins.",
    servingInformation: "Pair with vegetables and a lean protein for a balanced plate." },

  // ---------------- Protein ----------------
  { name: "Egg", category: "Protein", image: "/images/foods/egg.jpg",
    description: "A versatile, affordable source of high-quality protein.",
    benefits: "Supports muscle maintenance and provides several essential nutrients.",
    nutrients: "Protein, Vitamin B12, choline, healthy fats.",
    servingInformation: "Boil, poach, or scramble; pair with vegetables for a balanced plate." },
  { name: "Lentils", category: "Protein", image: "/images/foods/lentils.jpg",
    description: "A budget-friendly legume popular in plant-based diets worldwide.",
    benefits: "High in plant protein and fiber, and cooks quickly compared to other legumes.",
    nutrients: "Plant protein, fiber, iron, folate.",
    servingInformation: "Cook into soups, dals, or salads for a filling, balanced meal." },
  { name: "Chicken Breast", category: "Protein", image: "/images/foods/chicken-breast.jpg",
    description: "A lean cut of poultry that is a common everyday protein choice.",
    benefits: "Supports muscle maintenance with relatively low fat content.",
    nutrients: "Lean protein, Vitamin B6, niacin.",
    servingInformation: "Grill, bake, or steam; avoid deep-frying for a lighter option." },
  { name: "Salmon", category: "Protein", image: "/images/foods/salmon.jpg",
    description: "An oily fish valued for its rich flavor and nutrient profile.",
    benefits: "A well-known everyday source of omega-3 fatty acids.",
    nutrients: "Protein, omega-3 fats, Vitamin D.",
    servingInformation: "Bake, grill, or pan-sear; pair with vegetables." },
  { name: "Tofu", category: "Protein", image: "/images/foods/tofu.jpg",
    description: "A plant-based protein made from soybeans, popular in many cuisines.",
    benefits: "A versatile protein option for vegetarian and vegan diets.",
    nutrients: "Plant protein, calcium, iron.",
    servingInformation: "Stir-fry, grill, or add to soups and curries." },
  { name: "Chickpeas", category: "Protein", image: "/images/foods/chickpeas.jpg",
    description: "A round legume used widely in salads, curries, and dips like hummus.",
    benefits: "Combines plant protein with fiber for lasting fullness.",
    nutrients: "Plant protein, fiber, folate.",
    servingInformation: "Roast for a snack, or add to salads and curries." },
  { name: "Kidney Beans", category: "Protein", image: "/images/foods/kidney-beans.jpg",
    description: "A hearty, kidney-shaped legume common in stews and chili.",
    benefits: "A filling plant protein source that also provides fiber.",
    nutrients: "Plant protein, fiber, iron.",
    servingInformation: "Cook thoroughly and add to stews, salads, or rice dishes." },

  // ---------------- Dairy ----------------
  { name: "Yogurt", category: "Dairy", image: "/images/foods/yogurt.jpg",
    description: "A fermented dairy food that can support gut health.",
    benefits: "Contains beneficial live cultures and is a good calcium source.",
    nutrients: "Protein, calcium, probiotics, Vitamin D (if fortified).",
    servingInformation: "Choose plain or low-sugar varieties; add fruit for natural sweetness." },
  { name: "Milk", category: "Dairy", image: "/images/foods/milk.jpg",
    description: "A staple dairy drink that's a common source of calcium.",
    benefits: "Supports bone health as part of a balanced diet.",
    nutrients: "Calcium, protein, Vitamin D (if fortified).",
    servingInformation: "Drink plain, or use in cereal, coffee, or cooking." },
  { name: "Cheese", category: "Dairy", image: "/images/foods/cheese.jpg",
    description: "A dairy product available in many varieties and flavors.",
    benefits: "A concentrated source of calcium and protein.",
    nutrients: "Calcium, protein, fat.",
    servingInformation: "Use in moderate portions alongside vegetables and whole grains." },
  { name: "Paneer (Cottage Cheese)", category: "Dairy", image: "/images/foods/paneer-cottage-cheese.jpg",
    description: "A fresh, mild cheese widely used in South Asian cooking.",
    benefits: "A vegetarian-friendly protein and calcium source.",
    nutrients: "Protein, calcium.",
    servingInformation: "Add to curries, salads, or grill lightly as a snack." },

  // ---------------- Nuts & Seeds ----------------
  { name: "Almonds", category: "Nuts & Seeds", image: "/images/foods/almonds.jpg",
    description: "A crunchy tree nut that makes a satisfying, nutrient-dense snack.",
    benefits: "Healthy fats and fiber can help you feel fuller for longer.",
    nutrients: "Healthy fats, Vitamin E, magnesium, fiber.",
    servingInformation: "A small handful (about 20-25g) makes a sensible everyday portion." },
  { name: "Walnuts", category: "Nuts & Seeds", image: "/images/foods/walnuts.jpg",
    description: "A wrinkled tree nut with a distinctive rich, earthy flavor.",
    benefits: "One of the few nuts that provides plant-based omega-3 fats.",
    nutrients: "Healthy fats, omega-3s, protein.",
    servingInformation: "Eat as a snack, or sprinkle over oatmeal and salads." },
  { name: "Cashews", category: "Nuts & Seeds", image: "/images/foods/cashews.jpg",
    description: "A creamy, curved nut popular on its own or in cooking.",
    benefits: "Provides healthy fats along with everyday minerals.",
    nutrients: "Healthy fats, magnesium, zinc.",
    servingInformation: "Snack on a small handful, or use in curries and stir-fries." },
  { name: "Chia Seeds", category: "Nuts & Seeds", image: "/images/foods/chia-seeds.jpg",
    description: "Tiny seeds that swell up and turn gel-like when soaked in liquid.",
    benefits: "A good plant source of fiber and omega-3 fats.",
    nutrients: "Fiber, omega-3s, calcium.",
    servingInformation: "Soak in milk or water overnight, or sprinkle over yogurt." },
  { name: "Pumpkin Seeds", category: "Nuts & Seeds", image: "/images/foods/pumpkin-seeds.jpg",
    description: "Flat, green seeds with a mild, nutty flavor, often roasted.",
    benefits: "Provide plant protein along with everyday minerals like zinc.",
    nutrients: "Protein, magnesium, zinc.",
    servingInformation: "Roast lightly and eat as a snack, or top onto salads." },

  // ---------------- Beverages ----------------
  { name: "Green Tea", category: "Beverages", image: "/images/foods/green-tea.jpg",
    description: "A lightly processed tea known for its mild, grassy flavor.",
    benefits: "Contains antioxidants and is a lower-caffeine alternative to coffee.",
    nutrients: "Antioxidants (catechins), trace caffeine.",
    servingInformation: "Steep briefly in hot (not boiling) water; drink unsweetened." },
  { name: "Coconut Water", category: "Beverages", image: "/images/foods/coconut-water.jpg",
    description: "The natural liquid found inside young, green coconuts.",
    benefits: "A natural way to help replenish fluids and electrolytes.",
    nutrients: "Potassium, natural electrolytes, low sugar.",
    servingInformation: "Drink fresh and unsweetened, chilled." },
  { name: "Fresh Orange Juice", category: "Beverages", image: "/images/foods/fresh-orange-juice.jpg",
    description: "Juice pressed fresh from oranges, best consumed without added sugar.",
    benefits: "Provides Vitamin C, though whole fruit offers more fiber.",
    nutrients: "Vitamin C, natural sugars.",
    servingInformation: "Enjoy in moderation; whole fruit is a good complement." },
  { name: "Lemon Water", category: "Beverages", image: "/images/foods/lemon-water.jpg",
    description: "Plain water with fresh lemon juice, a simple everyday drink.",
    benefits: "An easy way to add flavor to water and support hydration.",
    nutrients: "Vitamin C (small amount), hydration.",
    servingInformation: "Squeeze fresh lemon into water; drink throughout the day." },

  // ---------------- Healthy Snacks ----------------
  { name: "Homemade Granola", category: "Healthy Snacks", image: "/images/foods/homemade-granola.jpg",
    description: "A mix of oats, nuts, and seeds, baked until crunchy.",
    benefits: "A wholesome snack when made with limited added sugar.",
    nutrients: "Fiber, healthy fats, protein.",
    servingInformation: "Enjoy with yogurt or milk, or as a plain handful." },
  { name: "Air-Popped Popcorn", category: "Healthy Snacks", image: "/images/foods/air-popped-popcorn.jpg",
    description: "A whole-grain snack that's naturally low in calories when air-popped.",
    benefits: "A satisfying, fiber-containing alternative to fried snacks.",
    nutrients: "Whole grain fiber.",
    servingInformation: "Pop without excess oil or butter; season lightly." },
  { name: "Hummus with Veggies", category: "Healthy Snacks", image: "/images/foods/hummus-with-veggies.jpg",
    description: "A chickpea-based dip served with fresh vegetable sticks.",
    benefits: "Combines plant protein and fiber in one easy snack.",
    nutrients: "Plant protein, fiber, healthy fats.",
    servingInformation: "Pair with carrot, cucumber, or bell pepper sticks." },
  { name: "Trail Mix", category: "Healthy Snacks", image: "/images/foods/trail-mix.jpg",
    description: "A mix of nuts, seeds, and dried fruit for an on-the-go snack.",
    benefits: "Combines healthy fats with natural sweetness from dried fruit.",
    nutrients: "Healthy fats, fiber, natural sugars.",
    servingInformation: "Portion into small handfuls to keep servings sensible." },

  // ---------------- Foods to Limit ----------------
  { name: "Sugary Soft Drinks", category: "Foods to Limit", image: "/images/foods/sugary-soft-drinks.jpg",
    description: "Carbonated drinks that are typically high in added sugar.",
    nutrients: "High in added sugar, minimal essential nutrients.",
    foodsToLimitNote: "Consume in moderation; water, plain milk, or unsweetened drinks are healthier everyday alternatives.",
    healthyAlternatives: "Sparkling water with fruit, unsweetened tea, plain water.",
    safetyNotes: "General food-awareness information only; individual needs may vary." },
  { name: "Deep Fried Snacks", category: "Foods to Limit", image: "/images/foods/deep-fried-snacks.jpg",
    description: "Foods cooked in large amounts of hot oil, often high in calories and fat.",
    nutrients: "High in calories and fat; low in fiber.",
    foodsToLimitNote: "Choose baked, grilled, or air-fried versions more often as a healthier alternative.",
    healthyAlternatives: "Baked or air-fried versions of the same snack.",
    safetyNotes: "General food-awareness information only; individual needs may vary." },
  { name: "Processed Meats", category: "Foods to Limit", image: "/images/foods/processed-meats.jpg",
    description: "Meats that have been salted, cured, smoked, or otherwise processed.",
    nutrients: "Often high in sodium and saturated fat.",
    foodsToLimitNote: "Limit intake; choose fresh, minimally processed protein sources more often.",
    healthyAlternatives: "Fresh poultry, fish, eggs, or plant-based proteins like lentils.",
    safetyNotes: "General food-awareness information only; individual needs may vary." },
  { name: "Sweet Pastries", category: "Foods to Limit", image: "/images/foods/sweet-pastries.jpg",
    description: "Baked treats typically high in refined flour, sugar, and fat.",
    nutrients: "High in added sugar and refined carbohydrates.",
    foodsToLimitNote: "Enjoy occasionally rather than daily; portion size matters.",
    healthyAlternatives: "Fresh fruit, or homemade baked goods with less added sugar.",
    safetyNotes: "General food-awareness information only; individual needs may vary." },
];

const contentPages = [
  {
    slug: "food-safety",
    title: "Food Safety & Hygiene",
    heroImage: "/images/content/food-safety-hero.jpg",
    intro: "Practical, everyday food hygiene, storage, handling, and contamination-prevention habits that keep meals safe from kitchen prep to leftovers.",
    sections: [
      {
        heading: "1. Food Hygiene & Handwashing",
        body: "Wash hands thoroughly with soap and clean running water for at least 20 seconds before handling food, after touching raw meat or eggs, after using the restroom, and after handling waste. Sanitize kitchen countertops, knives, and cutting boards between tasks.",
        image: "/images/content/food-safety-clean.jpg",
      },
      {
        heading: "2. Prevent Food Contamination (Separate Raw & Ready-to-Eat)",
        body: "Cross-contamination happens when bacteria transfer from raw poultry, meat, seafood, or unwashed produce onto ready-to-eat foods. Always use separate cutting boards and utensils for raw proteins and fresh vegetables, and store raw meats on the bottom shelf of the refrigerator in sealed containers so juices cannot drip.",
        image: "/images/content/food-safety-separate.jpg",
      },
      {
        heading: "3. Safe Food Handling & Cooking Temperatures",
        body: "Cook food thoroughly to kill harmful microorganisms. Poultry should reach 74°C (165°F), ground meats 71°C (160°F), and fish/whole cuts at least 63°C (145°F). Stir microwaved dishes midway so cold spots are eliminated.",
        image: "/images/content/food-safety-cook.jpg",
      },
      {
        heading: "4. Proper Food Storage & Temperature Control",
        body: "Keep your refrigerator at or below 4°C (40°F) and freezer at -18°C (0°F). Avoid leaving perishable cooked dishes in the temperature danger zone (4°C to 60°C / 40°F to 140°F) for more than 2 hours (or 1 hour in warm weather above 32°C).",
        image: "/images/content/food-safety-chill.jpg",
      },
      {
        heading: "5. Inspect Packaging & Expiry Dates",
        body: "Before purchasing or cooking packaged food, inspect seals and cans. Avoid bulging, dented, rusted, or leaking packaging, and never taste food to test whether it has spoiled.",
        image: "/images/content/food-safety-expiry.jpg",
      },
      {
        heading: "6. Wash Fruits & Vegetables Properly",
        body: "Rinse fresh fruits and vegetables under cool running water and scrub firm produce (such as melons, potatoes, and cucumbers) with a clean brush before peeling or slicing so surface dirt and microbes are not dragged inside by the knife.",
        image: "/images/content/food-safety-wash.jpg",
      },
      {
        heading: "7. Safe Serving & Utensil Hygiene",
        body: "Use clean serving plates and tongs for cooked dishes—never place grilled or cooked food back onto the same unwashed plate that held raw meat or marinades.",
        image: "/images/content/food-safety-serving.jpg",
      },
      {
        heading: "8. Safe Cooling & Reheating of Leftovers",
        body: "Divide large pots of hot food into shallow, covered containers so they chill quickly in the fridge. When reheating leftovers, heat them until steaming hot throughout (74°C / 165°F) and consume refrigerated leftovers within 3 to 4 days.",
        image: "/images/content/food-safety-reheat.jpg",
      },
    ],
  },
  {
    slug: "nutrition-guide",
    title: "Nutrition Guide",
    heroImage: "/images/content/nutrition-hero.jpg",
    intro: "A clear, balanced-diet framework explaining macronutrients, micronutrients, portion control, hydration, and sustainable daily eating habits.",
    sections: [
      {
        heading: "1. Build a Balanced Plate",
        body: "Aim to fill half of your plate with colorful non-starchy vegetables and fruit, one quarter with whole grains or starchy roots (brown rice, oats, whole wheat, quinoa), and one quarter with quality protein (lentils, beans, eggs, fish, poultry, tofu, or yogurt).",
        image: "/images/content/nutrition-plate.jpg",
      },
      {
        heading: "2. Understand Essential Nutrients (Macros & Micros)",
        body: "Complex carbohydrates provide steady brain and body fuel; protein supports tissue repair and satiety; unsaturated fats (nuts, seeds, olive oil, oily fish) support vitamin absorption; and vitamins and minerals (iron, calcium, potassium, Vitamins A, C, D, and B-complex) keep everyday bodily systems running smoothly.",
        image: "/images/content/nutrition-colors.jpg",
      },
      {
        heading: "3. Practice Sensible Portion Guidance",
        body: "Even nutritious foods work best in balanced portions. Using slightly smaller plates, serving snacks into a bowl instead of eating from large bags, and pausing halfway through a meal to check fullness help maintain steady energy without feeling overly full.",
        image: "/images/content/nutrition-portions.jpg",
      },
      {
        heading: "4. Prioritize Daily Hydration",
        body: "Water supports digestion, circulation, temperature regulation, and mental focus. Make plain water, infused lemon water, or unsweetened herbal/green tea your primary beverages instead of sugary drinks.",
        image: "/images/content/nutrition-water.jpg",
      },
      {
        heading: "5. Limit Added Sugar, Salt & Ultra-Processed Fats",
        body: "Keep added sugars, high-sodium sauces/snacks, and deep-fried foods occasional. Swap sweet pastries or sodas for fresh fruit, yogurt with berries, or sparkling water with citrus.",
        image: "/images/content/nutrition-sugar.jpg",
      },
      {
        heading: "6. Boost Dietary Fiber Every Day",
        body: "Dietary fiber from whole grains, legumes, vegetables, fruits, and chia/flax seeds supports smooth digestion, gut microbes, and steady blood-sugar curves while keeping you satisfied between meals.",
        image: "/images/content/nutrition-fiber.jpg",
      },
      {
        heading: "7. Build Consistent Meal Timing & Breakfast Habits",
        body: "Eating balanced meals at roughly consistent hours prevents extreme hunger swings that lead to impulse snacking. A breakfast combining fiber and protein—such as oats with milk and nuts or eggs with whole-grain toast—sets steady morning energy.",
        image: "/images/content/nutrition-breakfast.jpg",
      },
      {
        heading: "8. Plan Balanced Weekly Meals Ahead",
        body: "Prepping washed salad greens, soaking or batch-cooking lentils, and keeping healthy snacks visible makes nutritious eating the easiest choice on busy weekdays.",
        image: "/images/content/nutrition-plan.jpg",
      },
    ],
  },
  {
    slug: "label-reading",
    title: "Label Reading Guide",
    heroImage: "/images/content/label-hero.jpg",
    intro: "Step-by-step guidance on reading Nutrition Facts panels, ingredient lists, calories, sugars, fats, protein, % Daily Value, and expiry dates—with real examples.",
    sections: [
      {
        heading: "1. Always Start With Serving Size & Servings Per Container",
        body: "Every calorie and nutrient number on a label applies to ONE serving, not necessarily the whole package. If a bottle or snack pack lists 2 servings and you finish the whole item, double the calories, sugar, sodium, and fat listed.",
        image: "/images/content/label-serving.jpg",
      },
      {
        heading: "2. Evaluate Calories in Nutritional Context",
        body: "Calories measure energy per serving, not food quality by themselves. Compare calories alongside fiber, protein, and micronutrients—for example, 180 kcal from almonds gives protein, fiber, and healthy fats, whereas 180 kcal from soda is almost purely added sugar.",
        image: "/images/content/label-dv.jpg",
      },
      {
        heading: "3. Decode the Ingredient List (Order Matters)",
        body: "Ingredients are listed in descending order by weight. The first 3 ingredients make up the bulk of the food. Watch out for refined flours, hydrogenated oils, or sugars (syrup, dextrose, sucrose, fructose, maltose) appearing in the top three slots.",
        image: "/images/content/label-ingredients.jpg",
      },
      {
        heading: "4. Check Total Sugar vs. Added Sugar",
        body: "Natural sugars in plain milk or whole fruit come paired with nutrients and fiber, whereas 'Added Sugars' are syrups or sweeteners mixed in during processing. As a quick rule, 4 grams of sugar equals about 1 teaspoon—compare brands to pick lower added sugar.",
        image: "/images/content/label-sugar.jpg",
      },
      {
        heading: "5. Read Fat Quality (Saturated, Trans & Unsaturated)",
        body: "Look beyond 'Total Fat'. Choose foods low in saturated fat and aim for 0g trans fat (and avoid 'partially hydrogenated oil' in the ingredient list), while favoring unsaturated fats from nuts, seeds, avocados, and plant oils.",
        image: "/images/content/label-fats.jpg",
      },
      {
        heading: "6. Look for Protein, Fiber & Allergen Warnings",
        body: "Higher protein and dietary fiber (3g+ fiber per serving) help keep you full longer. Also check the bold 'Contains:' allergen statement (milk, eggs, peanuts, tree nuts, soy, wheat, fish, shellfish) if anyone in your household has food sensitivities.",
        image: "/images/content/label-allergens.jpg",
      },
      {
        heading: "7. Understand Expiry, Best-Before & Use-By Dates",
        body: "'Use By' or 'Expiry Date' refers to food safety on perishable items—do not consume after this date. 'Best Before' or 'Best By' indicates peak freshness and flavor for shelf-stable items like dry oats or pasta, provided packaging is intact.",
        image: "/images/content/label-fortified.jpg",
      },
      {
        heading: "8. Real Example: Comparing Two Breakfast Foods",
        body: "Compare Flavored Instant Cereal (Serving 30g: 120 kcal, 11g added sugar, 1g fiber, 2g protein, ingredients starting with Sugar & Corn Syrup) vs. Plain Rolled Oats (Serving 40g: 150 kcal, 0g added sugar, 4g fiber, 5g protein, single ingredient: 100% Whole Grain Oats). Reading the label quickly reveals the smarter everyday staple.",
        image: "/images/content/label-compare.jpg",
      },
    ],
  },
  {
    slug: "food-waste",
    title: "Food Waste Reduction",
    heroImage: "/images/content/waste-hero.jpg",
    intro: "Actionable kitchen habits, smart storage methods, FIFO organization, and creative leftover ideas that cut household food waste and save money.",
    sections: [
      {
        heading: "1. Plan Weekly Meals & Shop With a List",
        body: "Check your refrigerator and pantry before heading to the store. Planning 4–5 core meals and sticking to a shopping list prevents duplicate purchases and impulse buys that spoil before you cook them.",
        image: "/images/content/waste-plan.jpg",
      },
      {
        heading: "2. Use Smart Food Storage Methods",
        body: "Store leafy greens wrapped in a dry paper towel inside an airtight container; keep potatoes and onions in cool, dark, ventilated spots (not together, as onions speed up potato sprouting); and separate ethylene-producing fruits (bananas, apples, tomatoes) from sensitive vegetables.",
        image: "/images/content/waste-store.jpg",
      },
      {
        heading: "3. Apply the FIFO Rule (First In, First Out)",
        body: "Whenever you unpack groceries, move older milk cartons, yogurts, grains, and jars to the front of your fridge or pantry shelf and place newly bought items behind them so older foods are always used first.",
        image: "/images/content/waste-fifo.jpg",
      },
      {
        heading: "4. Transform Leftovers & Kitchen Scraps Creatively",
        body: "Turn leftover cooked rice into vegetable fried rice, blend softening berries into smoothies, roast wilting carrots and peppers for wraps or pasta sauces, and simmer clean vegetable peels and herb stems into flavorful homemade soup stock.",
        image: "/images/content/waste-leftovers.jpg",
      },
      {
        heading: "5. Understand Date Labels to Avoid Needless Tossing",
        body: "Distinguish safety dates ('Use By') from quality dates ('Best Before'). Unopened dry grains, lentils, spices, and canned foods often remain safe past a 'Best Before' date if stored cool and dry—check smell, texture, and packaging integrity.",
        image: "/images/content/waste-dates.jpg",
      },
      {
        heading: "6. Freeze Surplus Food Before It Spoils",
        body: "Your freezer acts as a pause button. Slice and freeze ripe bananas for smoothies, freeze extra bread slices in sealed bags, and portion batch-cooked soups or curries with date labels so nothing is forgotten.",
        image: "/images/content/waste-freeze.jpg",
      },
      {
        heading: "7. Serve Mindful Portions & Store Extra Promptly",
        body: "Serve smaller initial portions—family members can always go back for seconds, whereas food left on plates is harder to reuse. Pack untouched extra cooked dishes into labeled fridge containers within 2 hours.",
        image: "/images/content/waste-compost.jpg",
      },
      {
        heading: "8. Compost Scraps & Donate Surplus Packaged Food",
        body: "Compost fruit peels, coffee grounds, eggshells, and inedible trimmings to enrich garden soil instead of sending them to landfill. Unopened, non-perishable surplus items can be shared with local community food banks or neighbors.",
        image: "/images/content/waste-donate.jpg",
      },
    ],
  },
];

const ensureSeedData = async ({ reset = false } = {}) => {
  if (reset) {
    await User.deleteMany({});
    await Food.deleteMany({});
    await Content.deleteMany({});
  }

  const userCount = await User.countDocuments();
  if (userCount === 0) {
    const passwordHash = async (pw) => bcrypt.hash(pw, 10);
    await User.create([
      {
        name: "Admin",
        email: "admin@foodawareness.com",
        phone: "0000000000",
        password: await passwordHash("Admin@123"),
        role: "admin",
      },
      {
        name: "Priya",
        email: "priya.adviser@foodawareness.com",
        phone: "9000000001",
        password: await passwordHash("Adviser@123"),
        role: "adviser",
        qualification: "B.Sc. Food Science",
        specialization: "General Food Awareness",
        experience: "4 years",
        bio: "Helps people build simple, sustainable everyday eating habits.",
        availability: "available",
      },
      {
        name: "Arun",
        email: "arun.adviser@foodawareness.com",
        phone: "9000000002",
        password: await passwordHash("Adviser@123"),
        role: "adviser",
        qualification: "Diploma in Nutrition Awareness",
        specialization: "Healthy Food Planning",
        experience: "3 years",
        bio: "Focuses on practical meal planning for busy schedules.",
        availability: "available",
      },
      {
        name: "Demo User",
        email: "user@foodawareness.com",
        phone: "9000000003",
        password: await passwordHash("User@123"),
        role: "user",
      },
    ]);
    console.log("Seeded default users (Admin, 2 Advisers, Demo User)");
  }

  const foodCount = await Food.countDocuments();
  if (foodCount === 0) {
    await Food.insertMany(foods);
    console.log(`Seeded ${foods.length} food items`);
  } else if (!reset) {
    // Upgrade any legacy Unsplash URLs on seeded foods to verified local /images/foods/... paths
    for (const f of foods) {
      await Food.updateMany(
        { name: f.name, image: { $regex: /^https:\/\/images\.unsplash\.com\// } },
        { $set: { image: f.image } }
      );
    }
  }

  const contentCount = await Content.countDocuments();
  if (contentCount < contentPages.length) {
    for (const page of contentPages) {
      await Content.findOneAndUpdate({ slug: page.slug }, page, { upsert: true, new: true });
    }
    console.log(`Seeded ${contentPages.length} educational content pages`);
  } else if (!reset) {
    // Upgrade any legacy Unsplash-backed content pages to local images & complete sections
    for (const page of contentPages) {
      const existing = await Content.findOne({ slug: page.slug }).lean();
      if (existing && String(existing.heroImage || "").startsWith("https://images.unsplash.com/")) {
        await Content.findOneAndUpdate({ slug: page.slug }, page, { new: true });
      }
    }
  }
};

module.exports = { foods, contentPages, ensureSeedData };
