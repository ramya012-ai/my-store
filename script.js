/* ================= LOGIN SYSTEM ================= */
const USERNAME = "admin";
const PASSWORD = "1234";

function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === USERNAME && pass === PASSWORD) {
        document.getElementById("loginPage").classList.remove("active");
        document.getElementById("storePage").classList.add("active");
        document.getElementById("navbar").style.display = "flex";
    } else {
        document.getElementById("loginError").innerText = "Invalid username or password!";
    }
}

function logout() {
    location.reload();
}

/* ================= PRODUCT DATA ================= */

const products = [
/* ================= GROCERY ================= */
{ id: 1, name: "Rice", price: 60, category: "Grocery", image: "images/rice.jpg" },
{ id: 2, name: "Wheat", price: 50, category: "Grocery", image: "images/wheat.jpg" },
{ id: 3, name: "Sugar", price: 45, category: "Grocery", image: "images/sugar.jpg" },
{ id: 4, name: "Salt", price: 20, category: "Grocery", image: "images/salt.jpg" },
{ id: 5, name: "Oil", price: 120, category: "Grocery", image: "images/oil.jpg" },
{ id: 6, name: "Dal", price: 90, category: "Grocery", image: "images/dal.jpg" },
{ id: 7, name: "Flour", price: 55, category: "Grocery", image: "images/flour.jpg" },
{ id: 8, name: "Tea Powder", price: 150, category: "Grocery", image: "images/tea.jpg" },
{ id: 9, name: "Coffee Powder", price: 180, category: "Grocery", image: "images/coffee.jpg" },
{ id: 10, name: "Spices Mix", price: 70, category: "Grocery", image: "images/spices.jpg" },
{ id: 11, name: "Corn", price: 40, category: "Grocery", image: "images/corn.jpg" },
{ id: 12, name: "Oats", price: 85, category: "Grocery", image: "images/oats.jpg" },
{ id: 13, name: "Honey", price: 200, category: "Grocery", image: "images/honey.jpg" },
{ id: 14, name: "Peanut Butter", price: 250, category: "Grocery", image: "images/peanut.jpg" },
{ id: 15, name: "Milk Powder", price: 300, category: "Grocery", image: "images/milk.jpg" },
{ id: 16, name: "Pasta", price: 60, category: "Grocery", image: "images/pasta.jpg" },
{ id: 17, name: "Macaroni", price: 70, category: "Grocery", image: "images/macaroni.jpg" },
{ id: 18, name: "Ketchup", price: 90, category: "Grocery", image: "images/ketchup.jpg" },
{ id: 19, name: "Mayonnaise", price: 110, category: "Grocery", image: "images/mayo.jpg" },
{ id: 20, name: "Butter", price: 60, category: "Grocery", image: "images/butter.jpg" },
{ id: 21, name: "Cheese", price: 120, category: "Grocery", image: "images/cheese.jpg" },
{ id: 22, name: "Paneer", price: 80, category: "Grocery", image: "images/paneer.jpg" },
{ id: 23, name: "Curd", price: 50, category: "Grocery", image: "images/curd.jpg" },
{ id: 24, name: "Eggs", price: 70, category: "Grocery", image: "images/eggs.jpg" },
{ id: 25, name: "Bread", price: 40, category: "Grocery", image: "images/bread.jpg" },


/* ================= JUICE ================= */
{ id: 26, name: "Apple Juice", price: 120, category: "Juice", image: "images/apple.jpg" },
{ id: 27, name: "Orange Juice", price: 100, category: "Juice", image: "images/orange.jpg" },
{ id: 28, name: "Mango Juice", price: 110, category: "Juice", image: "images/mango.jpg" },
{ id: 29, name: "Pineapple Juice", price: 115, category: "Juice", image: "images/Pineapple .jpg"},
{ id: 30, name: "Grape Juice", price: 105, category: "Juice", image: "images/grape.jpg" },
{ id: 31, name: "Watermelon Juice", price: 90, category: "Juice", image: "images/watermelon.jpg" },
{ id: 32, name: "Lemon Juice", price: 60, category: "Juice", image: "images/lemon.jpg" },
{ id: 33, name: "Mixed Juice", price: 130, category: "Juice", image: "images/mix.jpg" },
{ id: 34, name: "Strawberry Juice", price: 125, category: "Juice", image: "images/strawberry.jpg" },
{ id: 35, name: "Pomegranate Juice", price: 140, category: "Juice", image: "images/pomegranate.jpg" },
{ id: 36, name: "Banana Shake", price: 80, category: "Juice", image: "images/banana.jpg" },
{ id: 37, name: "Chocolate Shake", price: 150, category: "Juice", image: "images/choco.jpg" },
{ id: 38, name: "Vanilla Shake", price: 140, category: "Juice", image: "images/vanilla.jpg" },
{ id: 39, name: "Cold Coffee", price: 120, category: "Juice", image: "images/coffoldcee.jpg" },
{ id: 40, name: "Milkshake", price: 130, category: "Juice", image: "images/milkshake.jpg" },
{ id: 41, name: "Lassi", price: 70, category: "Juice", image: "images/lassi.jpg" },
{ id: 42, name: "Buttermilk", price: 50, category: "Juice", image: "images/buttermilk.jpg" },
{ id: 43, name: "Coconut Water", price: 60, category: "Juice", image: "images/coconut.jpg" },
{ id: 44, name: "Energy Drink", price: 90, category: "Juice", image: "images/energy.jpg" },
{ id: 45, name: "Soda", price: 40, category: "Juice", image: "images/soda.jpg" },
{ id: 46, name: "Cola", price: 50, category: "Juice", image: "images/cola.jpg" },
{ id: 47, name: "Sprite", price: 50, category: "Juice", image: "images/sprite.jpg" },
{ id: 48, name: "Fanta", price: 50, category: "Juice", image: "images/fanta.jpg" },
{ id: 49, name: "Pepsi", price: 50, category: "Juice", image: "images/pepsi.jpg" },
{ id: 50, name: "7Up", price: 50, category: "Juice", image: "images/7up.jpg" },

/* ================= SNACKS ================= */
{ id: 51, name: "Chips", price: 30, category: "Snacks", image: "images/chips.jpg" },
{ id: 52, name: "Noodles", price: 40, category: "Snacks", image: "images/noodles.jpg" },
{ id: 53, name: "Popcorn", price: 50, category: "Snacks", image: "images/popcorn.jpg" },
{ id: 54, name: "Nachos", price: 70, category: "Snacks", image: "images/nachos.jpg" },
{ id: 55, name: "Burger", price: 120, category: "Snacks", image: "images/burger.jpg" },
{ id: 56, name: "Pizza Slice", price: 150, category: "Snacks", image: "images/pizza.jpg" },
{ id: 57, name: "Sandwich", price: 80, category: "Snacks", image: "images/sandwich.jpg" },
{ id: 58, name: "French Fries", price: 90, category: "Snacks", image: "images/fries.jpg" },
{ id: 59, name: "Hot Dog", price: 100, category: "Snacks", image: "images/hotdog.jpg" },
{ id: 60, name: "Samosa", price: 20, category: "Snacks", image: "images/samosa.jpg" },
{ id: 61, name: "Vada", price: 15, category: "Snacks", image: "images/vada.jpg" },
{ id: 62, name: "Pakora", price: 25, category: "Snacks", image: "images/pakora.jpg" },
{ id: 63, name: "Spring Roll", price: 60, category: "Snacks", image: "images/springroll.jpg" },
{ id: 64, name: "Cutlet", price: 30, category: "Snacks", image: "images/cutlet.jpg" },
{ id: 65, name: "Puff", price: 25, category: "Snacks", image: "images/puff.jpg" },
{ id: 66, name: "Mixture", price: 70, category: "Snacks", image: "images/mixture.jpg" },
{ id: 67, name: "Murukku", price: 80, category: "Snacks", image: "images/murukku.jpg" },
{ id: 68, name: "Sev", price: 60, category: "Snacks", image: "images/sev.jpg" },
{ id: 69, name: "Peanuts", price: 50, category: "Snacks", image: "images/peanuts.jpg" },
{ id: 70, name: "Cashews", price: 200, category: "Snacks", image: "images/cashew.jpg" },
{ id: 71, name: "Almonds", price: 250, category: "Snacks", image: "images/almonds.jpg" },
{ id: 72, name: "Raisins", price: 180, category: "Snacks", image: "images/raisins.jpg" },
{ id: 73, name: "Dry Fruits Mix", price: 300, category: "Snacks", image: "images/drymix.jpg" },
{ id: 74, name: "Chocolate Bar", price: 40, category: "Snacks", image: "images/chocolate.jpg" },
{ id: 75, name: "Candy", price: 10, category: "Snacks", image: "images/candy.jpg" },

/* ================= BISCUITS ================= */
{ id: 76, name: "Oreo", price: 25, category: "Biscuits", image: "images/oreo.jpg" },
{ id: 77, name: "Marie", price: 20, category: "Biscuits", image: "images/marie.jpg" },
{ id: 78, name: "Good Day", price: 30, category: "Biscuits", image: "images/goodday.jpg" },
{ id: 79, name: "Hide & Seek", price: 35, category: "Biscuits", image: "images/hideseek.jpg" },
{ id: 80, name: "Tiger", price: 15, category: "Biscuits", image: "images/tiger.jpg" },
{ id: 81, name: "Milk Bikis", price: 20, category: "Biscuits", image: "images/milkbikis.jpg" },
{ id: 82, name: "Bourbon", price: 40, category: "Biscuits", image: "images/bourbon.jpg" },
{ id: 83, name: "Cream Biscuits", price: 30, category: "Biscuits", image: "images/cream.jpg" },
{ id: 84, name: "Chocolate Biscuits", price: 35, category: "Biscuits", image: "images/choco.jpg" },
{ id: 85, name: "Butter Cookies", price: 60, category: "Biscuits", image: "images/butter.jpg" },
{ id: 86, name: "Digestive Biscuits", price: 80, category: "Biscuits", image: "images/digestive.jpg" },
{ id: 87, name: "Salt Biscuits", price: 25, category: "Biscuits", image: "images/salt.jpg" },
{ id: 88, name: "Glucose Biscuits", price: 15, category: "Biscuits", image: "images/glucose.jpg" },
{ id: 89, name: "Crackers", price: 50, category: "Biscuits", image: "images/crackers.jpg" },
{ id: 90, name: "Oat Biscuits", price: 70, category: "Biscuits", image: "images/oat.jpg" },
{ id: 91, name: "Coconut Cookies", price: 65, category: "Biscuits", image: "images/coconut.jpg" },
{ id: 92, name: "Almond Cookies", price: 90, category: "Biscuits", image: "images/almond.jpg" },
{ id: 93, name: "Cashew Cookies", price: 95, category: "Biscuits", image: "images/cashew.jpg" },
{ id: 94, name: "Fruit Biscuits", price: 55, category: "Biscuits", image: "images/fruit.jpg" },
{ id: 95, name: "Jeera Biscuits", price: 45, category: "Biscuits", image: "images/jeera.jpg" },
{ id: 96, name: "Rusk", price: 35, category: "Biscuits", image: "images/rusk.jpg" },
{ id: 97, name: "Cake Rusk", price: 50, category: "Biscuits", image: "images/cakerusk.jpg" },
{ id: 98, name: "Mini Cookies", price: 30, category: "Biscuits", image: "images/minicookie.jpg" },
{ id: 99, name: "Choco Chips Cookies", price: 80, category: "Biscuits", image: "images/chocochip.jpg" },
{ id: 100, name: "Premium Cookies", price: 120, category: "Biscuits", image: "images/premium.jpg" },

/* ================== BEAUTY ===================== */
{ id: 101, name: "Face Wash", price: 120, category: "Beauty", image: "images/facewash.jpg" },
{ id: 102, name: "Lipstick", price: 200, category: "Beauty", image: "images/lipstick.jpg" },
{ id: 103, name: "Perfume", price: 500, category: "Beauty", image: "images/perfume.jpg" },
{ id: 104, name: "Shampoo", price: 250, category: "Beauty", image: "images/shampoo.jpg" },
{ id: 105, name: "Face Cream", price: 300, category: "Beauty", image: "images/cream.jpg" },
{ id: 133, name: "Body Lotion", price: 280, category: "Beauty", image: "images/bodylotion.jpg" },
{ id: 134, name: "Sunscreen", price: 350, category: "Beauty", image: "images/sunscreen.jpg" },
{ id: 135, name: "Face Serum", price: 450, category: "Beauty", image: "images/serum.jpg" },
{ id: 136, name: "Hair Oil", price: 180, category: "Beauty", image: "images/hairoil.jpg" },
{ id: 137, name: "Conditioner", price: 260, category: "Beauty", image: "images/conditioner.jpg" },
{ id: 138, name: "Compact Powder", price: 220, category: "Beauty", image: "images/compact.jpg" },
{ id: 139, name: "Eyeliner", price: 150, category: "Beauty", image: "images/eyeliner.jpg" },
{ id: 140, name: "Nail Polish", price: 120, category: "Beauty", image: "images/nailpolish.jpg" },
{ id: 141, name: "Makeup Kit", price: 900, category: "Beauty", image: "images/makeupkit.jpg" },
{ id: 142, name: "Face Mask", price: 200, category: "Beauty", image: "images/facemask.jpg" },
{ id: 143, name: "BB Cream", price: 320, category: "Beauty", image: "images/bbcream.jpg" },
{ id: 144, name: "Foundation", price: 500, category: "Beauty", image: "images/foundation.jpg" },
{ id: 145, name: "Blush", price: 280, category: "Beauty", image: "images/blush.jpg" },
{ id: 146, name: "Highlighter", price: 350, category: "Beauty", image: "images/highlighter.jpg" },
{ id: 147, name: "Lip Balm", price: 100, category: "Beauty", image: "images/lipbalm.jpg" },
{ id: 148, name: "Face Scrub", price: 230, category: "Beauty", image: "images/scrub.jpg" },
{ id: 149, name: "Toner", price: 260, category: "Beauty", image: "images/toner.jpg" },
{ id: 150, name: "Makeup Remover", price: 300, category: "Beauty", image: "images/remover.jpg" },
{ id: 151, name: "Hair Spray", price: 270, category: "Beauty", image: "images/hairspray.jpg" },
{ id: 152, name: "Face Oil", price: 400, category: "Beauty", image: "images/faceoil.jpg" },
{ id: 153, name: "Under Eye Cream", price: 350, category: "Beauty", image: "images/eyecream.jpg" },

/* ================= APPLIANCES ================= */

{ id: 121, name: "Washing Machine", price: 20000, category: "Appliances", image: "images/washing.jpg" },
{ id: 122, name: "Refrigerator", price: 30000, category: "Appliances", image: "images/fridge.jpg" },
{ id: 123, name: "Air Conditioner", price: 35000, category: "Appliances", image: "images/ac.jpg" },
{ id: 124, name: "Ceiling Fan", price: 2000, category: "Appliances", image: "images/fan.jpg" },
{ id: 125, name: "Heater", price: 1500, category: "Appliances", image: "images/heater.jpg" },
{ id: 126, name: "Microwave Oven", price: 8000, category: "Appliances", image: "images/microwave.jpg" },
{ id: 127, name: "Mixer Grinder", price: 3500, category: "Appliances", image: "images/mixer.jpg" },
{ id: 128, name: "Electric Kettle", price: 1200, category: "Appliances", image: "images/kettle.jpg" },
{ id: 129, name: "Toaster", price: 1500, category: "Appliances", image: "images/toaster.jpg" },
{ id: 130, name: "Induction Stove", price: 2500, category: "Appliances", image: "images/induction.jpg" },
{ id: 131, name: "Dishwasher", price: 25000, category: "Appliances", image: "images/dishwasher.jpg" },
{ id: 132, name: "Vacuum Cleaner", price: 6000, category: "Appliances", image: "images/vacuum.jpg" },
{ id: 133, name: "Water Purifier", price: 12000, category: "Appliances", image: "images/purifier.jpg" },
{ id: 134, name: "Air Purifier", price: 10000, category: "Appliances", image: "images/airpurifier.jpg" },
{ id: 135, name: "Room Heater", price: 1800, category: "Appliances", image: "images/roomheater.jpg" },
{ id: 136, name: "Geyser", price: 7000, category: "Appliances", image: "images/geyser.jpg" },
{ id: 137, name: "Electric Iron", price: 900, category: "Appliances", image: "images/iron.jpg" },
{ id: 138, name: "Rice Cooker", price: 2500, category: "Appliances", image: "images/ricecooker.jpg" },
{ id: 139, name: "Coffee Maker", price: 4000, category: "Appliances", image: "images/coffeemaker.jpg" },
{ id: 140, name: "Blender", price: 2000, category: "Appliances", image: "images/blender.jpg" },
{ id: 141, name: "Juicer", price: 3000, category: "Appliances", image: "images/juicer.jpg" },
{ id: 142, name: "Chimney", price: 15000, category: "Appliances", image: "images/chimney.jpg" },
{ id: 143, name: "Hand Mixer", price: 1800, category: "Appliances", image: "images/handmixer.jpg" },
{ id: 144, name: "Air Fryer", price: 9000, category: "Appliances", image: "images/airfryer.jpg" },
{ id: 145, name: "Food Processor", price: 7000, category: "Appliances", image: "images/foodprocessor.jpg" },
{ id: 146, name: "Smart TV", price: 40000, category: "Appliances", image: "images/smarttv.jpg" },

/* ================= PHONES ================= */
{ id: 126, name: "Realme Narzo 60", price: 15000, category: "Phones", image: "images/realme_narzo60.jpg" },
{ id: 127, name: "Realme 11 Pro", price: 20000, category: "Phones", image: "images/realme_11pro.jpg" },
{ id: 128, name: "Redmi Note 12", price: 18000, category: "Phones", image: "images/redmi_note12.jpg" },
{ id: 129, name: "Redmi Note 13 Pro", price: 25000, category: "Phones", image: "images/redmi_note13pro.jpg" },
{ id: 130, name: "Samsung Galaxy M34", price: 17000, category: "Phones", image: "images/samsung_m34.jpg" },
{ id: 131, name: "Samsung Galaxy A54", price: 35000, category: "Phones", image: "images/samsung_a54.jpg" },
{ id: 132, name: "Samsung Galaxy S21 FE", price: 40000, category: "Phones", image: "images/s21fe.jpg" },
{ id: 133, name: "iPhone 11", price: 45000, category: "Phones", image: "images/iphone11.jpg" },
{ id: 134, name: "iPhone 12", price: 55000, category: "Phones", image: "images/iphone12.jpg" },
{ id: 135, name: "iPhone 13", price: 65000, category: "Phones", image: "images/iphone13.jpg" },
{ id: 136, name: "iQOO Z6 Lite", price: 14000, category: "Phones", image: "images/iqoo_z6.jpg" },
{ id: 137, name: "iQOO Neo 7", price: 30000, category: "Phones", image: "images/iqoo_neo7.jpg" },
{ id: 138, name: "OnePlus Nord CE 3", price: 27000, category: "Phones", image: "images/nord_ce3.jpg" },
{ id: 139, name: "OnePlus Nord 3", price: 35000, category: "Phones", image: "images/nord3.jpg" },
{ id: 140, name: "OnePlus 11R", price: 40000, category: "Phones", image: "images/oneplus_11r.jpg" },
{ id: 141, name: "Vivo T1", price: 16000, category: "Phones", image: "images/vivo_t1.jpg" },
{ id: 142, name: "Vivo V27", price: 32000, category: "Phones", image: "images/vivo_v27.jpg" },
{ id: 143, name: "Oppo A78", price: 18000, category: "Phones", image: "images/oppo_a78.jpg" },
{ id: 144, name: "Oppo Reno 10", price: 35000, category: "Phones", image: "images/oppo_reno10.jpg" },
{ id: 145, name: "Motorola G73", price: 17000, category: "Phones", image: "images/moto_g73.jpg" },
{ id: 146, name: "Motorola Edge 40", price: 30000, category: "Phones", image: "images/edge40.jpg" },
   
/*================= WOMEN DRESS ================= */
{ id: 136, name: "Women Saree", price: 2000, category: "Women", image: "images/saree.jpg" },
{ id: 137, name: "Women Kurti", price: 900, category: "Women", image: "images/kurti.jpg" },
{ id: 138, name: "Women Dress", price: 1500, category: "Women", image: "images/dress.jpg" },
{ id: 139, name: "Women Top", price: 700, category: "Women", image: "images/top.jpg" },
{ id: 140, name: "Women Skirt", price: 1200, category: "Women", image: "images/skirt.jpg" },
{ id: 141, name: "Women Gown", price: 2500, category: "Women", image: "images/gown.jpg" },
{ id: 142, name: "Women Lehenga", price: 4000, category: "Women", image: "images/lehenga.jpg" },
{ id: 143, name: "Women Salwar Suit", price: 1800, category: "Women", image: "images/salwar.jpg" },
{ id: 144, name: "Women Jacket", price: 2200, category: "Women", image: "images/womenjacket.jpg" },
{ id: 145, name: "Women Jeans", price: 1600, category: "Women", image: "images/womenjeans.jpg" },
{ id: 146, name: "Women Leggings", price: 600, category: "Women", image: "images/leggings.jpg" },
{ id: 147, name: "Women Palazzo", price: 900, category: "Women", image: "images/palazzo.jpg" },
{ id: 148, name: "Women Night Dress", price: 1100, category: "Women", image: "images/nightdress.jpg" },
{ id: 149, name: "Women Sweater", price: 1500, category: "Women", image: "images/womensweater.jpg" },
{ id: 150, name: "Women Hoodie", price: 1700, category: "Women", image: "images/womenhoodie.jpg" },


/* ================= MEN DRESS ================= */
{id:126, name: "Men T-Shirt", price: 500, category: "Men", image: "images/tshirt.jpg" }, 
{ id: 127, name: "Men Shirt", price: 900, category: "Men", image: "images/shirt.jpg" }, 
{ id: 128, name: "Men Jeans", price: 1500, category: "Men", image: "images/jeans.jpg" },
 { id: 129, name: "Men Jacket", price: 2500, category: "Men", image: "images/jacket.jpg" },
  { id: 130, name: "Men Shorts", price: 800, category: "Men", image: "images/shorts.jpg" }, 
  { id: 131, name: "Men Hoodie", price: 1500, category: "Men", image: "images/hoodie.jpg" }, 
  { id: 132, name: "Men Track Pant", price: 900, category: "Men", image: "images/trackpant.jpg" }, 
  { id: 133, name: "Men Formal Pant", price: 1200, category: "Men", image: "images/formalpant.jpg" }, 
  { id: 134, name: "Men Blazer", price: 3000, category: "Men", image: "images/blazer.jpg" }, 
  { id: 135, name: "Men Kurta", price: 1100, category: "Men", image: "images/kurta.jpg" }, 
  { id: 136, name: "Men Sweater", price: 1400, category: "Men", image: "images/sweater.jpg" },
   { id: 137, name: "Men Denim Jacket", price: 2800, category: "Men", image: "images/denim.jpg" },
    { id: 138, name: "Men Polo T-Shirt", price: 700, category: "Men", image: "images/polo.jpg" }, 
    { id: 139, name: "Men Cargo Pants", price: 1300, category: "Men", image: "images/cargo.jpg" },
    { id: 140, name: "Men Vest", price: 400, category: "Men", image: "images/vest.jpg" },
  
/* ================= JEWELLERY ================= */
{ id: 146, name: "Gold Necklace", price: 50000, category: "Jewellery", image: "images/necklace.jpg" },
{ id: 147, name: "Silver Ring", price: 2000, category: "Jewellery", image: "images/ring.jpg" },
{ id: 148, name: "Bracelet", price: 1500, category: "Jewellery", image: "images/bracelet.jpg" },
{ id: 149, name: "Earrings", price: 1000, category: "Jewellery", image: "images/earring.jpg" },
{ id: 150, name: "Watch", price: 3000, category: "Jewellery", image: "images/watch.jpg" },
{ id: 151, name: "Diamond Ring", price: 25000, category: "Jewellery", image: "images/diamondring.jpg" },
{ id: 152, name: "Gold Earrings", price: 15000, category: "Jewellery", image: "images/goldearrings.jpg" },
{ id: 153, name: "Silver Necklace", price: 3000, category: "Jewellery", image: "images/silvernecklace.jpg" },
{ id: 154, name: "Anklet", price: 1200, category: "Jewellery", image: "images/anklet.jpg" },
{ id: 155, name: "Nose Ring", price: 800, category: "Jewellery", image: "images/nosering.jpg" },
{ id: 156, name: "Pendant Set", price: 5000, category: "Jewellery", image: "images/pendant.jpg" },
{ id: 157, name: "Choker Necklace", price: 7000, category: "Jewellery", image: "images/choker.jpg" },
{ id: 158, name: "Bangles Set", price: 4000, category: "Jewellery", image: "images/bangles.jpg" },
{ id: 159, name: "Toe Ring", price: 600, category: "Jewellery", image: "images/toering.jpg" },
{ id: 160, name: "Pearl Necklace", price: 8000, category: "Jewellery", image: "images/pearl.jpg" },

/* ================= GADGETS ================= */
{ id: 156, name: "Smart Watch", price: 3000, category: "Gadgets", image: "images/watch.jpg" },
{ id: 157, name: "Bluetooth Speaker", price: 2000, category: "Gadgets", image: "images/speaker.jpg" },
{ id: 158, name: "Wireless Earbuds", price: 2500, category: "Gadgets", image: "images/earbuds.jpg" },
{ id: 159, name: "Laptop", price: 50000, category: "Gadgets", image: "images/laptop.jpg" },
{ id: 160, name: "Tablet", price: 20000, category: "Gadgets", image: "images/tablet.jpg" },
{ id: 161, name: "Gaming Mouse", price: 1500, category: "Gadgets", image: "images/mouse.jpg" },
{ id: 162, name: "Mechanical Keyboard", price: 3000, category: "Gadgets", image: "images/keyboard.jpg" },
{ id: 163, name: "Power Bank", price: 1200, category: "Gadgets", image: "images/powerbank.jpg" },
{ id: 164, name: "USB Flash Drive", price: 800, category: "Gadgets", image: "images/usb.jpg" },
{ id: 165, name: "External Hard Drive", price: 5000, category: "Gadgets", image: "images/harddrive.jpg" },
{ id: 166, name: "Smart TV Stick", price: 3500, category: "Gadgets", image: "images/tvstick.jpg" },
{ id: 167, name: "VR Headset", price: 7000, category: "Gadgets", image: "images/vr.jpg" },
{ id: 168, name: "Drone Camera", price: 15000, category: "Gadgets", image: "images/drone.jpg" },
{ id: 169, name: "Webcam", price: 1800, category: "Gadgets", image: "images/webcam.jpg" },
{ id: 170, name: "Projector", price: 12000, category: "Gadgets", image: "images/projector.jpg" },
];

