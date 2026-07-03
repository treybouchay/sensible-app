import { food } from "./helpers";

/** Restaurant chains and packaged branded products. */
export const BRANDED_FOODS = [
  // Fairlife & protein brands
  food("Fairlife Chocolate Milk", 140, "1 cup", 13, 13, 4.5, {
    aliases: ["fairlife chocolate milk", "fairlife ultra filtered chocolate milk", "fairlife choc milk"],
    branded: true, brand: "fairlife", category: "dairy", sugar: 12, sodium: 200,
  }),
  food("Fairlife Core Power", 170, "1 bottle", 26, 8, 3, {
    aliases: ["fairlife protein shake", "core power", "fairlife core power elite"],
    branded: true, brand: "fairlife", category: "protein",
  }),
  food("Quest Protein Bar", 200, "1 bar", 21, 22, 8, {
    aliases: ["quest bar", "quest protein bar chocolate"],
    branded: true, brand: "quest", category: "snack", fiber: 14,
  }),
  food("Chobani Greek Yogurt", 120, "1 container", 14, 16, 2.5, {
    aliases: ["chobani", "chobani yogurt", "chobani flip"],
    branded: true, brand: "chobani", category: "dairy", sugar: 12,
  }),
  food("Premier Protein Shake", 160, "1 bottle", 30, 4, 3, {
    aliases: ["premier protein", "premier protein shake"],
    branded: true, brand: "premier protein", category: "protein",
  }),
  food("RXBar", 210, "1 bar", 12, 23, 9, {
    aliases: ["rx bar", "rxbar peanut butter"],
    branded: true, brand: "rxbar", category: "snack", fiber: 5,
  }),
  food("Kind Bar", 200, "1 bar", 6, 24, 12, {
    aliases: ["kind bar", "kind snack bar"],
    branded: true, brand: "kind", category: "snack", fiber: 3, sugar: 12,
  }),
  food("Clif Bar", 250, "1 bar", 10, 44, 5, {
    aliases: ["clif bar", "clif energy bar"],
    branded: true, brand: "clif", category: "snack", fiber: 4, sugar: 20,
  }),

  // McDonald's
  food("McDonald's Big Mac", 590, "1 sandwich", 25, 46, 34, {
    aliases: ["big mac", "mcdonalds big mac", "mcdonald's big mac"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 1010,
  }),
  food("McDonald's Quarter Pounder with Cheese", 520, "1 sandwich", 30, 42, 26, {
    aliases: ["quarter pounder", "mcdonalds quarter pounder", "qp with cheese"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 1120,
  }),
  food("McDonald's McChicken", 400, "1 sandwich", 14, 39, 21, {
    aliases: ["mcchicken", "mcdonalds mcchicken"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 730,
  }),
  food("McDonald's 10 Piece McNuggets", 410, "10 pieces", 23, 26, 24, {
    aliases: ["mcnuggets", "chicken mcnuggets", "mcdonalds nuggets", "10 piece nuggets"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 900,
  }),
  food("McDonald's Medium Fries", 320, "1 medium", 4, 43, 15, {
    aliases: ["mcdonalds fries", "mcdonald's fries", "mcd fries", "medium fries mcdonalds"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 260,
  }),
  food("McDonald's Egg McMuffin", 310, "1 sandwich", 17, 30, 13, {
    aliases: ["egg mcmuffin", "mcdonalds breakfast sandwich"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 770,
  }),
  food("McDonald's Sausage McMuffin with Egg", 480, "1 sandwich", 21, 30, 30, {
    aliases: ["sausage mcmuffin", "sausage egg mcmuffin"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 860,
  }),
  food("McDonald's McFlurry", 510, "1 regular", 13, 67, 20, {
    aliases: ["mcflurry", "oreo mcflurry", "mcdonalds mcflurry"],
    branded: true, brand: "mcdonalds", category: "fast food", sugar: 58,
  }),
  food("McDonald's Grilled Chicken & Bacon Ranch Wrap", 480, "1 wrap", 33, 37, 22, {
    aliases: [
      "mcdonalds grilled chicken bacon wrap", "mcdonald's grilled chicken bacon wrap",
      "mcdonalds chicken bacon mcwrap grilled", "mcdonalds grilled chicken wrap ranch",
      "mcdonald's grill chicken wrap ranch", "mcdonald s grill chicken wrap ranch",
      "grilled chicken bacon ranch wrap", "chicken bacon ranch wrap", "mcdonalds ranch wrap",
      "mcdonalds mcwrap grilled",
    ],
    branded: true, brand: "mcdonalds", category: "fast food", fiber: 2, sugar: 4, sodium: 850,
  }),
  food("McDonald's Crispy Chicken Sandwich", 470, "1 sandwich", 26, 45, 20, {
    aliases: ["mcdonalds crispy chicken", "mcdonald's chicken sandwich"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 1050,
  }),
  food("McDonald's Hash Browns", 140, "1 piece", 1, 15, 9, {
    aliases: ["mcdonalds hash brown", "hash browns mcdonalds"],
    branded: true, brand: "mcdonalds", category: "fast food", sodium: 310,
  }),
  food("McDonald's Apple Pie", 240, "1 pie", 2, 35, 11, {
    aliases: ["mcdonalds apple pie", "hot apple pie"],
    branded: true, brand: "mcdonalds", category: "fast food", sugar: 13,
  }),

  // Chipotle
  food("Chipotle Chicken Burrito", 1025, "1 burrito", 65, 95, 40, {
    aliases: ["chipotle burrito", "chipotle chicken burrito bowl", "chipotle burrito bowl"],
    branded: true, brand: "chipotle", category: "fast food", fiber: 15, sodium: 2100,
  }),
  food("Chipotle Chicken Bowl", 665, "1 bowl", 50, 55, 25, {
    aliases: ["chipotle bowl", "chipotle chicken rice bowl", "chipotle lifestyle bowl"],
    branded: true, brand: "chipotle", category: "fast food", fiber: 10, sodium: 1400,
  }),
  food("Chipotle Steak Burrito", 1060, "1 burrito", 60, 98, 42, {
    aliases: ["chipotle steak burrito"],
    branded: true, brand: "chipotle", category: "fast food", sodium: 2150,
  }),
  food("Chipotle Chicken Quesadilla", 810, "1 quesadilla", 52, 55, 35, {
    aliases: ["chipotle quesadilla"],
    branded: true, brand: "chipotle", category: "fast food", sodium: 1680,
  }),
  food("Chipotle Chips & Guacamole", 540, "1 order", 6, 50, 36, {
    aliases: ["chipotle chips and guac", "chipotle guacamole"],
    branded: true, brand: "chipotle", category: "fast food", fiber: 12, sodium: 390,
  }),
  food("Chipotle Carnitas Bowl", 700, "1 bowl", 42, 58, 28, {
    aliases: ["chipotle carnitas", "chipotle pork bowl"],
    branded: true, brand: "chipotle", category: "fast food", sodium: 1450,
  }),

  // Starbucks
  food("Starbucks Grande Latte", 190, "16 oz", 12, 18, 7, {
    aliases: ["starbucks latte", "grande latte", "starbucks caffe latte"],
    branded: true, brand: "starbucks", category: "beverage", sugar: 17,
  }),
  food("Starbucks Grande Caramel Macchiato", 250, "16 oz", 10, 35, 7, {
    aliases: ["starbucks caramel macchiato", "caramel macchiato"],
    branded: true, brand: "starbucks", category: "beverage", sugar: 33,
  }),
  food("Starbucks Grande Pumpkin Spice Latte", 390, "16 oz", 14, 52, 14, {
    aliases: ["psl", "pumpkin spice latte", "starbucks psl"],
    branded: true, brand: "starbucks", category: "beverage", sugar: 50,
  }),
  food("Starbucks Bacon Gouda Sandwich", 360, "1 sandwich", 18, 32, 17, {
    aliases: ["starbucks breakfast sandwich", "starbucks bacon sandwich"],
    branded: true, brand: "starbucks", category: "fast food", sodium: 780,
  }),
  food("Starbucks Spinach Feta Wrap", 290, "1 wrap", 19, 28, 11, {
    aliases: ["starbucks wrap", "starbucks spinach wrap"],
    branded: true, brand: "starbucks", category: "fast food", sodium: 720,
  }),
  food("Starbucks Cake Pop", 170, "1 pop", 2, 24, 8, {
    aliases: ["starbucks cake pop birthday cake"],
    branded: true, brand: "starbucks", category: "snack", sugar: 18,
  }),
  food("Starbucks Grande Frappuccino", 380, "16 oz", 5, 54, 16, {
    aliases: ["starbucks frappuccino", "mocha frappuccino", "java chip frappuccino"],
    branded: true, brand: "starbucks", category: "beverage", sugar: 50,
  }),
  food("Starbucks Oat Milk Latte", 210, "16 oz", 4, 28, 8, {
    aliases: ["starbucks oat latte", "iced oat milk latte"],
    branded: true, brand: "starbucks", category: "beverage", sugar: 22,
  }),

  // Subway
  food("Subway 6\" Turkey Breast", 280, "1 sub", 18, 46, 3.5, {
    aliases: ["subway turkey sub", "subway turkey sandwich", "6 inch turkey subway"],
    branded: true, brand: "subway", category: "fast food", sodium: 810,
  }),
  food("Subway 6\" Italian BMT", 410, "1 sub", 19, 44, 18, {
    aliases: ["subway bmt", "italian bmt subway"],
    branded: true, brand: "subway", category: "fast food", sodium: 1280,
  }),
  food("Subway 6\" Chicken Teriyaki", 370, "1 sub", 26, 50, 5, {
    aliases: ["subway chicken teriyaki", "teriyaki chicken subway"],
    branded: true, brand: "subway", category: "fast food", sodium: 990,
  }),
  food("Subway 6\" Tuna", 480, "1 sub", 20, 44, 25, {
    aliases: ["subway tuna sub", "subway tuna sandwich"],
    branded: true, brand: "subway", category: "fast food", sodium: 580,
  }),
  food("Subway 6\" Veggie Delite", 230, "1 sub", 9, 44, 2.5, {
    aliases: ["subway veggie", "veggie delite subway"],
    branded: true, brand: "subway", category: "fast food", sodium: 280,
  }),
  food("Subway Footlong Turkey", 560, "1 footlong", 36, 92, 7, {
    aliases: ["subway footlong", "footlong turkey subway"],
    branded: true, brand: "subway", category: "fast food", sodium: 1620,
  }),

  // Taco Bell
  food("Taco Bell Crunchy Taco", 170, "1 taco", 8, 13, 10, {
    aliases: ["taco bell taco", "crunchy taco", "hard shell taco taco bell"],
    branded: true, brand: "taco bell", category: "fast food", sodium: 310,
  }),
  food("Taco Bell Burrito Supreme", 390, "1 burrito", 14, 49, 16, {
    aliases: ["burrito supreme", "taco bell burrito supreme"],
    branded: true, brand: "taco bell", category: "fast food", sodium: 1080,
  }),
  food("Taco Bell Crunchwrap Supreme", 530, "1 wrap", 16, 52, 28, {
    aliases: ["crunchwrap", "taco bell crunchwrap"],
    branded: true, brand: "taco bell", category: "fast food", sodium: 1200,
  }),
  food("Taco Bell Quesarito", 650, "1 item", 22, 62, 34, {
    aliases: ["quesarito", "taco bell quesarito"],
    branded: true, brand: "taco bell", category: "fast food", sodium: 1580,
  }),
  food("Taco Bell Chicken Quesadilla", 510, "1 quesadilla", 27, 38, 28, {
    aliases: ["taco bell quesadilla", "chicken quesadilla taco bell"],
    branded: true, brand: "taco bell", category: "fast food", sodium: 1260,
  }),
  food("Taco Bell Nacho Fries", 320, "1 medium", 4, 38, 17, {
    aliases: ["taco bell fries", "nacho fries"],
    branded: true, brand: "taco bell", category: "fast food", sodium: 520,
  }),

  // Chick-fil-A
  food("Chick-fil-A Chicken Sandwich", 440, "1 sandwich", 28, 40, 19, {
    aliases: ["chick fil a sandwich", "chickfila sandwich", "cfa sandwich", "chicken sandwich chick fil a", "chik fil a sandwich", "chick fil a chicken sandwich"],
    branded: true, brand: "chick fil a", category: "fast food", sodium: 1350,
  }),
  food("Chick-fil-A 8 Count Nuggets", 250, "8 pieces", 27, 11, 11, {
    aliases: ["chick fil a nuggets", "cfa nuggets", "chickfila nuggets"],
    branded: true, brand: "chick fil a", category: "fast food", sodium: 1210,
  }),
  food("Chick-fil-A Waffle Fries", 420, "1 large", 5, 45, 24, {
    aliases: ["chick fil a fries", "waffle fries", "cfa fries"],
    branded: true, brand: "chick fil a", category: "fast food", sodium: 280,
  }),
  food("Chick-fil-A Spicy Chicken Sandwich", 450, "1 sandwich", 28, 42, 19, {
    aliases: ["spicy chicken sandwich chick fil a", "cfa spicy sandwich"],
    branded: true, brand: "chick fil a", category: "fast food", sodium: 1650,
  }),
  food("Chick-fil-A Cobb Salad", 510, "1 salad", 40, 16, 32, {
    aliases: ["chick fil a salad", "cfa cobb salad"],
    branded: true, brand: "chick fil a", category: "fast food", sodium: 1380,
  }),
  food("Chick-fil-A Mac and Cheese", 260, "1 medium", 12, 28, 11, {
    aliases: ["chick fil a mac and cheese", "cfa mac and cheese"],
    branded: true, brand: "chick fil a", category: "fast food", sodium: 920,
  }),

  // Wendy's
  food("Wendy's Dave's Single", 570, "1 burger", 29, 39, 34, {
    aliases: ["daves single", "wendys burger", "wendy's single"],
    branded: true, brand: "wendys", category: "fast food", sodium: 1080,
  }),
  food("Wendy's Spicy Chicken Sandwich", 500, "1 sandwich", 28, 48, 21, {
    aliases: ["wendys spicy chicken", "wendy's chicken sandwich"],
    branded: true, brand: "wendys", category: "fast food", sodium: 1170,
  }),
  food("Wendy's Medium Fries", 350, "1 medium", 4, 47, 17, {
    aliases: ["wendys fries", "wendy's fries"],
    branded: true, brand: "wendys", category: "fast food", sodium: 420,
  }),
  food("Wendy's 10 Piece Nuggets", 450, "10 pieces", 22, 28, 28, {
    aliases: ["wendys nuggets", "wendy's chicken nuggets"],
    branded: true, brand: "wendys", category: "fast food", sodium: 950,
  }),
  food("Wendy's Frosty", 350, "1 medium", 9, 56, 9, {
    aliases: ["wendys frosty", "chocolate frosty"],
    branded: true, brand: "wendys", category: "fast food", sugar: 47,
  }),

  // Burger King
  food("Burger King Whopper", 660, "1 sandwich", 28, 49, 40, {
    aliases: ["whopper", "burger king whopper"],
    branded: true, brand: "burger king", category: "fast food", sodium: 980,
  }),
  food("Burger King Chicken Fries", 280, "9 pieces", 13, 20, 17, {
    aliases: ["burger king chicken fries", "bk chicken fries"],
    branded: true, brand: "burger king", category: "fast food", sodium: 780,
  }),
  food("Burger King Medium Fries", 380, "1 medium", 4, 49, 20, {
    aliases: ["burger king fries", "bk fries"],
    branded: true, brand: "burger king", category: "fast food", sodium: 570,
  }),

  // Panera
  food("Panera Broccoli Cheddar Soup", 360, "1 bowl", 14, 28, 22, {
    aliases: ["panera soup", "broccoli cheddar soup panera", "panera broccoli cheddar"],
    branded: true, brand: "panera", category: "fast food", sodium: 1680,
  }),
  food("Panera Turkey Sandwich", 480, "1 whole", 30, 52, 16, {
    aliases: ["panera sandwich", "panera turkey avocado"],
    branded: true, brand: "panera", category: "fast food", sodium: 1240,
  }),
  food("Panera Greek Salad", 400, "1 whole", 12, 18, 32, {
    aliases: ["panera salad", "panera greek salad"],
    branded: true, brand: "panera", category: "fast food", sodium: 980,
  }),
  food("Panera Chocolate Chipper Cookie", 350, "1 cookie", 4, 50, 16, {
    aliases: ["panera cookie", "panera chocolate chip cookie"],
    branded: true, brand: "panera", category: "snack", sugar: 32,
  }),

  // Domino's / Pizza
  food("Domino's Pepperoni Pizza Slice", 285, "1 slice", 12, 35, 11, {
    aliases: ["dominos pizza", "domino's pepperoni", "dominos pepperoni slice"],
    branded: true, brand: "dominos", category: "fast food", sodium: 640,
  }),
  food("Papa John's Pepperoni Pizza Slice", 300, "1 slice", 13, 33, 13, {
    aliases: ["papa johns pizza", "papa john's pepperoni"],
    branded: true, brand: "papa johns", category: "fast food", sodium: 720,
  }),

  // Five Guys
  food("Five Guys Cheeseburger", 840, "1 burger", 47, 40, 55, {
    aliases: ["five guys burger", "five guys cheeseburger"],
    branded: true, brand: "five guys", category: "fast food", sodium: 1050,
  }),
  food("Five Guys Regular Fries", 620, "1 regular", 8, 78, 30, {
    aliases: ["five guys fries"],
    branded: true, brand: "five guys", category: "fast food", sodium: 380,
  }),

  // Panda Express
  food("Panda Express Orange Chicken", 490, "1 serving", 13, 51, 24, {
    aliases: ["orange chicken", "panda express orange chicken"],
    branded: true, brand: "panda express", category: "fast food", sodium: 820, sugar: 19,
  }),
  food("Panda Express Fried Rice", 520, "1 serving", 11, 76, 18, {
    aliases: ["panda express fried rice", "panda fried rice"],
    branded: true, brand: "panda express", category: "fast food", sodium: 980,
  }),
  food("Panda Express Beijing Beef", 470, "1 serving", 13, 46, 26, {
    aliases: ["beijing beef", "panda express beijing beef"],
    branded: true, brand: "panda express", category: "fast food", sodium: 710,
  }),

  // Shake Shack
  food("Shake Shack ShackBurger", 530, "1 burger", 28, 26, 35, {
    aliases: ["shake shack burger", "shackburger"],
    branded: true, brand: "shake shack", category: "fast food", sodium: 860,
  }),
  food("Shake Shack Fries", 470, "1 regular", 5, 58, 24, {
    aliases: ["shake shack fries"],
    branded: true, brand: "shake shack", category: "fast food", sodium: 520,
  }),

  // Dunkin'
  food("Dunkin' Glazed Donut", 240, "1 donut", 4, 33, 11, {
    aliases: ["dunkin donut", "dunkin donuts glazed", "dd donut"],
    branded: true, brand: "dunkin", category: "snack", sugar: 12,
  }),
  food("Dunkin' Medium Iced Coffee", 100, "24 oz", 1, 22, 1, {
    aliases: ["dunkin iced coffee", "dunkin coffee"],
    branded: true, brand: "dunkin", category: "beverage", sugar: 20,
  }),
  food("Dunkin' Bacon Egg Cheese", 490, "1 sandwich", 21, 34, 28, {
    aliases: ["dunkin breakfast sandwich", "dunkin bacon egg and cheese"],
    branded: true, brand: "dunkin", category: "fast food", sodium: 1280,
  }),
];
