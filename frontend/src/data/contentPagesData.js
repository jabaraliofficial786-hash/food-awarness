// Built-in complete content & structured reference guides for all 4 educational pages.
// Used alongside /api/content/:slug so every page always renders rich, complete content.
export const CONTENT_PAGES_FALLBACK = {
  "food-safety": {
    slug: "food-safety",
    title: "Food Safety & Hygiene",
    heroImage: "/images/content/food-safety-hero.jpg",
    intro: "Practical, everyday food hygiene, storage, handling, and contamination-prevention habits that keep meals safe from kitchen prep to leftovers.",
    highlights: [
      { title: "Food Hygiene", desc: "Wash hands 20+ sec with soap and sanitize knives, boards, and counters." },
      { title: "Prevent Contamination", desc: "Keep raw meat, poultry, and seafood separate from ready-to-eat foods." },
      { title: "Safe Storage", desc: "Keep fridge <= 4°C (40°F) and freezer <= -18°C (0°F)." },
      { title: "Safe Handling", desc: "Cook thoroughly and refrigerate cooked dishes within 2 hours." },
    ],
    referenceTitle: "Safe Food Storage & Cooking Temperature Quick Guide",
    referenceRows: [
      { item: "Refrigerator Storage", target: "4°C (40°F) or below", note: "Slows bacterial growth; store raw meat on bottom shelf." },
      { item: "Freezer Storage", target: "-18°C (0°F) or below", note: "Stops bacterial growth; label and date frozen portions." },
      { item: "Temperature Danger Zone", target: "4°C – 60°C (40°F – 140°F)", note: "Never leave perishable food out > 2 hours (1 hr in hot weather)." },
      { item: "Poultry & Reheated Leftovers", target: "74°C (165°F)", note: "Cook and reheat until steaming hot all the way through." },
      { item: "Ground Meats & Egg Dishes", target: "71°C (160°F)", note: "Ensure no pink center in ground meat; cook eggs until firm." },
      { item: "Fish & Whole Meat Cuts", target: "63°C (145°F)", note: "Fish should flake easily; allow whole cuts to rest 3 minutes." },
    ],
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

  "nutrition-guide": {
    slug: "nutrition-guide",
    title: "Nutrition Guide",
    heroImage: "/images/content/nutrition-hero.jpg",
    intro: "A clear, balanced-diet framework explaining macronutrients, micronutrients, portion control, hydration, and sustainable daily eating habits.",
    highlights: [
      { title: "50% Produce Plate", desc: "Fill half your plate with colorful vegetables and whole fruits." },
      { title: "25% Whole Grains", desc: "Choose brown rice, oats, whole wheat, millet, or quinoa." },
      { title: "25% Quality Protein", desc: "Include lentils, beans, eggs, fish, poultry, tofu, or dairy." },
      { title: "Daily Hydration", desc: "Make plain water and unsweetened drinks your go-to choice." },
    ],
    referenceTitle: "Essential Nutrients & Everyday Food Sources",
    referenceRows: [
      { item: "Complex Carbohydrates", target: "Steady energy & brain fuel", note: "Oats, brown rice, whole wheat bread, barley, potatoes." },
      { item: "Proteins", target: "Muscle, tissue & fullness", note: "Lentils, chickpeas, eggs, fish, poultry, tofu, yogurt, paneer." },
      { item: "Healthy Unsaturated Fats", target: "Vitamin absorption & cell health", note: "Almonds, walnuts, chia seeds, pumpkin seeds, olive oil, salmon." },
      { item: "Dietary Fiber", target: "Digestion & gut wellness", note: "Vegetables, whole fruits with skin, legumes, oats, bran." },
      { item: "Vitamins & Minerals", target: "Immunity, bones & metabolism", note: "Citrus (Vit C), carrots/spinach (Vit A/Iron), milk/yogurt (Calcium)." },
      { item: "Water & Electrolytes", target: "Hydration & temperature balance", note: "Plain water, lemon water, coconut water, water-rich produce." },
    ],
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

  "label-reading": {
    slug: "label-reading",
    title: "Label Reading Guide",
    heroImage: "/images/content/label-hero.jpg",
    intro: "Step-by-step guidance on reading Nutrition Facts panels, ingredient lists, calories, sugars, fats, protein, % Daily Value, and expiry dates—with real examples.",
    highlights: [
      { title: "Serving Size First", desc: "Check servings per pack—if you eat 2 servings, double every number." },
      { title: "5% / 20% DV Rule", desc: "5% DV or less is low (limit sugar/sodium); 20%+ is high (aim for fiber)." },
      { title: "Top 3 Ingredients", desc: "Ingredients are listed by weight; watch for sugar or refined flour first." },
      { title: "Use By vs Best Before", desc: "Use By is safety for perishables; Best Before is peak quality." },
    ],
    labelExamples: [
      {
        title: "Example 1: Breakfast Grain Comparison",
        better: {
          name: "Plain Rolled Oats (40g serving)",
          calories: "150 kcal",
          sugar: "0g Added Sugar",
          fat: "3g (0.5g Saturated, 0g Trans)",
          protein: "5g Protein · 4g Fiber",
          ingredients: "100% Whole Grain Rolled Oats",
          verdict: "Whole-grain staple with fiber and protein, no added sugar.",
        },
        limit: {
          name: "Flavored Instant Cereal (30g serving)",
          calories: "120 kcal (240 kcal if eating 2 bowls)",
          sugar: "11g Added Sugar (~2.7 tsp)",
          fat: "1.5g (0.5g Saturated)",
          protein: "2g Protein · 1g Fiber",
          ingredients: "Milled Corn, Sugar, Corn Syrup, Salt, Artificial Flavor",
          verdict: "Sugar appears in the top 3 ingredients with minimal fiber.",
        },
      },
      {
        title: "Example 2: Dairy Snack Comparison",
        better: {
          name: "Plain Yogurt (150g cup)",
          calories: "95 kcal",
          sugar: "5g Natural Milk Sugar (0g Added Sugar)",
          fat: "3g (1.8g Saturated, 0g Trans)",
          protein: "8g Protein · Live Cultures",
          ingredients: "Pasteurized Milk, Live Yogurt Cultures",
          verdict: "Simple two-ingredient list with higher protein and zero added sugar.",
        },
        limit: {
          name: "Sweetened Fruit Yogurt Cup (150g cup)",
          calories: "165 kcal",
          sugar: "21g Total (16g Added Sugar = ~4 tsp)",
          fat: "3.5g (2.2g Saturated)",
          protein: "5g Protein",
          ingredients: "Milk, Sugar, Fruit Puree Concentrate, Modified Starch, Flavoring",
          verdict: "High added sugar per cup; sweeten plain yogurt with fresh fruit instead.",
        },
      },
    ],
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

  "food-waste": {
    slug: "food-waste",
    title: "Food Waste Reduction",
    heroImage: "/images/content/waste-hero.jpg",
    intro: "Actionable kitchen habits, smart storage methods, FIFO organization, and creative leftover ideas that cut household food waste and save money.",
    highlights: [
      { title: "Plan & Shop Smart", desc: "Audit fridge and pantry first; buy only what fits your weekly plan." },
      { title: "Proper Storage", desc: "Use airtight containers, crisper drawers, and keep onions away from potatoes." },
      { title: "FIFO Pantry Rule", desc: "Move older items to the front so they get eaten before newer ones." },
      { title: "Freeze & Reuse", desc: "Freeze ripe fruit, bread, and batch meals; turn scraps into stock or compost." },
    ],
    referenceTitle: "Smart Food Storage & Shelf-Life Extension Guide",
    referenceRows: [
      { item: "Leafy Greens & Herbs", target: "Crisper drawer with paper towel", note: "Absorbs excess moisture and prevents wilting for 5–7+ days." },
      { item: "Potatoes, Onions & Garlic", target: "Cool, dark, dry pantry", note: "Store potatoes and onions separately so gases don't speed spoilage." },
      { item: "Ripe Bananas, Bread & Berries", target: "Freezer in sealed bags", note: "Slice bananas or extra bread before freezing for instant smoothies/toast." },
      { item: "Cooked Rice, Lentils & Soups", target: "Shallow fridge container (3–4 days)", note: "Label with date; freeze extra portions for up to 2–3 months." },
      { item: "Dry Grains, Oats & Pulses", target: "Airtight glass or food-grade jars", note: "Keeps pests and humidity out; rotate older stock to the front (FIFO)." },
      { item: "Clean Peels, Cores & Grounds", target: "Broth pot or compost bin", note: "Simmer clean veggie trimmings into broth or compost inedible scraps." },
    ],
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
};