/* ================= DISPLAY PRODUCTS ================= */
function displayProducts(list) {
    const container = document.getElementById("productContainer");
    container.innerHTML = "";

    list.forEach(p => {
        container.innerHTML += `
            <div class="product">
                <img src="${p.image}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `;
    });
}

displayProducts(products);

/* ================= SEARCH ================= */
function searchProducts() {
    const value = document.getElementById("searchInput").value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(value));
    displayProducts(filtered);
}

/* ================= FILTER ================= */
function filterProducts() {
    const category = document.getElementById("categoryFilter").value;

    if (category === "all") {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

/* ================= CART ================= */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id) {
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        const product = products.find(p => p.id === id);
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(p => p.id !== id);
    saveCart();
    updateCart();
}

function changeQty(id, change) {
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        saveCart();
        updateCart();
    }
}

function updateCart() {
    const cartDiv = document.getElementById("cartItems");
    const totalDiv = document.getElementById("totalPrice");

    cartDiv.innerHTML = "";
    let total = 0;

    cart.forEach(p => {
        total += p.price * p.quantity;

        cartDiv.innerHTML += `
            <div>
                <h4>${p.name}</h4>
                <p>₹${p.price} x ${p.quantity}</p>
                <button onclick="changeQty(${p.id},1)">+</button>
                <button onclick="changeQty(${p.id},-1)">-</button>
                <button onclick="removeFromCart(${p.id})">Remove</button>
            </div>
        `;
    });

    totalDiv.innerText = total;
}

updateCart();

/* ================= CART PANEL ================= */
function toggleCart() {
    document.getElementById("cartPanel").classList.toggle("active");
}

/* ================= CHECKOUT ================= */
function goToCheckout() {
    document.getElementById("storePage").classList.remove("active");
    document.getElementById("checkoutPage").classList.add("active");

    let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.getElementById("checkoutTotal").innerText = total;
}

/* ================= PAYMENT ================= */
function payNow() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    document.getElementById("paymentMessage").innerText = "Payment Successful!";
    cart = [];
    saveCart();
    updateCart();
}

/* ================= BACK ================= */
function backToStore() {
    document.getElementById("checkoutPage").classList.remove("active");
    document.getElementById("storePage").classList.add("active");
}