import { food } from "./helpers";

/** Additional restaurant chains and packaged branded products. */
export const BRANDED_FOODS_EXTRA = [
  // McDonald's
  food("McDonald's McDouble", 400, "1 sandwich", 22, 33, 20, {
    aliases: ["mcdouble", "mcdonalds mcdouble"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 920,
  }),
  food("McDonald's Filet-O-Fish", 390, "1 sandwich", 16, 39, 19, {
    aliases: ["filet o fish", "mcdonalds filet o fish", "fish sandwich mcdonalds"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 560,
  }),
  food("McDonald's McRib", 480, "1 sandwich", 22, 45, 22, {
    aliases: ["mcrib", "mcdonalds mcrib"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 980,
  }),
  food("McDonald's 6 Piece McNuggets", 250, "6 pieces", 14, 15, 15, {
    aliases: ["6 piece mcnuggets", "mcdonalds 6 nuggets"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 540,
  }),
  food("McDonald's Hotcakes", 580, "3 hotcakes with syrup", 9, 102, 16, {
    aliases: ["mcdonalds pancakes", "mcdonalds hotcakes"],
    branded: true, brand: "mcdonalds", category: "fast food", sugar: 45, sodium: 580,
  }),
  food("McDonald's Sausage Burrito", 310, "1 burrito", 13, 26, 17, {
    aliases: ["mcdonalds breakfast burrito", "sausage burrito mcdonalds"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 780,
  }),

  // Chipotle
  food("Chipotle Sofritas Bowl", 595, "1 bowl", 22, 68, 22, {
    aliases: ["chipotle sofritas", "sofritas bowl"],
    branded: true, brand: "chipotle", category: "fast food", fiber: 14, sodium: 1350,
  }),
  food("Chipotle Barbacoa Burrito", 1040, "1 burrito", 58, 96, 42, {
    aliases: ["chipotle barbacoa", "barbacoa burrito"],
    branded: true, brand: "chipotle", category: "fast food", sodium: 2080,
  }),
  food("Chipotle Chips", 540, "1 order", 7, 68, 27, {
    aliases: ["chipotle tortilla chips", "chipotle chips only"],
    branded: true, brand: "chipotle", category: "fast food", sodium: 390,
  }),
  food("Chipotle Queso", 120, "2 oz", 4, 4, 9, {
    aliases: ["chipotle queso side", "chipotle cheese dip"],
    branded: true, brand: "chipotle", category: "fast food", sodium: 280,
  }),

  // Starbucks
  food("Starbucks Pink Drink", 140, "16 oz", 1, 27, 2.5, {
    aliases: ["pink drink", "starbucks strawberry acai"],
    branded: true, brand: "starbucks", category: "beverage", sugar: 24,
  }),
  food("Starbucks Iced White Mocha", 420, "16 oz", 10, 54, 18, {
    aliases: ["starbucks white mocha", "iced white mocha"],
    branded: true, brand: "starbucks", category: "beverage", sugar: 49,
  }),
  food("Starbucks Impossible Breakfast Sandwich", 420, "1 sandwich", 21, 36, 22, {
    aliases: ["starbucks impossible sandwich", "impossible breakfast sandwich starbucks"],
    branded: true, brand: "starbucks", category: "fast food", sodium: 840,
  }),
  food("Starbucks Blueberry Muffin", 360, "1 muffin", 6, 53, 14, {
    aliases: ["starbucks muffin", "starbucks blueberry muffin"],
    branded: true, brand: "starbucks", category: "snack", sugar: 30,
  }),
  food("Starbucks Vanilla Sweet Cream Cold Brew", 110, "16 oz", 1, 14, 5, {
    aliases: ["starbucks cold brew", "vanilla sweet cream cold brew"],
    branded: true, brand: "starbucks", category: "beverage", sugar: 14,
  }),
  food("Starbucks Egg Bites", 170, "2 bites", 12, 2, 13, {
    aliases: ["starbucks sous vide egg bites", "bacon gruyere egg bites"],
    branded: true, brand: "starbucks", category: "fast food", sodium: 480,
  }),
  food("Starbucks Grande Chai Tea Latte", 240, "16 oz", 8, 42, 4, {
    aliases: ["starbucks chai latte", "chai tea latte starbucks"],
    branded: true, brand: "starbucks", category: "beverage", sugar: 38,
  }),

  // Subway
  food("Subway 6\" Meatball Marinara", 480, "1 sub", 23, 61, 18, {
    aliases: ["subway meatball sub", "meatball marinara subway"],
    branded: true, brand: "subway", category: "fast food", sodium: 1160,
  }),
  food("Subway 6\" Steak and Cheese", 380, "1 sub", 26, 44, 10, {
    aliases: ["subway steak and cheese", "steak and cheese subway"],
    branded: true, brand: "subway", category: "fast food", sodium: 1020,
  }),
  food("Subway 6\" Chipotle Southwest", 430, "1 sub", 24, 47, 16, {
    aliases: ["subway chipotle southwest", "chipotle southwest steak subway"],
    branded: true, brand: "subway", category: "fast food", sodium: 1180,
  }),
  food("Subway Chocolate Chip Cookie", 210, "1 cookie", 3, 30, 10, {
    aliases: ["subway cookie", "subway chocolate chip cookie"],
    branded: true, brand: "subway", category: "snack", sugar: 18,
  }),

  // Taco Bell
  food("Taco Bell Doritos Locos Taco", 170, "1 taco", 8, 13, 10, {
    aliases: ["doritos locos taco", "locos taco", "taco bell locos taco"],
    branded: true, brand: "taco bell", category: "fast food", sodium: 350,
  }),
  food("Taco Bell Baja Blast", 220, "20 oz", 0, 58, 0, {
    aliases: ["baja blast", "taco bell baja blast freeze"],
    branded: true, brand: "taco bell", category: "beverage", sugar: 58,
  }),
  food("Taco Bell Soft Taco", 180, "1 taco", 9, 17, 9, {
    aliases: ["taco bell soft taco", "soft taco supreme"],
    branded: true, brand: "taco bell", category: "fast food", sodium: 490,
  }),
  food("Taco Bell Cheesy Gordita Crunch", 500, "1 item", 20, 41, 28, {
    aliases: ["cheesy gordita crunch", "gordita crunch taco bell"],
    branded: true, brand: "taco bell", category: "fast food", sodium: 1010,
  }),

  // Chick-fil-A
  food("Chick-fil-A 8 Count Grilled Nuggets", 130, "8 pieces", 25, 3, 3, {
    aliases: ["chick fil a grilled nuggets", "cfa grilled nuggets"],
    branded: true, brand: "chick fil a", category: "fast food", sodium: 440,
  }),
  food("Chick-fil-A Chicken Minis", 360, "4 minis", 20, 41, 13, {
    aliases: ["chick fil a minis", "chicken minis chick fil a"],
    branded: true, brand: "chick fil a", category: "fast food", sodium: 980,
  }),
  food("Chick-fil-A Frosted Lemonade", 330, "1 medium", 6, 67, 6, {
    aliases: ["chick fil a frosted lemonade", "cfa frosted lemonade"],
    branded: true, brand: "chick fil a", category: "beverage", sugar: 62,
  }),
  food("Chick-fil-A Chick-n-Strips", 360, "4 strips", 40, 18, 15, {
    aliases: ["chick fil a strips", "chick n strips", "cfa strips"],
    branded: true, brand: "chick fil a", category: "fast food", sodium: 1280,
  }),

  // Wendy's
  food("Wendy's Baconator", 960, "1 sandwich", 57, 38, 62, {
    aliases: ["baconator", "wendys baconator"],
    branded: true, brand: "wendys", category: "fast food", sodium: 1520,
  }),
  food("Wendy's Jr. Bacon Cheeseburger", 380, "1 sandwich", 19, 26, 22, {
    aliases: ["jr bacon cheeseburger", "wendys jr bacon cheeseburger"],
    branded: true, brand: "wendys", category: "fast food", sodium: 780,
  }),
  food("Wendy's Chili", 240, "1 small", 17, 19, 8, {
    aliases: ["wendys chili", "small chili wendys"],
    branded: true, brand: "wendys", category: "fast food", fiber: 4, sodium: 820,
  }),
  food("Wendy's Pretzel Bacon Pub", 680, "1 sandwich", 34, 48, 38, {
    aliases: ["wendys pretzel bacon pub", "pretzel pub wendys"],
    branded: true, brand: "wendys", category: "fast food", sodium: 1380,
  }),

  // Burger King
  food("Burger King Impossible Whopper", 630, "1 sandwich", 25, 58, 34, {
    aliases: ["impossible whopper", "bk impossible whopper"],
    branded: true, brand: "burger king", category: "fast food", sodium: 1080,
  }),
  food("Burger King Original Chicken Sandwich", 660, "1 sandwich", 24, 54, 38, {
    aliases: ["burger king chicken sandwich", "bk original chicken sandwich"],
    branded: true, brand: "burger king", category: "fast food", sodium: 1280,
  }),
  food("Burger King Onion Rings", 320, "1 medium", 4, 38, 17, {
    aliases: ["bk onion rings", "burger king onion rings"],
    branded: true, brand: "burger king", category: "fast food", sodium: 480,
  }),
  food("Burger King Hershey Pie", 310, "1 slice", 4, 35, 18, {
    aliases: ["bk hershey pie", "burger king chocolate pie"],
    branded: true, brand: "burger king", category: "snack", sugar: 24,
  }),

  // In-N-Out
  food("In-N-Out Double-Double", 670, "1 burger", 37, 39, 41, {
    aliases: ["double double", "in n out double double", "innout double double"],
    branded: true, brand: "in n out", category: "fast food", sodium: 1440,
  }),
  food("In-N-Out Animal Style Burger", 480, "1 burger", 22, 39, 27, {
    aliases: ["animal style burger", "in n out animal style", "innout animal style"],
    branded: true, brand: "in n out", category: "fast food", sodium: 1040,
  }),
  food("In-N-Out Protein Style Burger", 330, "1 burger", 18, 11, 25, {
    aliases: ["protein style burger", "in n out lettuce wrap", "innout protein style"],
    branded: true, brand: "in n out", category: "fast food", sodium: 730,
  }),
  food("In-N-Out Animal Style Fries", 750, "1 order", 9, 60, 52, {
    aliases: ["animal style fries", "in n out animal fries", "innout animal fries"],
    branded: true, brand: "in n out", category: "fast food", sodium: 560,
  }),
  food("In-N-Out Neapolitan Shake", 810, "1 shake", 16, 107, 34, {
    aliases: ["neapolitan shake", "in n out shake", "innout shake"],
    branded: true, brand: "in n out", category: "fast food", sugar: 88,
  }),
  food("In-N-Out 3x3 Burger", 730, "1 burger", 48, 39, 48, {
    aliases: ["3x3 burger", "in n out 3x3", "innout 3x3"],
    branded: true, brand: "in n out", category: "fast food", sodium: 1680,
  }),

  // Jersey Mike's
  food("Jersey Mike's #13 Original Italian", 820, "1 regular", 38, 68, 48, {
    aliases: ["jersey mikes italian", "original italian sub jersey mikes", "number 13 jersey mikes"],
    branded: true, brand: "jersey mikes", category: "fast food", sodium: 2140,
  }),
  food("Jersey Mike's #8 Club Sub", 680, "1 regular", 42, 52, 32, {
    aliases: ["jersey mikes club sub", "club sub jersey mikes", "number 8 jersey mikes"],
    branded: true, brand: "jersey mikes", category: "fast food", sodium: 1680,
  }),
  food("Jersey Mike's #9 Club Supreme", 720, "1 regular", 44, 54, 34, {
    aliases: ["jersey mikes club supreme", "club supreme jersey mikes"],
    branded: true, brand: "jersey mikes", category: "fast food", sodium: 1720,
  }),
  food("Jersey Mike's Turkey Mike's Way", 560, "1 regular", 36, 48, 22, {
    aliases: ["jersey mikes turkey", "turkey sub jersey mikes", "mikes way turkey"],
    branded: true, brand: "jersey mikes", category: "fast food", sodium: 1420,
  }),

  // Olive Garden
  food("Olive Garden Fettuccine Alfredo", 1010, "1 dinner portion", 30, 86, 52, {
    aliases: ["olive garden alfredo", "fettuccine alfredo olive garden"],
    branded: true, brand: "olive garden", category: "fast food", sodium: 1480,
  }),
  food("Olive Garden Chicken Parmigiana", 1060, "1 entree", 63, 86, 48, {
    aliases: ["olive garden chicken parm", "chicken parmigiana olive garden"],
    branded: true, brand: "olive garden", category: "fast food", sodium: 2280,
  }),
  food("Olive Garden Breadstick", 140, "1 breadstick", 4, 25, 2, {
    aliases: ["olive garden breadsticks", "olive garden bread stick"],
    branded: true, brand: "olive garden", category: "fast food", sodium: 370,
  }),
  food("Olive Garden Tour of Italy", 1450, "1 entree", 74, 96, 74, {
    aliases: ["tour of italy olive garden", "olive garden tour"],
    branded: true, brand: "olive garden", category: "fast food", sodium: 3120,
  }),
  food("Olive Garden House Salad", 150, "1 serving", 3, 13, 9, {
    aliases: ["olive garden salad", "olive garden side salad"],
    branded: true, brand: "olive garden", category: "fast food", sodium: 760,
  }),

  // Raising Cane's
  food("Raising Cane's Box Combo", 1250, "1 combo", 58, 120, 68, {
    aliases: ["canes box combo", "raising canes box combo", "canes combo"],
    branded: true, brand: "raising canes", category: "fast food", sodium: 2420,
  }),
  food("Raising Cane's 3 Finger Combo", 1060, "1 combo", 40, 106, 56, {
    aliases: ["canes 3 finger combo", "raising canes 3 finger"],
    branded: true, brand: "raising canes", category: "fast food", sodium: 1980,
  }),
  food("Raising Cane's Caniac Combo", 1790, "1 combo", 78, 164, 98, {
    aliases: ["caniac combo", "raising canes caniac", "canes caniac"],
    branded: true, brand: "raising canes", category: "fast food", sodium: 3480,
  }),
  food("Raising Cane's Texas Toast", 150, "1 slice", 4, 22, 5, {
    aliases: ["canes texas toast", "raising canes toast"],
    branded: true, brand: "raising canes", category: "fast food", sodium: 320,
  }),

  // Popeyes
  food("Popeyes Chicken Sandwich", 700, "1 sandwich", 28, 50, 42, {
    aliases: ["popeyes sandwich", "popeyes chicken sandwich classic"],
    branded: true, brand: "popeyes", category: "fast food", sodium: 1440,
  }),
  food("Popeyes Spicy Chicken Sandwich", 700, "1 sandwich", 28, 50, 42, {
    aliases: ["popeyes spicy sandwich", "spicy chicken sandwich popeyes"],
    branded: true, brand: "popeyes", category: "fast food", sodium: 1470,
  }),
  food("Popeyes Red Beans and Rice", 230, "1 regular", 8, 22, 12, {
    aliases: ["popeyes red beans", "red beans and rice popeyes"],
    branded: true, brand: "popeyes", category: "fast food", fiber: 4, sodium: 820,
  }),
  food("Popeyes Biscuit", 260, "1 biscuit", 4, 26, 15, {
    aliases: ["popeyes biscuit", "popeyes buttermilk biscuit"],
    branded: true, brand: "popeyes", category: "fast food", sodium: 640,
  }),
  food("Popeyes 3 Piece Tenders", 340, "3 tenders", 28, 18, 16, {
    aliases: ["popeyes tenders", "popeyes chicken tenders", "blackened tenders popeyes"],
    branded: true, brand: "popeyes", category: "fast food", sodium: 1180,
  }),

  // KFC
  food("KFC Original Recipe 2 Piece", 510, "2 pieces", 34, 18, 32, {
    aliases: ["kfc 2 piece", "kfc original recipe", "kfc chicken 2 piece"],
    branded: true, brand: "kfc", category: "fast food", sodium: 1380,
  }),
  food("KFC Extra Crispy Tenders", 390, "3 tenders", 24, 22, 22, {
    aliases: ["kfc tenders", "kfc chicken tenders", "extra crispy tenders kfc"],
    branded: true, brand: "kfc", category: "fast food", sodium: 980,
  }),
  food("KFC Famous Bowl", 740, "1 bowl", 26, 76, 36, {
    aliases: ["kfc bowl", "famous bowl kfc"],
    branded: true, brand: "kfc", category: "fast food", sodium: 2160,
  }),
  food("KFC Mashed Potatoes and Gravy", 130, "1 individual", 2, 18, 5, {
    aliases: ["kfc mashed potatoes", "mashed potatoes kfc"],
    branded: true, brand: "kfc", category: "fast food", sodium: 520,
  }),
  food("KFC Coleslaw", 170, "1 individual", 1, 14, 12, {
    aliases: ["kfc cole slaw", "coleslaw kfc"],
    branded: true, brand: "kfc", category: "fast food", sugar: 10, sodium: 290,
  }),

  // Pizza Hut
  food("Pizza Hut Personal Pan Pepperoni", 620, "1 pizza", 26, 68, 28, {
    aliases: ["pizza hut personal pan", "personal pan pizza pizza hut"],
    branded: true, brand: "pizza hut", category: "fast food", sodium: 1380,
  }),
  food("Pizza Hut Stuffed Crust Pepperoni Slice", 360, "1 slice", 16, 36, 17, {
    aliases: ["pizza hut stuffed crust", "stuffed crust slice pizza hut"],
    branded: true, brand: "pizza hut", category: "fast food", sodium: 780,
  }),
  food("Pizza Hut Breadsticks", 140, "1 stick", 4, 22, 3.5, {
    aliases: ["pizza hut breadstick", "pizza hut bread sticks"],
    branded: true, brand: "pizza hut", category: "fast food", sodium: 220,
  }),
  food("Pizza Hut Wing Street Wings", 220, "6 bone-in", 19, 6, 14, {
    aliases: ["pizza hut wings", "wing street wings", "pizza hut bone in wings"],
    branded: true, brand: "pizza hut", category: "fast food", sodium: 680,
  }),

  // Little Caesars
  food("Little Caesars Hot-N-Ready Pepperoni", 280, "1 slice", 14, 32, 11, {
    aliases: ["little caesars pepperoni", "hot n ready pepperoni", "little caesars pizza slice"],
    branded: true, brand: "little caesars", category: "fast food", sodium: 560,
  }),
  food("Little Caesars Crazy Bread", 100, "1 stick", 3, 15, 3, {
    aliases: ["crazy bread", "little caesars bread", "little caesars crazy bread sticks"],
    branded: true, brand: "little caesars", category: "fast food", sodium: 170,
  }),
  food("Little Caesars Detroit Style Pepperoni Slice", 320, "1 slice", 15, 34, 14, {
    aliases: ["little caesars detroit style", "detroit style pizza little caesars"],
    branded: true, brand: "little caesars", category: "fast food", sodium: 620,
  }),

  // Costco food court
  food("Costco Food Court Hot Dog", 570, "1 combo with soda", 18, 46, 34, {
    aliases: ["costco hot dog", "costco hot dog combo", "food court hot dog costco"],
    branded: true, brand: "costco", category: "fast food", sodium: 1680,
  }),
  food("Costco Chicken Bake", 770, "1 bake", 36, 68, 38, {
    aliases: ["costco chicken bake", "food court chicken bake"],
    branded: true, brand: "costco", category: "fast food", sodium: 1980,
  }),
  food("Costco Pizza Slice", 700, "1 slice", 44, 70, 28, {
    aliases: ["costco pizza", "costco food court pizza", "costco pepperoni slice"],
    branded: true, brand: "costco", category: "fast food", sodium: 1480,
  }),
  food("Costco Churro", 530, "1 churro", 6, 78, 22, {
    aliases: ["costco churro", "food court churro costco"],
    branded: true, brand: "costco", category: "snack", sugar: 42,
  }),
  food("Costco Acai Bowl", 330, "1 bowl", 3, 58, 9, {
    aliases: ["costco acai bowl", "costco berry bowl"],
    branded: true, brand: "costco", category: "fast food", sugar: 38,
  }),

  // Trader Joe's
  food("Trader Joe's Mandarin Orange Chicken", 320, "1 cup", 16, 28, 16, {
    aliases: ["trader joes orange chicken", "tj mandarin orange chicken", "trader joes frozen orange chicken"],
    branded: true, brand: "trader joes", category: "meal", sodium: 620, sugar: 12,
  }),
  food("Trader Joe's Cauliflower Gnocchi", 140, "1 cup", 2, 22, 4, {
    aliases: ["trader joes gnocchi", "tj cauliflower gnocchi"],
    branded: true, brand: "trader joes", category: "meal", fiber: 2, sodium: 460,
  }),
  food("Trader Joe's Hold the Cone", 320, "1 pint", 4, 36, 18, {
    aliases: ["trader joes hold the cone", "tj ice cream pint"],
    branded: true, brand: "trader joes", category: "snack", sugar: 28,
  }),
  food("Trader Joe's Cookie Butter", 90, "1 tbsp", 0.5, 12, 4.5, {
    aliases: ["trader joes speculoos", "tj cookie butter", "speculoos cookie butter"],
    branded: true, brand: "trader joes", category: "snack", sugar: 8,
  }),
  food("Trader Joe's Reduced Guilt Ice Cream", 120, "1/2 cup", 3, 20, 3, {
    aliases: ["trader joes light ice cream", "tj reduced guilt ice cream"],
    branded: true, brand: "trader joes", category: "snack", sugar: 14,
  }),
  food("Trader Joe's Chicken Tikka Masala", 360, "1 tray", 18, 32, 16, {
    aliases: ["trader joes tikka masala", "tj chicken tikka masala"],
    branded: true, brand: "trader joes", category: "meal", sodium: 780,
  }),
  food("Trader Joe's Joe's O's Cereal", 120, "1 cup", 2, 26, 1, {
    aliases: ["trader joes cereal", "joes os", "tj joes os"],
    branded: true, brand: "trader joes", category: "grain", sugar: 12, fiber: 2,
  }),

  // Yoplait
  food("Yoplait Original Strawberry Yogurt", 150, "1 cup", 6, 26, 2, {
    aliases: ["yoplait yogurt", "yoplait strawberry", "yoplait original"],
    branded: true, brand: "yoplait", category: "dairy", sugar: 22,
  }),
  food("Yoplait Go-Gurt", 70, "1 tube", 2, 13, 0.5, {
    aliases: ["go gurt", "gogurt", "yoplait gogurt"],
    branded: true, brand: "yoplait", category: "dairy", sugar: 10,
  }),

  // Oikos
  food("Oikos Triple Zero Vanilla", 120, "1 container", 15, 14, 0, {
    aliases: ["oikos triple zero", "oikos yogurt", "dannon oikos triple zero"],
    branded: true, brand: "oikos", category: "dairy", sugar: 6, fiber: 6,
  }),
  food("Oikos Pro Fuel Shake", 200, "1 bottle", 25, 10, 5, {
    aliases: ["oikos pro", "oikos protein shake", "oikos pro fuel"],
    branded: true, brand: "oikos", category: "protein", sugar: 4,
  }),

  // Halo Top
  food("Halo Top Vanilla Bean", 280, "1/2 pint", 20, 56, 8, {
    aliases: ["halo top vanilla", "halo top ice cream vanilla"],
    branded: true, brand: "halo top", category: "snack", sugar: 28, fiber: 12,
  }),
  food("Halo Top Chocolate Chip Cookie Dough", 360, "1 pint", 20, 68, 10, {
    aliases: ["halo top cookie dough", "halo top chocolate chip cookie dough pint"],
    branded: true, brand: "halo top", category: "snack", sugar: 32, fiber: 14,
  }),
];
