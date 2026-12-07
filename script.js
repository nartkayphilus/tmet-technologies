/* =====================================================
   TMET TECHNOLOGIES
   MULTI-PAGE ONLINE STORE
   Version 2.0
===================================================== */


/* =====================================================
   1. BUSINESS CONFIGURATION
===================================================== */

const TMET_CONFIG = {
    whatsappNumber: "+233 502 055 809",
    currency: "GHS",
    country: "GH"
};


/* =====================================================
   2. PRODUCT DATABASE
   ---------------------------------------------------
   HOW IT WORKS
   Every product is added with a COST price (what you pay
   your supplier). The selling price is always calculated
   automatically as cost + 10%, so you never type a selling
   price yourself.

   IMPORTANT - PLACEHOLDER DATA
   The model names are real products from many brands. The
   COST PRICES (in Ghana cedis) and the exact configurations
   are rough AI estimates of the market, so the store looks
   complete today. Before you take
   real orders:
     - Replace each cost with what your supplier charges.
     - Delete models you do not actually stock.
     - Confirm condition (brand new / UK-used / refurbished)
       for older models such as iPhone XR to 13.

   PRODUCT PHOTOS
   I cannot copy photos from manufacturer or retailer sites
   (they are copyrighted), so no wrong photo is ever shown.
   Instead:
     1. Put your own / supplier-approved photo in the folder
        images/products/ named exactly like the "photo" name
        in photo-list.txt (for example iphone-17-pro-max.jpg).
        One photo per model is shared by all its variants.
     2. Add that name (without .jpg) to AVAILABLE_PHOTOS
        below.
   Until a photo is added, the product shows a clean card with
   its brand and exact model name - never a different product.
===================================================== */

/* Anti-clickjacking: if another website loads this store inside a
   hidden frame, break out of it (or hide the page). */

if (window.top !== window.self) {

    try {
        window.top.location.href = window.self.location.href;
    } catch (error) {
        document.documentElement.style.display = "none";
    }

}

/* ---------------------------------------------------------
   PRODUCT SPECIFICATIONS: extra details you add yourself.
   The website already fills in what the product data holds
   (processor, RAM, storage, screen size, phone storage and
   so on). Anything else, such as battery, colour or
   generation, is added here, so nothing is invented.

   Key = the model name (applies to every storage option of
   that model, e.g. "Apple iPhone 18 Pro Max") OR one exact
   product name (e.g. "Apple iPhone 18 Pro Max 256GB").
   Each line is [label, value]. Use the same label to replace
   a value the website filled in automatically.

   Examples:
   "Apple iPhone 18 Pro Max": [
       ["Colour", "Natural Titanium, Black Titanium"],
       ["Battery", "5,000 mAh"],
       ["Generation", "2026, 18th generation"],
   ],
   "Asus Vivobook 15 X1504": [
       ["Battery", "42 Wh"],
       ["Colour", "Silver"],
   ],
   Laptop batteries are measured in Wh (watt-hours).
   Phone batteries are measured in mAh (milliamp-hours).
   Battery health (%) only applies to used or refurbished items.
   --------------------------------------------------------- */

// Full descriptions for products whose supplier text was only a short line.
const DESCRIPTION_OVERRIDES = {
    "Samsung Sound Tower MX-T50": "A large party speaker with powerful bass, built-in party lights and Bluetooth, so you can play music straight from a phone.",
    "Garmin Forerunner 165": "A GPS running smartwatch with a bright AMOLED display, training readiness and sleep tracking for runners.",
    "Garmin Instinct 3": "A rugged GPS smartwatch built for outdoor use, with long battery life, health tracking and a tough, weather-resistant body.",
    "Garmin Vivosmart 5": "A slim fitness tracker that records heart rate, sleep and daily activity, with a long-lasting battery.",
    "Fitbit Inspire 3": "A slim fitness tracker that records heart rate, sleep and workouts, with a long battery life and a bright display.",
    "EcoFlow Trail 300 DC Power Station": "A portable power station for camping and outdoor use, with DC outputs for charging small devices and gear away from the grid.",
};

const SPEC_OVERRIDES = {
    // "Model name": [["Label", "Value"]],
};


const AVAILABLE_PHOTOS = new Set([
    // "iphone-17-pro-max",
    // "hp-pavilion-15",
]);


/* ---- data: phones_a ---- */
const PHONES_A = [
// ---------------- APPLE ----------------
["Apple","iPhone 18 Pro Max",25500,["256GB","512GB","1TB"],"Apple's 2026 largest Pro iPhone, aimed at buyers who want the biggest screen and the strongest camera system in the line-up."],
["Apple","iPhone 18 Pro",22500,["256GB","512GB","1TB"],"The 2026 Pro iPhone in the more compact size, with Pro-level performance and cameras that are easier to carry."],
["Apple","iPhone Air",17500,["256GB","512GB","1TB"],"Apple's ultra-thin iPhone with a large 6.5-inch display and a very light titanium frame."],
["Apple","iPhone 17 Pro Max",23000,["256GB","512GB","1TB","2TB"],"2025 flagship with the A19 Pro chip, a 6.9-inch ProMotion display and a triple camera system with long battery life."],
["Apple","iPhone 17 Pro",20500,["256GB","512GB","1TB"],"6.3-inch Pro iPhone with the A19 Pro chip and a three-camera system built around 48MP sensors."],
["Apple","iPhone 17",15000,["256GB","512GB"],"The standard 2025 iPhone with a bright 6.3-inch 120Hz display and a 48MP dual camera system."],
["Apple","iPhone 16e",9500,["128GB","256GB","512GB"],"Value-focused iPhone with the A18 chip, a 6.1-inch OLED display and USB-C charging."],
["Apple","iPhone 16 Pro Max",19500,["256GB","512GB","1TB"],"6.9-inch Pro display, A18 Pro chip and a 5x telephoto camera, with the Camera Control button."],
["Apple","iPhone 16 Pro",16500,["128GB","256GB","512GB","1TB"],"6.3-inch titanium Pro iPhone with 4K 120fps video recording and a 5x telephoto lens."],
["Apple","iPhone 16 Plus",12800,["128GB","256GB","512GB"],"Large 6.7-inch screen with the A18 chip and an all-day battery, good for video and games."],
["Apple","iPhone 16",11500,["128GB","256GB","512GB"],"A18 chip, 6.1-inch Super Retina XDR display and a 48MP Fusion camera for everyday use."],
["Apple","iPhone 15 Pro Max",15500,["256GB","512GB","1TB"],"Titanium design, A17 Pro chip and a 5x telephoto camera, still a very capable USB-C flagship."],
["Apple","iPhone 15 Pro",12500,["128GB","256GB","512GB","1TB"],"Lightweight titanium frame with the A17 Pro chip and a 48MP main camera."],
["Apple","iPhone 15 Plus",9800,["128GB","256GB","512GB"],"6.7-inch display, A16 Bionic chip and Dynamic Island with excellent battery life."],
["Apple","iPhone 15",8800,["128GB","256GB","512GB"],"A16 Bionic chip, Dynamic Island and a 48MP main camera with USB-C charging."],
["Apple","iPhone 14 Pro Max",10500,["128GB","256GB","512GB","1TB"],"6.7-inch ProMotion display with Always-On, A16 Bionic chip and a 48MP camera."],
["Apple","iPhone 14 Pro",9200,["128GB","256GB","512GB","1TB"],"6.1-inch Pro display with Dynamic Island and strong low-light photos."],
["Apple","iPhone 14 Plus",7200,["128GB","256GB","512GB"],"Big 6.7-inch screen and very long battery life from the A15 Bionic chip."],
["Apple","iPhone 14",6200,["128GB","256GB","512GB"],"A15 Bionic chip, Photonic Engine dual camera and crash detection."],
["Apple","iPhone 13 Pro Max",7800,["128GB","256GB","512GB","1TB"],"6.7-inch 120Hz ProMotion display and a triple camera with macro mode."],
["Apple","iPhone 13 Pro",6800,["128GB","256GB","512GB","1TB"],"6.1-inch ProMotion display and stainless steel frame with a triple camera."],
["Apple","iPhone 13",4900,["128GB","256GB","512GB"],"A15 Bionic chip and a strong dual camera, one of the best-value iPhones."],
["Apple","iPhone 13 mini",4000,["128GB","256GB","512GB"],"Compact 5.4-inch iPhone with the same A15 Bionic chip as the iPhone 13."],
["Apple","iPhone 12 Pro Max",5800,["128GB","256GB","512GB"],"6.7-inch OLED display, 5G and a LiDAR scanner for better low-light focus."],
["Apple","iPhone 12 Pro",4900,["128GB","256GB","512GB"],"Stainless steel design with 5G and a triple camera system with LiDAR."],
["Apple","iPhone 12",3600,["64GB","128GB","256GB"],"A14 Bionic chip, OLED display and 5G in a slim design."],
["Apple","iPhone 12 mini",3000,["64GB","128GB","256GB"],"The smallest 5G iPhone, with an OLED display in a pocket-friendly body."],
["Apple","iPhone 11 Pro Max",3900,["64GB","256GB","512GB"],"6.5-inch OLED display, triple camera and long battery life."],
["Apple","iPhone 11 Pro",3400,["64GB","256GB","512GB"],"5.8-inch OLED display with a triple camera and the A13 Bionic chip."],
["Apple","iPhone 11",2700,["64GB","128GB","256GB"],"6.1-inch Liquid Retina display and a dual camera with Night mode."],
["Apple","iPhone XS Max",2600,["64GB","256GB","512GB"],"Large 6.5-inch OLED display with Face ID and a dual camera."],
["Apple","iPhone XS",2200,["64GB","256GB","512GB"],"5.8-inch OLED display and A12 Bionic chip in a compact body."],
["Apple","iPhone XR",1800,["64GB","128GB","256GB"],"6.1-inch Liquid Retina display with Face ID and a long-lasting battery."],
["Apple","iPhone X",1700,["64GB","256GB"],"The first iPhone with Face ID and an edge-to-edge OLED display."],
["Apple","iPhone 8 Plus",1400,["64GB","128GB","256GB"],"5.5-inch Retina display with Touch ID and a dual rear camera."],
["Apple","iPhone 8",1100,["64GB","128GB","256GB"],"4.7-inch iPhone with Touch ID, wireless charging and the A11 Bionic chip."],
["Apple","iPhone 7 Plus",900,["32GB","128GB","256GB"],"Dual-camera iPhone with a 5.5-inch display, a budget way into the iPhone ecosystem."],
["Apple","iPhone 7",750,["32GB","128GB","256GB"],"Water-resistant 4.7-inch iPhone with a solid single camera."],
["Apple","iPhone SE (3rd Gen)",2800,["64GB","128GB","256GB"],"Compact 4.7-inch iPhone with Touch ID and the A15 Bionic chip."],
["Apple","iPhone SE (2nd Gen)",1500,["64GB","128GB","256GB"],"Small and affordable iPhone with Touch ID and the A13 Bionic chip."],
// ---------------- SAMSUNG S / FOLD ----------------
["Samsung","Galaxy S25 Ultra",19000,["256GB","512GB","1TB"],"2025 flagship with a 6.9-inch AMOLED display, built-in S Pen and a 200MP main camera."],
["Samsung","Galaxy S25 Edge",13500,["256GB","512GB"],"Very slim 2025 Galaxy flagship with a large display and a 200MP camera."],
["Samsung","Galaxy S25+",14000,["256GB","512GB"],"6.7-inch Dynamic AMOLED display with Galaxy AI and a powerful triple camera."],
["Samsung","Galaxy S25",11500,["128GB","256GB","512GB"],"Compact 6.2-inch flagship with Galaxy AI and a bright 120Hz display."],
["Samsung","Galaxy S25 FE",8200,["128GB","256GB"],"Fan Edition of the S25 with flagship-style features at a lower price."],
["Samsung","Galaxy S24 Ultra",15500,["256GB","512GB","1TB"],"Titanium frame, S Pen and a 200MP camera with strong zoom."],
["Samsung","Galaxy S24+",11500,["256GB","512GB"],"6.7-inch QHD+ display with Galaxy AI features."],
["Samsung","Galaxy S24",9000,["128GB","256GB","512GB"],"Compact flagship with a 6.2-inch 120Hz display and versatile triple camera."],
["Samsung","Galaxy S24 FE",7500,["128GB","256GB"],"6.7-inch AMOLED display and triple camera at a friendlier price."],
["Samsung","Galaxy S23 Ultra",10500,["256GB","512GB","1TB"],"6.8-inch display with S Pen and a 200MP camera, still a top performer."],
["Samsung","Galaxy S23+",7800,["256GB","512GB"],"Larger 6.6-inch S23 with a bigger battery."],
["Samsung","Galaxy S23",6500,["128GB","256GB"],"Compact and fast flagship with a great camera."],
["Samsung","Galaxy S23 FE",5200,["128GB","256GB"],"Flagship-style Galaxy with a 6.4-inch 120Hz display."],
["Samsung","Galaxy S22 Ultra",7200,["128GB","256GB","512GB","1TB"],"Note-style flagship with a built-in S Pen and quad camera."],
["Samsung","Galaxy S22+",5300,["128GB","256GB"],"6.6-inch AMOLED flagship with a triple camera."],
["Samsung","Galaxy S22",4400,["128GB","256GB"],"Compact 6.1-inch flagship with a premium build."],
["Samsung","Galaxy S21 Ultra",5000,["128GB","256GB","512GB"],"6.8-inch display, S Pen support and a 108MP camera."],
["Samsung","Galaxy S21+",3500,["128GB","256GB"],"6.7-inch 120Hz display with a triple camera."],
["Samsung","Galaxy S21",3000,["128GB","256GB"],"Flat 6.2-inch 120Hz flagship with a triple camera."],
["Samsung","Galaxy S21 FE",3200,["128GB","256GB"],"Fan Edition with a large 6.4-inch display and strong battery."],
["Samsung","Galaxy S20 Ultra",3600,["128GB","256GB","512GB"],"6.9-inch flagship with 100x Space Zoom."],
["Samsung","Galaxy S20+",2600,["128GB","256GB","512GB"],"6.7-inch 120Hz display with 5G and a triple camera."],
["Samsung","Galaxy S20 FE",2500,["128GB","256GB"],"Fan Edition with a 6.5-inch Super AMOLED display."],
["Samsung","Galaxy Z Fold7",28000,["256GB","512GB","1TB"],"Thin, light foldable with a large inner screen for multitasking."],
["Samsung","Galaxy Z Flip7",14500,["256GB","512GB"],"Pocket-sized foldable with a bigger cover screen."],
["Samsung","Galaxy Z Flip7 FE",11000,["128GB","256GB"],"More affordable Flip foldable with the signature clamshell design."],
["Samsung","Galaxy Z Fold6",20500,["256GB","512GB","1TB"],"Foldable with a 7.6-inch inner display and durable build."],
["Samsung","Galaxy Z Flip6",10500,["256GB","512GB"],"Fashionable clamshell foldable with a useful cover screen."],
["Samsung","Galaxy Z Fold5",14500,["256GB","512GB","1TB"],"Slimmer Fold with a flat-folding hinge and large inner display."],
["Samsung","Galaxy Z Flip5",7800,["256GB","512GB"],"Flip foldable with the larger Flex Window cover screen."],
["Samsung","Galaxy Z Fold4",11000,["256GB","512GB","1TB"],"Fold with improved multitasking and a taskbar for large-screen use."],
["Samsung","Galaxy Z Flip4",5800,["128GB","256GB","512GB"],"Compact foldable with a bigger battery than its predecessor."],
["Samsung","Galaxy Z Fold3",7500,["256GB","512GB"],"First water-resistant Fold with S Pen support."],
["Samsung","Galaxy Z Flip3",3900,["128GB","256GB"],"Water-resistant compact foldable with a handy cover display."],
["Samsung","Galaxy Note 20 Ultra",3800,["256GB","512GB"],"Large 6.9-inch display with the S Pen for note-taking and sketching."],
["Samsung","Galaxy Note 20",2900,["256GB"],"6.7-inch Note with S Pen and a triple camera."],
// ---------------- SAMSUNG A ----------------
["Samsung","Galaxy A56",5200,["8GB RAM / 128GB","8GB RAM / 256GB","12GB RAM / 256GB"],"Mid-range Galaxy with a 6.7-inch Super AMOLED 120Hz display and a 50MP camera."],
["Samsung","Galaxy A36",4200,["8GB RAM / 128GB","8GB RAM / 256GB"],"5G Galaxy A-series with a bright AMOLED display and fast charging."],
["Samsung","Galaxy A26",3200,["6GB RAM / 128GB","8GB RAM / 256GB"],"Affordable 5G Galaxy with a 6.7-inch AMOLED display."],
["Samsung","Galaxy A16",2200,["4GB RAM / 128GB","6GB RAM / 128GB","8GB RAM / 256GB"],"Value Galaxy with a big Super AMOLED screen and years of software updates."],
["Samsung","Galaxy A06",1250,["4GB RAM / 64GB","4GB RAM / 128GB","6GB RAM / 128GB"],"Entry-level Galaxy with a big battery for everyday calls and WhatsApp."],
["Samsung","Galaxy A55",4600,["8GB RAM / 128GB","8GB RAM / 256GB","12GB RAM / 256GB"],"Metal-frame mid-ranger with a 6.6-inch AMOLED display."],
["Samsung","Galaxy A35",3500,["6GB RAM / 128GB","8GB RAM / 128GB","8GB RAM / 256GB"],"Reliable 5G mid-range Galaxy with a vibrant screen."],
["Samsung","Galaxy A25",2500,["6GB RAM / 128GB","8GB RAM / 256GB"],"Mid-range Galaxy with a smooth 120Hz Super AMOLED display."],
["Samsung","Galaxy A15",1900,["4GB RAM / 128GB","6GB RAM / 128GB","8GB RAM / 256GB"],"Budget Galaxy with a 6.5-inch AMOLED display."],
["Samsung","Galaxy A05s",1250,["4GB RAM / 64GB","4GB RAM / 128GB"],"Affordable Galaxy with a large 90Hz screen."],
["Samsung","Galaxy A05",1000,["4GB RAM / 64GB","4GB RAM / 128GB"],"Basic Galaxy for calls, messages and social apps."],
["Samsung","Galaxy A54",3600,["8GB RAM / 128GB","8GB RAM / 256GB"],"Water-resistant mid-ranger with a stabilised camera."],
["Samsung","Galaxy A34",2800,["6GB RAM / 128GB","8GB RAM / 256GB"],"5G Galaxy with a 6.6-inch Super AMOLED display."],
["Samsung","Galaxy A24",2000,["4GB RAM / 128GB","6GB RAM / 128GB"],"Value Galaxy with a 90Hz AMOLED display."],
["Samsung","Galaxy A14",1500,["4GB RAM / 64GB","4GB RAM / 128GB","6GB RAM / 128GB"],"Budget Galaxy with a large 6.6-inch screen and 50MP camera."],
["Samsung","Galaxy A04",900,["3GB RAM / 32GB","4GB RAM / 64GB"],"Entry Galaxy for simple everyday smartphone use."],
["Samsung","Galaxy A04s",1000,["3GB RAM / 32GB","4GB RAM / 64GB"],"Entry Galaxy with a large HD+ display and a 50MP main camera."],
["Samsung","Galaxy A73 5G",3000,["8GB RAM / 128GB","8GB RAM / 256GB"],"Large-screen mid-range 5G Galaxy with a 108MP camera."],
["Samsung","Galaxy A53 5G",2400,["6GB RAM / 128GB","8GB RAM / 256GB"],"Popular 5G Galaxy with a 120Hz Super AMOLED display."],
["Samsung","Galaxy A33 5G",1900,["6GB RAM / 128GB","8GB RAM / 128GB"],"5G Galaxy with a water-resistant body."],
["Samsung","Galaxy A23",1400,["4GB RAM / 64GB","6GB RAM / 128GB"],"Mid-range Galaxy with a 90Hz display."],
["Samsung","Galaxy A13",1200,["4GB RAM / 64GB","4GB RAM / 128GB"],"Affordable Galaxy with a big battery."],
["Samsung","Galaxy A03",800,["3GB RAM / 32GB","4GB RAM / 64GB"],"Basic budget Galaxy for first-time smartphone users."],
["Samsung","Galaxy A52",2000,["6GB RAM / 128GB","8GB RAM / 256GB"],"Water-resistant Galaxy with optical image stabilisation."],
["Samsung","Galaxy A32",1500,["4GB RAM / 64GB","6GB RAM / 128GB"],"Mid-range Galaxy with a 6.4-inch Super AMOLED display."],
["Samsung","Galaxy A22",1200,["4GB RAM / 64GB","4GB RAM / 128GB"],"Budget Galaxy with a 90Hz display."],
["Samsung","Galaxy A12",950,["3GB RAM / 32GB","4GB RAM / 64GB","4GB RAM / 128GB"],"Popular budget Galaxy with a big battery."],
["Samsung","Galaxy A02s",800,["3GB RAM / 32GB","4GB RAM / 64GB"],"Simple entry-level Galaxy with a large screen."],
["Samsung","Galaxy A71",1800,["6GB RAM / 128GB","8GB RAM / 128GB"],"Large-screen Galaxy with a quad camera."],
["Samsung","Galaxy A51",1500,["4GB RAM / 128GB","6GB RAM / 128GB","8GB RAM / 128GB"],"Well-known mid-range Galaxy with a Super AMOLED display."],
// ---------------- SAMSUNG M / XCOVER ----------------
["Samsung","Galaxy M55",3800,["8GB RAM / 128GB","8GB RAM / 256GB","12GB RAM / 256GB"],"M-series Galaxy with a 6.7-inch AMOLED display and large battery."],
["Samsung","Galaxy M35",2900,["6GB RAM / 128GB","8GB RAM / 128GB","8GB RAM / 256GB"],"Long-lasting battery and AMOLED screen in an affordable package."],
["Samsung","Galaxy M15",1800,["4GB RAM / 128GB","6GB RAM / 128GB"],"Budget M-series with a 6000mAh battery."],
["Samsung","Galaxy M14",1500,["4GB RAM / 64GB","4GB RAM / 128GB","6GB RAM / 128GB"],"Big-battery budget Galaxy aimed at heavy users."],
["Samsung","Galaxy M54",3200,["8GB RAM / 128GB","8GB RAM / 256GB"],"6000mAh battery with a Super AMOLED Plus display."],
["Samsung","Galaxy M34",2400,["6GB RAM / 128GB","8GB RAM / 128GB"],"M-series with a Super AMOLED screen and a large battery."],
["Samsung","Galaxy M13",1200,["4GB RAM / 64GB","4GB RAM / 128GB","6GB RAM / 128GB"],"Entry M-series with a long battery life."],
["Samsung","Galaxy XCover7",5200,["6GB RAM / 128GB"],"Rugged Galaxy with a removable battery and dust and water resistance."],
["Samsung","Galaxy XCover6 Pro",4800,["6GB RAM / 128GB"],"Tough phone built for field and work use."],
// ---------------- GOOGLE PIXEL ----------------
["Google","Pixel 10 Pro XL",19500,["256GB","512GB","1TB"],"Largest 2025 Pixel with the Tensor G5 chip and a superb camera."],
["Google","Pixel 10 Pro",17500,["256GB","512GB","1TB"],"2025 Pro Pixel with the best of Google AI features and a pro camera system."],
["Google","Pixel 10",12500,["128GB","256GB"],"Core 2025 Pixel with a refined camera and clean Android."],
["Google","Pixel 10 Pro Fold",30000,["256GB","512GB","1TB"],"Foldable Pixel with a large inner display for multitasking."],
["Google","Pixel 9 Pro XL",14500,["128GB","256GB","512GB","1TB"],"Large Pixel with a high-quality display and Gemini AI features."],
["Google","Pixel 9 Pro",12500,["128GB","256GB","512GB","1TB"],"Pro camera system in a more compact body."],
["Google","Pixel 9",9000,["128GB","256GB"],"Slim flagship with excellent photos and a smooth display."],
["Google","Pixel 9 Pro Fold",20500,["256GB","512GB"],"Pixel foldable with a thin design and a bright inner screen."],
["Google","Pixel 9a",6200,["128GB","256GB"],"Affordable Pixel with a great camera and long software support."],
["Google","Pixel 8 Pro",9500,["128GB","256GB","512GB","1TB"],"Pro Pixel with a temperature sensor and a triple camera."],
["Google","Pixel 8",6800,["128GB","256GB"],"Compact Pixel with strong photo processing."],
["Google","Pixel 8a",5200,["128GB","256GB"],"Budget-friendly Pixel with seven years of updates."],
["Google","Pixel 7 Pro",5500,["128GB","256GB","512GB"],"Large Pixel with a telephoto camera and a Tensor G2 chip."],
["Google","Pixel 7",4000,["128GB","256GB"],"Pixel with an excellent camera and clean software."],
["Google","Pixel 7a",3600,["128GB"],"Affordable Pixel with wireless charging and a strong main camera."],
["Google","Pixel 6 Pro",3800,["128GB","256GB","512GB"],"First Pixel with Tensor and a large 120Hz display."],
["Google","Pixel 6",2800,["128GB","256GB"],"Bold-design Pixel with the Tensor chip."],
["Google","Pixel 6a",2300,["128GB"],"Compact Pixel with a great camera at a low price."],
["Google","Pixel Fold",12500,["256GB","512GB"],"Google's first foldable with a wide inner display."],
// ---------------- MOTOROLA ----------------
["Motorola","Razr 60 Ultra",13500,["16GB RAM / 512GB"],"Premium flip phone with a large cover display."],
["Motorola","Razr 50 Ultra",11000,["12GB RAM / 256GB","12GB RAM / 512GB"],"Flip phone with the largest cover screen in the Razr range."],
["Motorola","Razr 50",6500,["8GB RAM / 256GB"],"More affordable foldable flip phone with a handy cover display."],
["Motorola","Razr 40 Ultra",7800,["8GB RAM / 256GB","8GB RAM / 512GB"],"Foldable flip phone with a big external display."],
["Motorola","Edge 60 Pro",6800,["12GB RAM / 256GB","12GB RAM / 512GB"],"Curved pOLED display and a strong triple camera."],
["Motorola","Edge 50 Pro",5200,["12GB RAM / 256GB","12GB RAM / 512GB"],"Premium mid-range with fast wired and wireless charging."],
["Motorola","Edge 50 Fusion",3300,["8GB RAM / 128GB","12GB RAM / 256GB"],"Curved display and clean Android at a mid-range price."],
["Motorola","Edge 50 Neo",4200,["8GB RAM / 256GB","12GB RAM / 512GB"],"Slim design with a pOLED display and a durable build."],
["Motorola","Edge 40 Neo",3100,["8GB RAM / 128GB","12GB RAM / 256GB"],"Slim, water-resistant phone with a curved display."],
["Motorola","Moto G85",2600,["8GB RAM / 128GB","8GB RAM / 256GB","12GB RAM / 256GB"],"Curved pOLED display and clean software in the G range."],
["Motorola","Moto G84",2200,["8GB RAM / 256GB","12GB RAM / 256GB"],"Smooth 120Hz pOLED display and a large battery."],
["Motorola","Moto G75",2800,["8GB RAM / 128GB","8GB RAM / 256GB"],"5G phone with a 120Hz display and a big battery."],
["Motorola","Moto G55",2000,["8GB RAM / 128GB","8GB RAM / 256GB"],"5G Moto G with a 120Hz display."],
["Motorola","Moto G54",1900,["8GB RAM / 128GB","8GB RAM / 256GB","12GB RAM / 256GB"],"5G phone with a big battery and a smooth 120Hz screen."],
["Motorola","Moto G35",1500,["4GB RAM / 128GB","8GB RAM / 128GB"],"Affordable 5G phone with a 120Hz display."],
["Motorola","Moto G24",1100,["4GB RAM / 128GB","8GB RAM / 128GB"],"Budget Moto G with a 90Hz display and a big battery."],
["Motorola","Moto G15",950,["4GB RAM / 128GB","8GB RAM / 256GB"],"Entry-level Moto G with a large 6.7-inch screen."],
["Motorola","Moto G05",800,["4GB RAM / 64GB","4GB RAM / 128GB"],"Simple, budget phone with clean Android."],
["Motorola","Moto G Power 2024",1900,["8GB RAM / 128GB","8GB RAM / 256GB"],"Battery-focused Moto G with multi-day life."],
// ---------------- NOKIA ----------------
["Nokia","G60 5G",2300,["6GB RAM / 128GB"],"5G Nokia with a 120Hz display and a repairable design."],
["Nokia","G42 5G",1500,["4GB RAM / 128GB","6GB RAM / 128GB"],"Repairable 5G Nokia with a three-year update promise."],
["Nokia","G22",1000,["4GB RAM / 64GB","4GB RAM / 128GB"],"Easy-to-repair Nokia with a long-lasting battery."],
["Nokia","G21",1000,["4GB RAM / 64GB","4GB RAM / 128GB"],"Nokia with a three-day battery claim and a large display."],
["Nokia","G11 Plus",850,["3GB RAM / 32GB","4GB RAM / 64GB"],"Budget Nokia with a large screen and a 50MP camera."],
["Nokia","C32",800,["3GB RAM / 64GB","4GB RAM / 64GB"],"Basic Nokia with a 50MP camera and a durable body."],
["Nokia","C22",650,["2GB RAM / 64GB","3GB RAM / 64GB"],"Entry-level Nokia with a simple Android experience."],
["Nokia","C12",450,["2GB RAM / 32GB","2GB RAM / 64GB"],"Affordable Nokia for first-time smartphone users."],
["Nokia","XR21",3500,["6GB RAM / 128GB"],"Rugged Nokia built to survive drops, water and dust."],
["Nokia","X30 5G",3000,["6GB RAM / 128GB","8GB RAM / 256GB"],"Premium Nokia with an AMOLED screen and eco-friendly materials."],
// ---------------- SONY ----------------
["Sony","Xperia 1 VII",18500,["12GB RAM / 256GB","12GB RAM / 512GB"],"Creator-focused flagship with a 4K-class camera system."],
["Sony","Xperia 1 VI",14500,["12GB RAM / 256GB","12GB RAM / 512GB"],"Flagship with a tall display and advanced camera tools."],
["Sony","Xperia 1 V",11500,["12GB RAM / 256GB","12GB RAM / 512GB"],"Pro-style camera phone with a 4K OLED display."],
["Sony","Xperia 5 V",8800,["8GB RAM / 128GB","8GB RAM / 256GB"],"Compact Xperia flagship with a headphone jack."],
["Sony","Xperia 10 VI",3800,["8GB RAM / 128GB"],"Lightweight mid-range Xperia with a long-lasting battery."],
["Sony","Xperia 10 V",3200,["6GB RAM / 128GB"],"Light and slim Xperia with a 6.1-inch OLED display."],
["Sony","Xperia 1 IV",8000,["12GB RAM / 256GB","12GB RAM / 512GB"],"Flagship with a continuous optical zoom lens."],
["Sony","Xperia 5 IV",6000,["8GB RAM / 128GB","8GB RAM / 256GB"],"Compact flagship with a 6.1-inch 120Hz display."],
["Sony","Xperia 10 IV",2800,["6GB RAM / 128GB"],"Lightweight 5G Xperia for everyday use."]
];


/* ---- data: phones_b ---- */
const PHONES_B = [

    // ---------------- TECNO ----------------
    ["Tecno", "Spark Go 2024", 750, ["3GB RAM / 64GB", "4GB RAM / 128GB"], "Entry-level Spark Go with a large HD+ display and a big battery, aimed at first-time smartphone buyers and everyday calls and social apps."],
    ["Tecno", "Spark Go 2025", 850, ["4GB RAM / 64GB", "4GB RAM / 128GB", "6GB RAM / 128GB"], "Newer Spark Go with a smooth large screen and long battery life at a very low price, good for WhatsApp, YouTube and light use."],
    ["Tecno", "Spark 10", 1050, ["4GB RAM / 128GB", "8GB RAM / 128GB"], "Budget Spark with a 90Hz display and a 50MP-class main camera, a popular choice for students and first-time upgraders."],
    ["Tecno", "Spark 10 Pro", 1450, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Spark 10 Pro adds a high-resolution selfie camera and more memory, built for social media and content creation on a budget."],
    ["Tecno", "Spark 20", 1200, ["4GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "Spark 20 offers a 90Hz screen, large storage options and a long-lasting battery for everyday use."],
    ["Tecno", "Spark 20 Pro", 1750, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "A stylish mid-range Spark with a large display and fast performance for gaming and multitasking."],
    ["Tecno", "Spark 20C", 1000, ["4GB RAM / 64GB", "4GB RAM / 128GB", "8GB RAM / 128GB"], "Affordable Spark 20C with a big screen and plenty of storage for apps, photos and video."],
    ["Tecno", "Spark 30", 1400, ["4GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "Spark 30 brings a modern design, smooth display and good battery life to the budget segment."],
    ["Tecno", "Spark 30C", 1150, ["4GB RAM / 128GB", "6GB RAM / 128GB", "8GB RAM / 256GB"], "A value-focused Spark 30 variant with a large screen and dependable everyday performance."],
    ["Tecno", "Spark 30 Pro", 2000, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "Spark 30 Pro steps up to a brighter display and stronger performance for gaming and photography."],
    ["Tecno", "Spark 40", 1600, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Latest-generation Spark with a smooth display, strong battery and plenty of storage for the price."],
    ["Tecno", "Spark 40 Pro+", 2500, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "Top Spark 40 model with a premium design and more power, ideal for social media creators."],
    ["Tecno", "Camon 20", 2100, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Camera-focused Camon with a high-resolution main sensor and a clear selfie camera for portraits."],
    ["Tecno", "Camon 20 Pro", 2700, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "Camon 20 Pro focuses on photography with OIS-assisted video and a bright AMOLED screen."],
    ["Tecno", "Camon 30", 2600, ["8GB RAM / 256GB", "12GB RAM / 256GB", "12GB RAM / 512GB"], "Camon 30 is built around its camera, with a slim body and fast charging."],
    ["Tecno", "Camon 30 Pro", 3500, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "Camon 30 Pro adds a premium design and a stronger camera system for photography fans."],
    ["Tecno", "Camon 30 Premier", 4800, ["12GB RAM / 512GB"], "Flagship Camon 30 with a large sensor camera system and high-end build for serious mobile photography."],
    ["Tecno", "Camon 40", 2900, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "Camon 40 offers a refined design, strong cameras and fast charging in the mid-range."],
    ["Tecno", "Camon 40 Pro", 3600, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "Camera-first Camon 40 Pro with a bright curved AMOLED display and fast performance."],
    ["Tecno", "Pova 5", 2200, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Gaming-oriented Pova with a large battery and a 120Hz display for smooth play."],
    ["Tecno", "Pova 5 Pro", 2700, ["8GB RAM / 256GB"], "Pova 5 Pro adds fast charging and a distinctive lit back design aimed at gamers."],
    ["Tecno", "Pova 6", 2400, ["8GB RAM / 128GB", "8GB RAM / 256GB", "12GB RAM / 256GB"], "Pova 6 delivers strong gaming performance and a big battery in the mid-range."],
    ["Tecno", "Pova 6 Pro", 3000, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "Pova 6 Pro with a large battery, fast charging and a bright AMOLED display for gaming."],
    ["Tecno", "Pova 7", 2500, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Pova 7 continues the gaming line with a big battery and smooth screen."],
    ["Tecno", "Phantom V Fold", 9500, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "Tecno's first foldable, offering a tablet-sized inner display and a premium build."],
    ["Tecno", "Phantom V Flip", 5200, ["8GB RAM / 256GB"], "Clamshell foldable from Tecno with a pocketable form factor and a cover screen."],
    ["Tecno", "Phantom X2", 5500, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "Premium Phantom with a curved AMOLED display and a strong portrait-focused camera."],
    ["Tecno", "Pop 7", 650, ["2GB RAM / 64GB", "3GB RAM / 64GB"], "Simple entry-level phone with a large display for calls, messaging and basic apps."],
    ["Tecno", "Pop 8", 700, ["3GB RAM / 64GB", "4GB RAM / 128GB"], "Pop 8 is an affordable starter phone with a big screen and dependable battery."],
    ["Tecno", "Pop 9", 800, ["3GB RAM / 64GB", "4GB RAM / 128GB"], "Pop 9 offers a modern look and a smooth display for first-time smartphone users."],

    // ---------------- INFINIX ----------------
    ["Infinix", "Smart 7", 750, ["2GB RAM / 64GB", "3GB RAM / 64GB", "4GB RAM / 128GB"], "Entry-level Smart with a big display and long battery life for basic daily needs."],
    ["Infinix", "Smart 8", 850, ["3GB RAM / 64GB", "4GB RAM / 128GB", "4GB RAM / 256GB"], "Smart 8 pairs a large screen with generous storage at a very low price."],
    ["Infinix", "Smart 8 Plus", 950, ["4GB RAM / 128GB", "4GB RAM / 256GB"], "Smart 8 Plus adds more storage and a stronger battery for light everyday use."],
    ["Infinix", "Smart 9", 950, ["3GB RAM / 64GB", "4GB RAM / 128GB"], "Smart 9 is a budget phone with a large display and long-lasting battery."],
    ["Infinix", "Hot 30", 1050, ["4GB RAM / 128GB", "8GB RAM / 128GB"], "Hot 30 has a 90Hz display and a large battery for streaming and social apps."],
    ["Infinix", "Hot 30i", 850, ["4GB RAM / 64GB", "4GB RAM / 128GB"], "A budget Hot 30 variant with a large display and good battery life."],
    ["Infinix", "Hot 40", 1250, ["4GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "Hot 40 brings a smooth display and strong battery for gaming and multitasking at a low price."],
    ["Infinix", "Hot 40 Pro", 1450, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Hot 40 Pro adds a higher refresh rate display and faster charging."],
    ["Infinix", "Hot 40i", 1000, ["4GB RAM / 64GB", "4GB RAM / 128GB", "8GB RAM / 128GB"], "Hot 40i is a value pick with a large screen and plenty of storage."],
    ["Infinix", "Hot 50", 1400, ["4GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "Hot 50 offers a refreshed design and smooth performance for everyday tasks."],
    ["Infinix", "Hot 50 Pro", 1750, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Slim Hot 50 Pro with a bright AMOLED display and a good main camera."],
    ["Infinix", "Hot 50i", 1050, ["4GB RAM / 128GB", "6GB RAM / 128GB", "8GB RAM / 256GB"], "A budget-friendly Hot 50 with a big battery and large storage."],
    ["Infinix", "Hot 60i", 1250, ["4GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "Newer Hot series phone with a smooth display and good battery life."],
    ["Infinix", "Note 30", 1700, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Note 30 has a large display and fast charging for media and gaming."],
    ["Infinix", "Note 30 Pro", 2100, ["8GB RAM / 256GB"], "Note 30 Pro adds an AMOLED display and fast wired charging."],
    ["Infinix", "Note 40", 2000, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "Note 40 comes with an AMOLED screen and wireless-charging-capable accessories in the Note line."],
    ["Infinix", "Note 40 Pro", 2500, ["8GB RAM / 256GB", "12GB RAM / 256GB", "12GB RAM / 512GB"], "Note 40 Pro features a bright AMOLED display and fast charging in a premium body."],
    ["Infinix", "Note 40 Pro+", 2900, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "Note 40 Pro+ pushes charging speeds and display quality further."],
    ["Infinix", "Note 50", 2400, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Note 50 offers a modern design and smooth performance for everyday use."],
    ["Infinix", "Note 50 Pro", 3000, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "Note 50 Pro adds a premium finish and stronger performance."],
    ["Infinix", "Zero 30 5G", 2800, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "Camera-focused Zero with 5G, a curved AMOLED display and strong video features."],
    ["Infinix", "Zero 40 5G", 3400, ["8GB RAM / 256GB", "12GB RAM / 256GB", "12GB RAM / 512GB"], "Zero 40 5G has a curved AMOLED display and 4K video recording."],
    ["Infinix", "Zero 40 4G", 3000, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "A 4G version of the Zero 40 with a premium display and strong camera."],
    ["Infinix", "GT 20 Pro", 3500, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "Gaming-focused GT phone with a high refresh rate display and a distinctive lit design."],
    ["Infinix", "GT 30 Pro", 4200, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "GT 30 Pro is a gaming phone built for smooth high-frame-rate play."],
    ["Infinix", "Hot 20 Play", 900, ["4GB RAM / 64GB", "4GB RAM / 128GB"], "A budget Hot phone with a large display and big battery."],
    ["Infinix", "Hot 12 Play", 750, ["4GB RAM / 64GB", "4GB RAM / 128GB"], "Older Hot with a large screen and long battery life at an entry-level price."],

    // ---------------- ITEL ----------------
    ["Itel", "A60", 800, ["2GB RAM / 64GB", "3GB RAM / 64GB"], "Basic smartphone with a large display and reliable battery for everyday calls and apps."],
    ["Itel", "A60s", 850, ["3GB RAM / 64GB", "4GB RAM / 128GB"], "A60s offers extra storage options and a long-lasting battery at an entry-level price."],
    ["Itel", "A70", 900, ["3GB RAM / 64GB", "4GB RAM / 128GB", "4GB RAM / 256GB"], "Itel A70 has a big screen and large storage options for budget buyers."],
    ["Itel", "A80", 950, ["4GB RAM / 128GB", "6GB RAM / 256GB"], "Affordable phone with a large display and plenty of storage."],
    ["Itel", "P40", 1000, ["4GB RAM / 64GB", "4GB RAM / 128GB"], "P40 focuses on a huge battery that lasts for days of light use."],
    ["Itel", "P55", 1150, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "P55 is a budget phone with a large battery and a smooth display."],
    ["Itel", "P55+", 1250, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "P55+ adds more memory and charging speed to the P55 line."],
    ["Itel", "S23", 1100, ["4GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "S23 is a stylish budget phone with a clear display and large storage."],
    ["Itel", "S23+", 1350, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "S23+ comes with a curved display and a bigger camera for its price range."],
    ["Itel", "S25 Ultra", 1600, ["8GB RAM / 256GB", "8GB RAM / 512GB"], "S25 Ultra brings a flagship-inspired look to the budget segment."],
    ["Itel", "Vista Q", 600, ["2GB RAM / 64GB"], "A very affordable simple phone for first-time users."],
    ["Itel", "A49", 600, ["2GB RAM / 32GB", "2GB RAM / 64GB"], "A basic budget phone for calls, messaging and light browsing."],
    ["Itel", "A18", 550, ["2GB RAM / 32GB"], "A simple, low-cost entry smartphone."],
    ["Itel", "A04", 500, ["2GB RAM / 32GB"], "A very basic smartphone for calls and messaging."],

    // ---------------- XIAOMI ----------------
    ["Xiaomi", "Redmi 12", 1250, ["4GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "Redmi 12 features a large display and a high-resolution main camera at an accessible price."],
    ["Xiaomi", "Redmi 12C", 900, ["3GB RAM / 64GB", "4GB RAM / 128GB", "6GB RAM / 128GB"], "An entry-level Redmi with a large screen and a big battery."],
    ["Xiaomi", "Redmi 13", 1400, ["6GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "Redmi 13 offers a 6.79-inch display, a 108MP-class camera and good value."],
    ["Xiaomi", "Redmi 13C", 1050, ["4GB RAM / 128GB", "6GB RAM / 128GB", "8GB RAM / 256GB"], "Budget Redmi 13C with a large display and long battery life."],
    ["Xiaomi", "Redmi 14C", 1250, ["4GB RAM / 128GB", "6GB RAM / 128GB", "8GB RAM / 256GB"], "Budget phone with a large 6.88-inch screen and long-lasting battery."],
    ["Xiaomi", "Redmi A3", 750, ["3GB RAM / 64GB", "4GB RAM / 128GB"], "Redmi A3 is an entry-level phone with a large display."],
    ["Xiaomi", "Redmi A5", 800, ["3GB RAM / 64GB", "4GB RAM / 128GB"], "A budget Redmi for everyday calls, WhatsApp and video."],
    ["Xiaomi", "Redmi 10C", 950, ["4GB RAM / 64GB", "4GB RAM / 128GB"], "Redmi 10C offers a big screen and strong battery for the price."],
    ["Xiaomi", "Redmi Note 11", 1500, ["4GB RAM / 64GB", "6GB RAM / 128GB"], "Note 11 has an AMOLED display and fast charging at a mid-range price."],
    ["Xiaomi", "Redmi Note 12", 1900, ["4GB RAM / 128GB", "6GB RAM / 128GB", "8GB RAM / 256GB"], "Redmi Note 12 has an AMOLED display and fast charging."],
    ["Xiaomi", "Redmi Note 12 Pro", 2700, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "Note 12 Pro features a 50MP camera system and an AMOLED display."],
    ["Xiaomi", "Redmi Note 13", 2000, ["6GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "Redmi Note 13 combines an AMOLED display with a high-resolution camera."],
    ["Xiaomi", "Redmi Note 13 Pro", 2900, ["8GB RAM / 128GB", "8GB RAM / 256GB", "12GB RAM / 512GB"], "Note 13 Pro has a 200MP-class camera and fast charging."],
    ["Xiaomi", "Redmi Note 13 Pro+ 5G", 3700, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "A top Note 13 with a curved AMOLED display and very fast charging."],
    ["Xiaomi", "Redmi Note 14", 2200, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "Redmi Note 14 brings a refined design and AMOLED display."],
    ["Xiaomi", "Redmi Note 14 Pro", 3300, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "A popular mid-range phone with a 6.67-inch AMOLED display and a 200MP camera."],
    ["Xiaomi", "Redmi Note 14 Pro+", 4000, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "Top Redmi Note 14 with a premium display, strong camera and fast charging."],
    ["Xiaomi", "Redmi Note 14 5G", 2500, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "5G-capable Note 14 with a large display and solid battery."],
    ["Xiaomi", "Redmi Note 10", 1200, ["4GB RAM / 64GB", "4GB RAM / 128GB", "6GB RAM / 128GB"], "Older Redmi Note with an AMOLED display and good value."],
    ["Xiaomi", "Redmi 9A", 700, ["2GB RAM / 32GB", "4GB RAM / 64GB"], "A very affordable Redmi with a large display and big battery."],
    ["Xiaomi", "Redmi 9C", 750, ["3GB RAM / 64GB", "4GB RAM / 128GB"], "A budget phone with a big screen and long battery life."],
    ["Xiaomi", "Redmi A2", 650, ["2GB RAM / 32GB", "3GB RAM / 64GB"], "Entry-level Redmi for first smartphone buyers."],
    ["Xiaomi", "Redmi A1", 600, ["2GB RAM / 32GB"], "Basic Redmi smartphone for calls and messaging."],
    ["Xiaomi", "Xiaomi 14T", 6500, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "A Leica-co-engineered camera phone with a bright AMOLED display and fast charging."],
    ["Xiaomi", "Xiaomi 14T Pro", 8500, ["12GB RAM / 256GB", "12GB RAM / 512GB", "12GB RAM / 1TB"], "Xiaomi 14T Pro with a high-end chip, Leica camera and fast charging."],
    ["Xiaomi", "Xiaomi 13T", 5000, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "13T has a Leica camera system and a bright AMOLED display."],
    ["Xiaomi", "Xiaomi 14", 8500, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "Compact flagship with a Leica camera and top-tier performance."],
    ["Xiaomi", "Xiaomi 14 Ultra", 12500, ["12GB RAM / 256GB", "16GB RAM / 512GB"], "Camera-focused flagship with a Leica quad-camera system."],
    ["Xiaomi", "Xiaomi 15T", 7500, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "A recent T-series phone from Xiaomi with a Leica-tuned camera."],
    ["Xiaomi", "Xiaomi 15T Pro", 9500, ["12GB RAM / 512GB", "12GB RAM / 1TB"], "The higher-end 15T with strong performance and camera features."],
    ["Xiaomi", "Xiaomi 15", 9800, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "A compact flagship with a Leica camera and fast charging."],

    // ---------------- POCO ----------------
    ["Poco", "C55", 950, ["4GB RAM / 64GB", "6GB RAM / 128GB"], "Budget Poco with a large display and a big battery."],
    ["Poco", "C65", 1000, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "Poco C65 offers a large display and a 50MP camera in the entry-level segment."],
    ["Poco", "C75", 1100, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "A budget Poco with a smooth display and good battery life."],
    ["Poco", "M5", 1500, ["4GB RAM / 128GB", "6GB RAM / 128GB"], "Poco M5 provides a large display and big battery for the price."],
    ["Poco", "M6", 1500, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "Poco M6 is a value phone with a smooth display and strong battery."],
    ["Poco", "M6 Pro", 2000, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "Poco M6 Pro has a high refresh rate display and fast charging."],
    ["Poco", "X5 Pro 5G", 3000, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "Performance-oriented Poco with an AMOLED display and 5G."],
    ["Poco", "X6", 2800, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "Poco X6 offers a flowing AMOLED display and strong performance."],
    ["Poco", "X6 Pro", 3500, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "Poco X6 Pro is built for smooth gaming with fast charging."],
    ["Poco", "X7", 3000, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "A recent Poco X with a bright AMOLED display and fast performance."],
    ["Poco", "X7 Pro", 3800, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "Poco X7 Pro targets gamers with strong performance and a large battery."],
    ["Poco", "F6", 4200, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "Poco F6 is a performance-focused phone with a bright AMOLED display."],
    ["Poco", "F6 Pro", 5500, ["12GB RAM / 256GB", "12GB RAM / 512GB", "16GB RAM / 1TB"], "Poco F6 Pro offers flagship-grade performance at a lower price."],
    ["Poco", "F7", 4500, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "A recent Poco F-series phone with strong gaming performance."],

    // ---------------- OPPO ----------------
    ["Oppo", "A17", 1200, ["4GB RAM / 64GB", "4GB RAM / 128GB"], "Entry-level Oppo with a large display and reliable battery."],
    ["Oppo", "A18", 1250, ["4GB RAM / 64GB", "4GB RAM / 128GB"], "Oppo A18 offers a large display and everyday performance at a low price."],
    ["Oppo", "A38", 1450, ["4GB RAM / 128GB", "6GB RAM / 128GB"], "Oppo A38 offers a large display and fast charging for the price."],
    ["Oppo", "A58", 1800, ["6GB RAM / 128GB", "8GB RAM / 128GB"], "A58 has a smooth display and fast charging in a slim body."],
    ["Oppo", "A78", 2200, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Oppo A78 has an AMOLED display and fast charging for the mid-range."],
    ["Oppo", "A79 5G", 2500, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "A 5G-capable A-series phone with a large display and strong battery."],
    ["Oppo", "A3x", 1250, ["4GB RAM / 64GB", "4GB RAM / 128GB"], "A budget phone with durability features and a large battery."],
    ["Oppo", "A60", 1700, ["6GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "A60 is a mid-range phone with a smooth display and durability features."],
    ["Oppo", "A5 Pro", 2300, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "Rugged mid-range phone with a large battery and water resistance."],
    ["Oppo", "Reno 10", 3800, ["8GB RAM / 256GB"], "Reno 10 is a portrait-focused phone with an AMOLED display."],
    ["Oppo", "Reno 11", 4300, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "Reno 11 offers a curved AMOLED display and a portrait telephoto camera."],
    ["Oppo", "Reno 12", 4800, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "Reno 12 focuses on camera quality and a slim, stylish design."],
    ["Oppo", "Reno 13", 4500, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "A recent Reno with a vibrant AMOLED display and fast charging."],
    ["Oppo", "Find X5 Pro", 8500, ["12GB RAM / 256GB"], "A premium Oppo flagship with a ceramic design and a strong camera."],
    ["Oppo", "Find X8", 9500, ["12GB RAM / 256GB", "16GB RAM / 512GB"], "Oppo's flagship with a Hasselblad-tuned camera system."],

    // ---------------- VIVO ----------------
    ["Vivo", "Y02", 800, ["2GB RAM / 32GB", "3GB RAM / 64GB"], "A very affordable Vivo with a large display and long battery."],
    ["Vivo", "Y17s", 1100, ["4GB RAM / 64GB", "4GB RAM / 128GB", "6GB RAM / 128GB"], "Budget Vivo with a large screen and decent camera."],
    ["Vivo", "Y18", 1150, ["4GB RAM / 128GB", "6GB RAM / 128GB"], "Vivo Y18 offers a large display and big battery."],
    ["Vivo", "Y28", 1500, ["6GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "Y28 has a large screen, big battery and a smooth display."],
    ["Vivo", "Y36", 1700, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Vivo Y36 offers fast charging and a good camera for the price."],
    ["Vivo", "Y200", 2700, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Y200 combines a curved AMOLED display and strong battery."],
    ["Vivo", "Y300", 2800, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Y300 features an AMOLED display and a long-lasting battery."],
    ["Vivo", "V27", 3500, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "V27 is a camera-focused phone with a curved AMOLED display."],
    ["Vivo", "V29", 4200, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "V29 focuses on portrait photography and a slim design."],
    ["Vivo", "V30", 4800, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "V30 features a camera tuned with Zeiss and a curved display."],
    ["Vivo", "V40", 5200, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "V40 is a camera-focused mid-range phone with Zeiss optics."],
    ["Vivo", "X90 Pro", 9500, ["12GB RAM / 256GB"], "A flagship camera phone with a large sensor and Zeiss lenses."],
    ["Vivo", "X200", 9800, ["12GB RAM / 256GB", "16GB RAM / 512GB"], "A flagship with a strong camera system and fast performance."],
    ["Vivo", "T3", 2800, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "T3 is a performance-focused mid-range phone with a bright display."],

    // ---------------- REALME ----------------
    ["Realme", "C30", 800, ["2GB RAM / 32GB", "3GB RAM / 32GB", "4GB RAM / 64GB"], "A slim entry-level Realme with a large display and big battery."],
    ["Realme", "C33", 950, ["3GB RAM / 32GB", "4GB RAM / 64GB", "4GB RAM / 128GB"], "Realme C33 has a large display and a long-lasting battery."],
    ["Realme", "C51", 1050, ["4GB RAM / 64GB", "4GB RAM / 128GB"], "C51 offers a large display and fast charging at a budget price."],
    ["Realme", "C53", 1200, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "C53 has a 108MP-class camera and a slim design for its price."],
    ["Realme", "C55", 1400, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "C55 is a budget phone with a flagship-inspired design."],
    ["Realme", "C61", 1100, ["4GB RAM / 128GB", "6GB RAM / 128GB", "8GB RAM / 256GB"], "C61 offers a durable build and large storage at a low price."],
    ["Realme", "C63", 1250, ["6GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "C63 provides a smooth display and good battery life."],
    ["Realme", "C65", 1350, ["6GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "C65 features a smooth display and fast charging."],
    ["Realme", "C67", 1700, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "C67 offers a high-resolution camera and fast charging."],
    ["Realme", "Narzo 60", 2200, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "Narzo 60 is a performance-oriented budget phone with a curved display."],
    ["Realme", "Narzo 70 Pro", 2700, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Narzo 70 Pro features a bright AMOLED screen and fast charging."],
    ["Realme", "Narzo N53", 1100, ["4GB RAM / 64GB", "6GB RAM / 128GB"], "Narzo N53 has a slim body and fast charging at a budget price."],
    ["Realme", "Narzo N55", 1300, ["4GB RAM / 64GB", "6GB RAM / 128GB"], "Narzo N55 offers a bright display and strong battery."],
    ["Realme", "Narzo 80", 2800, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "A recent Narzo with strong performance and large battery."],
    ["Realme", "Note 50", 800, ["3GB RAM / 64GB", "4GB RAM / 128GB"], "Entry-level Realme with a large display."],
    ["Realme", "11 Pro", 4200, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "A curved AMOLED display and a high-resolution camera in a stylish body."],
    ["Realme", "12 Pro", 3800, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "12 Pro focuses on a periscope telephoto portrait camera."],
    ["Realme", "13 Pro", 4500, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "A camera-focused 13 Pro with AI features."],
    ["Realme", "GT 6", 5800, ["12GB RAM / 256GB", "16GB RAM / 512GB"], "GT 6 is a performance phone with a bright display and fast charging."],
    ["Realme", "GT Neo 6", 5200, ["12GB RAM / 256GB", "16GB RAM / 512GB"], "A powerful gaming-oriented GT series phone."],
    ["Realme", "Realme 14 Pro", 3800, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "Realme 14 Pro focuses on design and photography."],

    // ---------------- HUAWEI ----------------
    ["Huawei", "Nova Y61", 1400, ["4GB RAM / 64GB", "4GB RAM / 128GB", "6GB RAM / 64GB"], "Huawei Nova Y61 offers a large battery and a clean look at a low price."],
    ["Huawei", "Nova Y70", 1700, ["4GB RAM / 64GB", "4GB RAM / 128GB"], "Nova Y70 offers a large battery and fast charging."],
    ["Huawei", "Nova Y90", 2100, ["6GB RAM / 128GB", "8GB RAM / 128GB"], "Nova Y90 features a large display and a 50MP camera."],
    ["Huawei", "Nova 10 SE", 2400, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "A slim phone with a high-resolution camera and fast charging."],
    ["Huawei", "Nova 11", 3500, ["8GB RAM / 256GB"], "Nova 11 is a style-focused phone with a good front camera."],
    ["Huawei", "Nova 12i", 2800, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Nova 12i has a large display and fast charging."],
    ["Huawei", "Nova 12 SE", 2900, ["8GB RAM / 256GB"], "A slim phone with a vibrant display and fast charging."],
    ["Huawei", "Nova 13", 4200, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "A recent Nova with a premium design and strong cameras."],
    ["Huawei", "Pura 70", 9500, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "A Huawei flagship with a premium camera system."],
    ["Huawei", "Pura 70 Pro", 11500, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "A high-end Pura with an advanced camera and premium finish."],
    ["Huawei", "Mate 60 Pro", 12500, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "Huawei's flagship Mate with a premium build and large display."],
    ["Huawei", "Y9a", 1800, ["6GB RAM / 128GB"], "Huawei Y9a has a pop-up selfie camera and large display."],
    ["Huawei", "Y6p", 800, ["3GB RAM / 64GB"], "An affordable Huawei with a large battery."],
    ["Huawei", "Y7a", 1300, ["4GB RAM / 128GB"], "Huawei Y7a has a large display and a long-lasting battery."],

    // ---------------- HONOR ----------------
    ["Honor", "X5", 750, ["2GB RAM / 32GB", "4GB RAM / 64GB"], "Entry-level Honor with a large display and big battery."],
    ["Honor", "X5 Plus", 1100, ["4GB RAM / 64GB", "4GB RAM / 128GB"], "A budget Honor with a large display and a bigger battery."],
    ["Honor", "X6a", 1250, ["4GB RAM / 128GB", "6GB RAM / 128GB"], "Honor X6a has a large display and fast charging."],
    ["Honor", "X7b", 1550, ["6GB RAM / 128GB", "8GB RAM / 256GB"], "X7b has a large display and a huge battery."],
    ["Honor", "X8b", 1900, ["8GB RAM / 256GB", "8GB RAM / 512GB"], "A slim phone with a large AMOLED display."],
    ["Honor", "X9b", 2800, ["8GB RAM / 256GB", "12GB RAM / 256GB"], "X9b has a curved AMOLED display and a durable design."],
    ["Honor", "90", 4800, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "Honor 90 has a 200MP-class camera and a curved display."],
    ["Honor", "200", 5000, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "Honor 200 is a portrait-focused mid-range phone."],
    ["Honor", "200 Pro", 6500, ["12GB RAM / 512GB"], "Honor 200 Pro offers a premium portrait camera system."],
    ["Honor", "Magic 6 Lite", 3500, ["8GB RAM / 256GB", "12GB RAM / 512GB"], "A durable mid-range phone with a curved display."],
    ["Honor", "Magic 6 Pro", 11500, ["12GB RAM / 512GB"], "A flagship Honor with a high-end camera and display."],
    ["Honor", "Magic 7 Pro", 13000, ["12GB RAM / 512GB", "16GB RAM / 512GB"], "Honor's newer flagship with advanced AI features."],

    // ---------------- ONEPLUS ----------------
    ["OnePlus", "Nord CE 3 Lite", 2200, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "An affordable OnePlus with a large display and fast charging."],
    ["OnePlus", "Nord CE 4", 3200, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "Nord CE 4 has a bright AMOLED display and fast charging."],
    ["OnePlus", "Nord CE 4 Lite", 2500, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "A budget-friendly Nord with a large battery."],
    ["OnePlus", "Nord 3", 4500, ["8GB RAM / 128GB", "16GB RAM / 256GB"], "Nord 3 features a high-refresh-rate display and fast performance."],
    ["OnePlus", "Nord 4", 4800, ["12GB RAM / 256GB", "12GB RAM / 512GB"], "A metal-bodied Nord with a smooth display."],
    ["OnePlus", "Nord N30", 2400, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "An affordable OnePlus with a large display."],
    ["OnePlus", "12R", 5800, ["8GB RAM / 128GB", "16GB RAM / 256GB"], "12R offers high-end performance and fast charging."],
    ["OnePlus", "12", 9500, ["12GB RAM / 256GB", "16GB RAM / 512GB"], "A flagship OnePlus with a Hasselblad-tuned camera."],
    ["OnePlus", "13R", 6500, ["12GB RAM / 256GB", "16GB RAM / 512GB"], "A performance-focused OnePlus with a big battery."],
    ["OnePlus", "13", 10500, ["12GB RAM / 256GB", "16GB RAM / 512GB"], "OnePlus 13 offers flagship performance and a strong battery."],

    // ---------------- NOTHING / CMF ----------------
    ["Nothing", "Phone (2)", 6500, ["8GB RAM / 128GB", "12GB RAM / 256GB", "12GB RAM / 512GB"], "Distinctive transparent design with the Glyph Interface."],
    ["Nothing", "Phone (2a)", 3800, ["8GB RAM / 128GB", "8GB RAM / 256GB", "12GB RAM / 256GB"], "A more affordable Nothing phone with the Glyph design."],
    ["Nothing", "Phone (3a)", 4200, ["8GB RAM / 128GB", "8GB RAM / 256GB", "12GB RAM / 256GB"], "Distinct design with a clean software experience and a triple camera."],
    ["Nothing", "Phone (3a) Pro", 5000, ["8GB RAM / 128GB", "12GB RAM / 256GB"], "Nothing Phone (3a) Pro adds a periscope zoom camera."],
    ["CMF by Nothing", "Phone 1", 2400, ["6GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"], "A budget phone with swappable back covers and clean software."],
    ["CMF by Nothing", "Phone 2 Pro", 3000, ["8GB RAM / 128GB", "8GB RAM / 256GB"], "CMF Phone 2 Pro offers a clean design and a triple camera on a budget."],

    // ---------------- ASUS ----------------
    ["Asus", "ROG Phone 7", 9500, ["12GB RAM / 256GB", "16GB RAM / 512GB"], "A gaming phone with a high refresh rate display and air-trigger controls."],
    ["Asus", "ROG Phone 8", 10500, ["12GB RAM / 256GB", "16GB RAM / 512GB"], "A slimmer ROG gaming phone with strong cooling."],
    ["Asus", "ROG Phone 8 Pro", 12500, ["16GB RAM / 512GB", "24GB RAM / 1TB"], "Top ROG phone with a rear matrix display."],
    ["Asus", "ROG Phone 9", 11500, ["12GB RAM / 256GB", "16GB RAM / 512GB"], "A recent gaming phone with advanced cooling."],
    ["Asus", "Zenfone 10", 6500, ["8GB RAM / 256GB", "16GB RAM / 512GB"], "A compact flagship with a 5.9-inch display."],
    ["Asus", "Zenfone 11 Ultra", 9500, ["12GB RAM / 256GB", "16GB RAM / 512GB"], "A large-screen Zenfone with strong performance."]

];


/* ---- data: laptops_c ---- */
const LAPTOPS_C = [
    // ---------------- APPLE ----------------
    ["Apple", "MacBook Air 13 M1", 6300, [["M1 / 8GB / 256GB", 0], ["M1 / 8GB / 512GB", 1300], ["M1 / 16GB / 512GB", 2600], ["M1 / 16GB / 1TB", 3900]], "The original Apple-silicon MacBook Air: fanless, quiet and very efficient, with a 13.3-inch Retina display. Still a capable machine for study, office work and browsing."],
    ["Apple", "MacBook Air 13 M2", 8800, [["M2 / 8GB / 256GB", 0], ["M2 / 8GB / 512GB", 1500], ["M2 / 16GB / 512GB", 2800], ["M2 / 24GB / 1TB", 5200]], "Redesigned MacBook Air with a 13.6-inch Liquid Retina display, MagSafe charging and a 1080p camera. A thin, light laptop with all-day battery life."],
    ["Apple", "MacBook Air 15 M2", 11500, [["M2 / 8GB / 256GB", 0], ["M2 / 8GB / 512GB", 1500], ["M2 / 16GB / 512GB", 2800], ["M2 / 16GB / 1TB", 4300]], "A larger 15.3-inch MacBook Air for people who want more screen space and a six-speaker sound system without moving to a Pro."],
    ["Apple", "MacBook Air 13 M3", 10500, [["M3 / 8GB / 256GB", 0], ["M3 / 8GB / 512GB", 1600], ["M3 / 16GB / 512GB", 2800], ["M3 / 24GB / 1TB", 5400]], "MacBook Air with the M3 chip, support for two external displays when the lid is closed and a quiet fanless design."],
    ["Apple", "MacBook Air 15 M3", 13200, [["M3 / 8GB / 256GB", 0], ["M3 / 16GB / 512GB", 2800], ["M3 / 16GB / 1TB", 4400], ["M3 / 24GB / 1TB", 5800]], "The 15-inch MacBook Air with the M3 chip: a roomy display, strong speakers and long battery life in a very slim body."],
    ["Apple", "MacBook Air 13 M4", 12500, [["M4 / 16GB / 256GB", 0], ["M4 / 16GB / 512GB", 1800], ["M4 / 24GB / 512GB", 3400], ["M4 / 32GB / 1TB", 6000]], "Apple's 2025 thin-and-light laptop with the M4 chip, a 12MP Center Stage camera and up to 18 hours of battery life."],
    ["Apple", "MacBook Air 15 M4", 15500, [["M4 / 16GB / 256GB", 0], ["M4 / 16GB / 512GB", 1800], ["M4 / 24GB / 512GB", 3400], ["M4 / 32GB / 1TB", 6000]], "The 15.3-inch MacBook Air with the M4 chip. More screen for multitasking, still very light and silent."],
    ["Apple", "MacBook Pro 13 M2", 9800, [["M2 / 8GB / 256GB", 0], ["M2 / 8GB / 512GB", 1500], ["M2 / 16GB / 512GB", 2800], ["M2 / 24GB / 1TB", 5200]], "The compact MacBook Pro with the M2 chip, an actively cooled design and a Touch Bar. Good for sustained everyday work."],
    ["Apple", "MacBook Pro 14 M3", 15500, [["M3 / 8GB / 512GB", 0], ["M3 / 16GB / 512GB", 2400], ["M3 / 16GB / 1TB", 4000], ["M3 / 24GB / 1TB", 5800]], "The 14-inch MacBook Pro with the M3 chip, a Liquid Retina XDR display and a full set of ports including HDMI and an SD card slot."],
    ["Apple", "MacBook Pro 14 M4", 17500, [["M4 / 16GB / 512GB", 0], ["M4 / 16GB / 1TB", 2200], ["M4 / 24GB / 1TB", 4000], ["M4 / 32GB / 1TB", 5600]], "Entry 14-inch MacBook Pro with the M4 chip, Thunderbolt 4 ports and a bright XDR display for creators and professionals."],
    ["Apple", "MacBook Pro 14 M4 Pro", 24500, [["M4 Pro / 24GB / 512GB", 0], ["M4 Pro / 24GB / 1TB", 2600], ["M4 Pro / 48GB / 1TB", 7200], ["M4 Pro / 48GB / 2TB", 10500]], "Pro-level performance for developers, editors and designers in a 14-inch body, with Thunderbolt 5 and an XDR display."],
    ["Apple", "MacBook Pro 14 M5", 19500, [["M5 / 16GB / 512GB", 0], ["M5 / 16GB / 1TB", 2200], ["M5 / 24GB / 1TB", 4200], ["M5 / 32GB / 2TB", 7800]], "The 14-inch MacBook Pro with Apple's M5 chip: a brilliant XDR display, strong speakers and long battery life."],
    ["Apple", "MacBook Pro 16 M4 Pro", 29500, [["M4 Pro / 24GB / 512GB", 0], ["M4 Pro / 24GB / 1TB", 2600], ["M4 Pro / 48GB / 1TB", 7800], ["M4 Pro / 48GB / 2TB", 10800]], "The 16-inch MacBook Pro with a large XDR display, long battery life and desktop-class performance for video and software work."],
    ["Apple", "MacBook Pro 16 M4 Max", 40500, [["M4 Max / 36GB / 1TB", 0], ["M4 Max / 48GB / 1TB", 3800], ["M4 Max / 64GB / 2TB", 6800], ["M4 Max / 128GB / 4TB", 16500]], "Apple's most powerful laptop of its generation, aimed at 3D, high-end video and machine-learning workloads."],
    ["Apple", "iMac 24 M3", 13800, [["M3 / 8GB / 256GB", 0], ["M3 / 8GB / 512GB", 2000], ["M3 / 16GB / 512GB", 3600], ["M3 / 16GB / 1TB", 5400]], "All-in-one desktop with a 24-inch 4.5K Retina display, a 1080p camera and a studio-quality speaker system in a slim body."],
    ["Apple", "iMac 24 M4", 15500, [["M4 / 16GB / 256GB", 0], ["M4 / 16GB / 512GB", 2400], ["M4 / 24GB / 512GB", 4400], ["M4 / 32GB / 1TB", 7200]], "The 24-inch iMac with the M4 chip and a 12MP Center Stage camera, ready to use out of the box."],
    ["Apple", "Mac mini M2", 6800, [["M2 / 8GB / 256GB", 0], ["M2 / 8GB / 512GB", 1500], ["M2 / 16GB / 512GB", 2800], ["M2 Pro / 16GB / 512GB", 4500]], "A tiny desktop that needs only your own monitor, keyboard and mouse. A good choice for office use and home studios."],
    ["Apple", "Mac mini M4", 8800, [["M4 / 16GB / 256GB", 0], ["M4 / 16GB / 512GB", 1800], ["M4 / 24GB / 512GB", 3200], ["M4 Pro / 24GB / 512GB", 6200]], "The redesigned compact Mac mini with front-facing ports and the M4 chip, small enough to fit beside any monitor."],
    ["Apple", "Mac Studio M4 Max", 26500, [["M4 Max / 36GB / 512GB", 0], ["M4 Max / 64GB / 1TB", 6500], ["M4 Max / 128GB / 2TB", 15500]], "A compact desktop workstation with lots of ports and strong sustained performance for video, audio and 3D professionals."],
    ["Apple", "Mac Studio M3 Ultra", 42500, [["M3 Ultra / 96GB / 1TB", 0], ["M3 Ultra / 192GB / 2TB", 14000], ["M3 Ultra / 256GB / 4TB", 24000]], "Apple's top-end Mac Studio for the most demanding professional rendering, scientific and development workloads."],

    // ---------------- HP ----------------
    ["HP", "Pavilion 15", 4600, [["Core i5-1335U / 8GB / 512GB SSD", 0], ["Core i5-1335U / 16GB / 512GB SSD", 700], ["Core i7-1355U / 16GB / 512GB SSD", 1700], ["Core i7-1355U / 16GB / 1TB SSD", 2300]], "Everyday laptop with a 15.6-inch Full HD display, a comfortable keyboard and strong performance for work, school and streaming."],
    ["HP", "Pavilion 14", 4300, [["Core i3-1315U / 8GB / 256GB SSD", 0], ["Core i5-1335U / 8GB / 512GB SSD", 800], ["Core i5-1335U / 16GB / 512GB SSD", 1400], ["Core i7-1355U / 16GB / 1TB SSD", 2600]], "A portable 14-inch Pavilion with a slim body, good battery life and a Full HD display."],
    ["HP", "Pavilion x360 14", 5200, [["Core i3-1315U / 8GB / 256GB SSD", 0], ["Core i5-1335U / 8GB / 512GB SSD", 900], ["Core i5-1335U / 16GB / 512GB SSD", 1500], ["Core i7-1355U / 16GB / 1TB SSD", 2900]], "A touchscreen 2-in-1 that folds into tablet or tent mode. Useful for note-taking, presentations and media."],
    ["HP", "Pavilion Aero 13", 6200, [["Ryzen 5 7535U / 8GB / 512GB SSD", 0], ["Ryzen 5 7535U / 16GB / 512GB SSD", 800], ["Ryzen 7 7735U / 16GB / 1TB SSD", 2000]], "A very light 13.3-inch laptop with a 16:10 display, built for people who are always on the move."],
    ["HP", "Envy x360 14", 7800, [["Core Ultra 5 / 16GB / 512GB SSD", 0], ["Core Ultra 7 / 16GB / 512GB SSD", 1600], ["Core Ultra 7 / 16GB / 1TB SSD", 2400], ["Core Ultra 7 / 32GB / 1TB SSD", 3600]], "A premium 2-in-1 convertible with a touchscreen, a metal build and long battery life."],
    ["HP", "Envy 16", 11500, [["Core i7 / RTX 4060 / 16GB / 1TB", 0], ["Core i7 / RTX 4060 / 32GB / 1TB", 1600], ["Core i9 / RTX 4070 / 32GB / 1TB", 4800]], "A large-screen creator laptop with a dedicated NVIDIA graphics card for photo and video editing."],
    ["HP", "Spectre x360 14", 12500, [["Core Ultra 7 / 16GB / 512GB", 0], ["Core Ultra 7 / 16GB / 1TB", 1400], ["Core Ultra 7 / 32GB / 1TB", 3600], ["Core Ultra 7 / 32GB / 2TB", 5400]], "HP's premium convertible with a sharp OLED touchscreen and a gem-cut aluminium chassis."],
    ["HP", "Spectre x360 16", 15500, [["Core Ultra 7 / 16GB / 1TB", 0], ["Core Ultra 7 / 32GB / 1TB", 2400], ["Core Ultra 7 / 32GB / 2TB", 4400]], "A 16-inch premium 2-in-1 with a large touchscreen, powerful speakers and a refined design."],
    ["HP", "EliteBook 840 G10", 8200, [["Core i5-1335U / 16GB / 512GB SSD", 0], ["Core i7-1355U / 16GB / 512GB SSD", 1500], ["Core i7-1355U / 32GB / 1TB SSD", 3400]], "Business-class 14-inch laptop with strong security features, a durable build and a great keyboard."],
    ["HP", "EliteBook 840 G11", 9200, [["Core Ultra 5 / 16GB / 512GB SSD", 0], ["Core Ultra 7 / 16GB / 512GB SSD", 1500], ["Core Ultra 7 / 32GB / 1TB SSD", 3600]], "The latest 14-inch EliteBook with Intel Core Ultra processors and enterprise-grade security."],
    ["HP", "EliteBook 650 G10", 6800, [["Core i5-1335U / 8GB / 256GB SSD", 0], ["Core i5-1335U / 16GB / 512GB SSD", 1100], ["Core i7-1355U / 16GB / 1TB SSD", 2800]], "A 15.6-inch business laptop with a numeric keypad, designed for offices that need dependable performance."],
    ["HP", "ProBook 450 G10", 5200, [["Core i5-1335U / 8GB / 256GB SSD", 0], ["Core i5-1335U / 16GB / 512GB SSD", 900], ["Core i7-1355U / 16GB / 512GB SSD", 1900], ["Core i7-1355U / 16GB / 1TB SSD", 2400]], "Reliable business laptop for offices and schools with a full-size keyboard and numeric keypad."],
    ["HP", "ProBook 440 G10", 5000, [["Core i5-1335U / 8GB / 256GB SSD", 0], ["Core i5-1335U / 16GB / 512GB SSD", 900], ["Core i7-1355U / 16GB / 512GB SSD", 1900]], "A compact 14-inch ProBook that is easy to carry between the office, home and classroom."],
    ["HP", "ProBook 455 G10", 4700, [["Ryzen 5 7530U / 8GB / 256GB SSD", 0], ["Ryzen 5 7530U / 16GB / 512GB SSD", 900], ["Ryzen 7 7730U / 16GB / 512GB SSD", 1600]], "AMD-powered 15.6-inch business laptop that balances performance and battery life."],
    ["HP", "250 G9", 3200, [["Core i3-1215U / 8GB / 256GB SSD", 0], ["Core i5-1235U / 8GB / 512GB SSD", 900], ["Core i5-1235U / 16GB / 512GB SSD", 1500]], "Simple, affordable 15.6-inch laptop for schools, small offices and everyday tasks."],
    ["HP", "255 G10", 3000, [["Ryzen 3 7330U / 8GB / 256GB SSD", 0], ["Ryzen 5 7530U / 8GB / 512GB SSD", 800], ["Ryzen 5 7530U / 16GB / 512GB SSD", 1400]], "A budget-friendly 15.6-inch laptop with an AMD processor for everyday office and school work."],
    ["HP", "15s", 3200, [["Core i3-1215U / 8GB / 256GB SSD", 0], ["Ryzen 5 5500U / 8GB / 512GB SSD", 700], ["Core i5-1235U / 16GB / 512GB SSD", 1300], ["Core i7-1255U / 16GB / 1TB SSD", 2600]], "Affordable 15.6-inch laptop for browsing, Office work, online classes and entertainment."],
    ["HP", "14s", 3100, [["Core i3-1215U / 8GB / 256GB SSD", 0], ["Core i5-1235U / 8GB / 512GB SSD", 800], ["Core i5-1235U / 16GB / 512GB SSD", 1300]], "A lighter 14-inch alternative to the 15s, easy to carry for students and travellers."],
    ["HP", "Laptop 15", 3400, [["Celeron N4500 / 4GB / 128GB SSD", 0], ["Core i3-1215U / 8GB / 256GB SSD", 800], ["Core i5-1235U / 8GB / 512GB SSD", 1500], ["Core i5-1235U / 16GB / 1TB SSD", 2300]], "A versatile 15.6-inch HP laptop for home, school and light office use."],
    ["HP", "Laptop 14", 3300, [["Celeron N4120 / 4GB / 128GB SSD", 0], ["Core i3-1215U / 8GB / 256GB SSD", 800], ["Core i5-1235U / 8GB / 512GB SSD", 1500]], "A budget 14-inch laptop that is light enough to carry all day."],
    ["HP", "Victus 15", 6200, [["Core i5 / RTX 3050 / 8GB / 512GB", 0], ["Core i5 / RTX 4050 / 16GB / 512GB", 1600], ["Ryzen 5 / RTX 4050 / 16GB / 1TB", 2300]], "An accessible gaming laptop with a dedicated graphics card and a 144Hz-class display."],
    ["HP", "Victus 16", 7600, [["Ryzen 5 / RTX 4050 / 16GB / 512GB", 0], ["Core i5 / RTX 4060 / 16GB / 512GB", 1800], ["Core i7 / RTX 4060 / 16GB / 1TB", 3400], ["Core i7 / RTX 4070 / 32GB / 1TB", 5400]], "Gaming laptop with a 16.1-inch display and strong cooling for smooth gaming and creative work."],
    ["HP", "OMEN 16", 11500, [["Core i7 / RTX 4060 / 16GB / 512GB", 0], ["Core i7 / RTX 4060 / 16GB / 1TB", 900], ["Core i9 / RTX 4070 / 32GB / 1TB", 5500], ["Core i9 / RTX 4080 / 32GB / 2TB", 9500]], "A powerful gaming laptop with a high-refresh display and advanced cooling for high frame rates."],
    ["HP", "OMEN Transcend 14", 15500, [["Core Ultra 7 / RTX 4050 / 16GB / 1TB", 0], ["Core Ultra 9 / RTX 4060 / 32GB / 1TB", 3800], ["Core Ultra 9 / RTX 4070 / 32GB / 2TB", 6800]], "A slim, portable gaming laptop with an OLED display, made to game and travel."],
    ["HP", "ZBook Firefly 14 G11", 12500, [["Core Ultra 7 / 16GB / 512GB", 0], ["Core Ultra 7 / 32GB / 1TB", 2600], ["Core Ultra 7 / 64GB / 2TB", 6500]], "Mobile workstation for engineers and designers who need certified professional performance in a light body."],
    ["HP", "Dragonfly G4", 14500, [["Core i5-1345U / 16GB / 512GB SSD", 0], ["Core i7-1365U / 16GB / 512GB SSD", 1700], ["Core i7-1365U / 32GB / 1TB SSD", 3200]], "Premium ultra-light business laptop with excellent audio, a bright 3:2 display and top security features."],
    ["HP", "Chromebook 14", 2300, [["Celeron N4500 / 4GB / 64GB eMMC", 0], ["Celeron N4500 / 8GB / 128GB eMMC", 600], ["Pentium Silver N6000 / 8GB / 128GB", 1100]], "A simple, secure Chromebook for school and web-based work, with quick start-up and long battery life."],
    ["HP", "Chromebook x360 14", 3300, [["Pentium Gold / 8GB / 128GB", 0], ["Core i3 / 8GB / 128GB", 700], ["Core i5 / 8GB / 256GB", 1400]], "A touchscreen Chromebook that folds into a tablet, good for students and creative note-taking."],
    ["HP", "Stream 14", 2000, [["Celeron N4120 / 4GB / 64GB eMMC", 0], ["Celeron N4120 / 4GB / 128GB eMMC", 300], ["Celeron N4500 / 8GB / 128GB eMMC", 700]], "A very affordable Windows laptop for web browsing, email and basic school work."],
    ["HP", "Pro Tower 280 G9", 4200, [["Core i3-12100 / 8GB / 256GB SSD", 0], ["Core i5-12500 / 8GB / 512GB SSD", 1100], ["Core i5-12500 / 16GB / 1TB SSD", 2000], ["Core i7-12700 / 16GB / 1TB SSD", 3300]], "Reliable office desktop for businesses and school computer labs."],
    ["HP", "EliteDesk 800 G9", 6500, [["Core i5-12500 / 16GB / 512GB SSD", 0], ["Core i7-12700 / 16GB / 512GB SSD", 1600], ["Core i7-12700 / 32GB / 1TB SSD", 3400]], "A business desktop with strong security and easy maintenance for demanding offices."],
    ["HP", "All-in-One 24", 5800, [["Core i3-1215U / 8GB / 256GB SSD", 0], ["Core i5-1235U / 8GB / 512GB SSD", 1200], ["Core i5-1235U / 16GB / 1TB SSD", 2300]], "A tidy 23.8-inch all-in-one desktop with the screen and computer in one unit, ideal for reception desks and homes."],
    ["HP", "ProOne 440 G9 AIO", 6800, [["Core i5-12500T / 8GB / 256GB SSD", 0], ["Core i5-12500T / 16GB / 512GB SSD", 1200], ["Core i7-12700T / 16GB / 1TB SSD", 2800]], "A business all-in-one with a 23.8-inch display and a space-saving design for offices."],

    // ---------------- DELL ----------------
    ["Dell", "XPS 13", 12500, [["Core Ultra 7 / 16GB / 512GB", 0], ["Core Ultra 7 / 16GB / 1TB", 1800], ["Core Ultra 7 / 32GB / 1TB", 4200]], "Premium ultra-portable laptop with an edge-to-edge display, a machined aluminium body and a refined keyboard."],
    ["Dell", "XPS 14", 15500, [["Core Ultra 7 / 16GB / 512GB", 0], ["Core Ultra 7 / 16GB / 1TB", 1900], ["Core Ultra 7 / 32GB / 1TB / RTX 4050", 5200]], "A 14-inch XPS with a premium glass-and-metal design, a vivid display and strong everyday performance."],
    ["Dell", "XPS 15", 17500, [["Core i7 / 16GB / 512GB", 0], ["Core i7 / RTX 4050 / 16GB / 1TB", 2800], ["Core i9 / RTX 4070 / 32GB / 1TB", 6200]], "Creator laptop with a 15.6-inch display and an optional dedicated graphics card for photo, video and design work."],
    ["Dell", "XPS 16", 22500, [["Core Ultra 7 / RTX 4060 / 16GB / 1TB", 0], ["Core Ultra 9 / RTX 4070 / 32GB / 1TB", 5400], ["Core Ultra 9 / RTX 4070 / 64GB / 2TB", 9800]], "A large premium laptop for creative professionals who want a big display and strong graphics performance."],
    ["Dell", "Inspiron 14", 3800, [["Core i3-1305U / 8GB / 256GB", 0], ["Core i5-1335U / 8GB / 512GB", 900], ["Core i5-1335U / 16GB / 512GB", 1500]], "A lightweight 14-inch Inspiron for students and mobile professionals."],
    ["Dell", "Inspiron 15 3530", 4500, [["Core i3-1305U / 8GB / 256GB SSD", 0], ["Core i5-1335U / 8GB / 512GB SSD", 900], ["Core i5-1335U / 16GB / 512GB SSD", 1500], ["Core i7-1355U / 16GB / 1TB SSD", 2700]], "Dependable everyday laptop for school, work and entertainment."],
    ["Dell", "Inspiron 14 Plus", 7200, [["Core Ultra 5 / 16GB / 512GB", 0], ["Core Ultra 7 / 16GB / 512GB", 1500], ["Core Ultra 7 / 32GB / 1TB", 3000]], "Modern 14-inch laptop with a high-resolution display and strong performance for students and professionals."],
    ["Dell", "Inspiron 16 Plus", 8800, [["Core Ultra 7 / 16GB / 512GB", 0], ["Core Ultra 7 / 16GB / 1TB", 1300], ["Core Ultra 7 / RTX 4050 / 32GB / 1TB", 4200]], "A larger 16-inch Inspiron with a roomy display, suited to multitasking and light creative work."],
    ["Dell", "Latitude 3540", 4800, [["Core i3-1315U / 8GB / 256GB SSD", 0], ["Core i5-1335U / 8GB / 512GB SSD", 1100], ["Core i5-1335U / 16GB / 512GB SSD", 1700], ["Core i7-1355U / 16GB / 1TB SSD", 2900]], "An affordable Latitude for offices and schools, with the dependability the line is known for."],
    ["Dell", "Latitude 5440", 6200, [["Core i5-1335U / 8GB / 256GB SSD", 0], ["Core i5-1335U / 16GB / 512GB SSD", 1000], ["Core i7-1365U / 16GB / 512GB SSD", 2200], ["Core i7-1365U / 32GB / 1TB SSD", 3800]], "A 14-inch business laptop with a sturdy build and security options for professionals."],
    ["Dell", "Latitude 5540", 6500, [["Core i5-1335U / 16GB / 512GB SSD", 0], ["Core i7-1355U / 16GB / 512GB SSD", 1600], ["Core i7-1355U / 32GB / 1TB SSD", 3200]], "A 15.6-inch Latitude with excellent build quality and a comfortable keyboard."],
    ["Dell", "Latitude 7440", 9800, [["Core i7-1365U / 16GB / 512GB SSD", 0], ["Core i7-1365U / 16GB / 1TB SSD", 1300], ["Core i7-1365U / 32GB / 1TB SSD", 3200]], "Premium business ultrabook that is thin, light and robust."],
    ["Dell", "Vostro 3520", 4100, [["Core i3-1215U / 8GB / 256GB SSD", 0], ["Core i5-1235U / 8GB / 512GB SSD", 900], ["Core i5-1235U / 16GB / 1TB SSD", 1800], ["Core i7-1255U / 16GB / 1TB SSD", 2800]], "Value business laptop for small offices and students."],
    ["Dell", "Vostro 15 3530", 4400, [["Core i3-1305U / 8GB / 256GB", 0], ["Core i5-1335U / 8GB / 512GB", 900], ["Core i7-1355U / 16GB / 1TB", 2500]], "A 15.6-inch Vostro with a full keyboard and good everyday performance."],
    ["Dell", "Vostro 14 3440", 4200, [["Core i3-1305U / 8GB / 256GB", 0], ["Core i5-1335U / 8GB / 512GB", 900], ["Core i5-1335U / 16GB / 1TB", 1700]], "A compact 14-inch business laptop that is easy to carry between sites."],
    ["Dell", "G15 5530", 7800, [["Core i5 / RTX 3050 / 8GB / 512GB", 0], ["Core i7 / RTX 4050 / 16GB / 512GB", 2000], ["Core i7 / RTX 4060 / 16GB / 1TB", 3600]], "Affordable gaming laptop with a 15.6-inch 120Hz-class display and strong cooling."],
    ["Dell", "G16 7630", 12500, [["Core i7 / RTX 4060 / 16GB / 1TB", 0], ["Core i7 / RTX 4070 / 16GB / 1TB", 3200], ["Core i9 / RTX 4070 / 32GB / 1TB", 5600]], "A 16-inch gaming laptop with a high-refresh display for serious gamers."],
    ["Dell", "Alienware m16 R2", 22500, [["Core Ultra 7 / RTX 4060 / 16GB / 1TB", 0], ["Core Ultra 7 / RTX 4070 / 16GB / 1TB", 3200], ["Core Ultra 9 / RTX 4070 / 32GB / 1TB", 6500], ["Core Ultra 9 / RTX 4080 / 32GB / 2TB", 9500]], "High-performance gaming laptop with a 16-inch QHD+ 240Hz display and advanced cooling."],
    ["Dell", "Alienware m18 R2", 33500, [["Core i9 / RTX 4080 / 32GB / 1TB", 0], ["Core i9 / RTX 4090 / 32GB / 2TB", 7200], ["Core i9 / RTX 4090 / 64GB / 4TB", 12500]], "A big 18-inch desktop-replacement gaming laptop with top-tier performance."],
    ["Dell", "Alienware x16 R2", 30500, [["Core Ultra 9 / RTX 4070 / 32GB / 1TB", 0], ["Core Ultra 9 / RTX 4080 / 32GB / 1TB", 4800], ["Core Ultra 9 / RTX 4090 / 32GB / 2TB", 9800]], "A slimmer premium Alienware laptop that keeps a powerful graphics card in a thinner chassis."],
    ["Dell", "Aurora R16", 24500, [["Core i7 / RTX 4070 / 32GB / 1TB", 0], ["Core i9 / RTX 4080 / 32GB / 2TB", 9500], ["Core i9 / RTX 4090 / 64GB / 2TB", 18000]], "Premium prebuilt gaming desktop with a striking case and excellent cooling."],
    ["Dell", "Precision 3591", 14500, [["Core Ultra 7 / 16GB / 512GB", 0], ["Core Ultra 7 / 32GB / 1TB", 3400], ["Core Ultra 9 / 32GB / 1TB", 6200]], "An entry mobile workstation for engineers and designers who need professional reliability."],
    ["Dell", "Precision 5680", 24500, [["Core i7 / RTX 1000 Ada / 32GB / 1TB", 0], ["Core i7 / RTX 2000 Ada / 32GB / 1TB", 3600], ["Core i9 / RTX 3500 Ada / 64GB / 2TB", 12500]], "Mobile workstation for CAD, 3D and engineering workloads."],
    ["Dell", "OptiPlex 3000", 4500, [["Core i3-12100T / 8GB / 256GB", 0], ["Core i5-12500T / 8GB / 256GB", 1000], ["Core i5-12500T / 16GB / 512GB", 1800], ["Core i7-12700T / 16GB / 1TB", 3300]], "Compact business desktop with strong security features."],
    ["Dell", "OptiPlex 7010", 5800, [["Core i5-13500 / 8GB / 256GB", 0], ["Core i5-13500 / 16GB / 512GB", 1200], ["Core i7-13700 / 16GB / 1TB", 3000]], "A business desktop that is easy to service, built for long working days."],
    ["Dell", "Chromebook 3110", 2600, [["Celeron N4500 / 4GB / 32GB eMMC", 0], ["Celeron N4500 / 8GB / 64GB eMMC", 600], ["Celeron N5100 / 8GB / 128GB", 1000]], "A durable Chromebook designed for schools and web-based work."],

    // ---------------- LENOVO ----------------
    ["Lenovo", "ThinkPad X1 Carbon Gen 12", 15500, [["Core Ultra 7 / 16GB / 512GB", 0], ["Core Ultra 7 / 16GB / 1TB", 1800], ["Core Ultra 7 / 32GB / 1TB", 3800], ["Core Ultra 7 / 64GB / 2TB", 8200]], "The ultralight ThinkPad flagship, weighing about 1.1kg with a world-class keyboard and military-grade durability testing."],
    ["Lenovo", "ThinkPad X1 Yoga Gen 8", 16500, [["Core i7-1355U / 16GB / 512GB", 0], ["Core i7-1365U / 16GB / 1TB", 2000], ["Core i7-1365U / 32GB / 1TB", 3800]], "A premium convertible ThinkPad with a touchscreen and a built-in pen for note-taking and sketching."],
    ["Lenovo", "ThinkPad T14 Gen 4", 7600, [["Core i5-1335U / 16GB / 512GB", 0], ["Core i7-1355U / 16GB / 512GB", 1500], ["Core i7-1365U / 32GB / 1TB", 3400]], "Business workhorse with a great keyboard, strong security and excellent ports."],
    ["Lenovo", "ThinkPad T14 Gen 5", 8200, [["Core Ultra 5 / 16GB / 512GB", 0], ["Core Ultra 7 / 16GB / 512GB", 1600], ["Core Ultra 7 / 32GB / 1TB", 3200]], "The latest T14 with Intel Core Ultra processors, a durable build and good serviceability."],
    ["Lenovo", "ThinkPad T14s Gen 4", 10500, [["Core i5-1335U / 16GB / 512GB", 0], ["Core i7-1355U / 16GB / 512GB", 1700], ["Core i7-1365U / 32GB / 1TB", 3800]], "A slimmer, lighter version of the T14 for travelling professionals who still want ThinkPad toughness."],
    ["Lenovo", "ThinkPad T16 Gen 2", 8800, [["Core i5-1335U / 16GB / 512GB", 0], ["Core i7-1355U / 16GB / 1TB", 2200], ["Core i7-1365U / 32GB / 1TB", 3600]], "A larger 16-inch ThinkPad for people who want extra screen space for spreadsheets and design files."],
    ["Lenovo", "ThinkPad E14 Gen 5", 4800, [["Core i3-1315U / 8GB / 256GB SSD", 0], ["Core i5-1335U / 8GB / 256GB SSD", 800], ["Core i5-1335U / 16GB / 512GB SSD", 1500], ["Core i7-1355U / 16GB / 1TB SSD", 2900]], "Affordable ThinkPad with the classic keyboard and a durable build."],
    ["Lenovo", "ThinkPad E15 Gen 4", 5000, [["Core i5-1235U / 8GB / 256GB SSD", 0], ["Core i5-1235U / 16GB / 512GB SSD", 1000], ["Core i7-1255U / 16GB / 1TB SSD", 2400]], "A 15.6-inch ThinkPad with a full numeric keypad for office work."],
    ["Lenovo", "ThinkPad L14 Gen 4", 5400, [["Core i5-1335U / 8GB / 256GB", 0], ["Core i5-1335U / 16GB / 512GB", 1000], ["Core i7-1355U / 16GB / 1TB", 2600]], "Solid business laptop built for the office and everyday work."],
    ["Lenovo", "ThinkPad L15 Gen 4", 5600, [["Core i5-1335U / 8GB / 256GB", 0], ["Core i5-1335U / 16GB / 512GB", 1000], ["Core i7-1355U / 16GB / 1TB", 2600]], "A 15.6-inch ThinkPad L-series laptop with a comfortable keyboard and dependable performance."],
    ["Lenovo", "ThinkPad P14s Gen 4", 11500, [["Core i7-1360P / 16GB / 512GB", 0], ["Core i7-1360P / 32GB / 1TB", 3000], ["Core i7-1360P / 64GB / 2TB", 7200]], "A compact mobile workstation for engineers and designers who need professional-grade reliability."],
    ["Lenovo", "IdeaPad Slim 3", 3300, [["Core i3-1215U / 8GB / 256GB SSD", 0], ["Ryzen 5 7520U / 8GB / 512GB SSD", 800], ["Core i5-1235U / 16GB / 512GB SSD", 1300], ["Core i7-1255U / 16GB / 1TB SSD", 2500]], "Slim, affordable laptop for students and home users."],
    ["Lenovo", "IdeaPad Slim 5", 5600, [["Ryzen 5 7530U / 16GB / 512GB", 0], ["Core i5-13420H / 16GB / 512GB", 700], ["Core Ultra 7 / 16GB / 1TB", 2200], ["Core Ultra 7 / 32GB / 1TB", 3600]], "Premium-feeling thin laptop with a bright display and long battery life."],
    ["Lenovo", "IdeaPad Flex 5", 5200, [["Ryzen 5 7530U / 8GB / 256GB", 0], ["Ryzen 5 7530U / 16GB / 512GB", 1100], ["Core i5-1335U / 16GB / 512GB", 1500]], "A touchscreen 2-in-1 with a 360-degree hinge, good for studying and note-taking."],
    ["Lenovo", "IdeaPad Gaming 3", 5800, [["Ryzen 5 / GTX 1650 / 8GB / 512GB", 0], ["Ryzen 5 / RTX 3050 / 16GB / 512GB", 1500], ["Core i5 / RTX 3050 / 16GB / 1TB", 2400], ["Core i7 / RTX 4050 / 16GB / 1TB", 4000]], "An entry-level gaming laptop with a dedicated graphics card for esports and creative apps."],
    ["Lenovo", "V15 G4", 3000, [["Core i3-1315U / 8GB / 256GB SSD", 0], ["Core i5-1335U / 8GB / 512GB SSD", 900], ["Ryzen 5 7520U / 16GB / 512GB SSD", 1300]], "A simple, affordable business laptop with a full-size keyboard for offices and schools."],
    ["Lenovo", "V14 G4", 3100, [["Core i3-1315U / 8GB / 256GB SSD", 0], ["Core i5-1335U / 8GB / 512GB SSD", 900], ["Ryzen 5 7520U / 16GB / 512GB SSD", 1300]], "A compact 14-inch business laptop that is easy to carry."],
    ["Lenovo", "Yoga Slim 7", 9500, [["Core Ultra 7 / 16GB / 512GB", 0], ["Core Ultra 7 / 16GB / 1TB", 1500], ["Core Ultra 7 / 32GB / 1TB", 3200]], "Elegant thin-and-light laptop with a great display and strong performance."],
    ["Lenovo", "Yoga 7i 2-in-1", 8200, [["Core Ultra 5 / 16GB / 512GB", 0], ["Core Ultra 7 / 16GB / 1TB", 2400], ["Core Ultra 7 / 32GB / 1TB", 3800]], "A versatile touchscreen convertible laptop for work, study and creativity."],
    ["Lenovo", "Yoga 9i 2-in-1", 14500, [["Core Ultra 7 / 16GB / 1TB", 0], ["Core Ultra 7 / 32GB / 1TB", 2200], ["Core Ultra 7 / 32GB / 2TB", 4400]], "Premium 2-in-1 with a rotating soundbar hinge and an OLED touchscreen."],
    ["Lenovo", "Yoga 6", 5400, [["Ryzen 5 7530U / 8GB / 256GB", 0], ["Ryzen 5 7530U / 16GB / 512GB", 1200], ["Ryzen 7 7730U / 16GB / 1TB", 2400]], "A fabric-covered 2-in-1 with a touchscreen that is stylish and practical."],
    ["Lenovo", "Legion 5i", 9800, [["Core i5 / RTX 4050 / 16GB / 512GB", 0], ["Core i7 / RTX 4060 / 16GB / 512GB", 1800], ["Core i7 / RTX 4060 / 16GB / 1TB", 2600], ["Core i7 / RTX 4070 / 32GB / 1TB", 4200]], "Gaming laptop with a 16-inch 165Hz-class display and excellent thermal performance."],
    ["Lenovo", "Legion 5 AMD", 9200, [["Ryzen 5 / RTX 4050 / 16GB / 512GB", 0], ["Ryzen 7 / RTX 4060 / 16GB / 1TB", 2400], ["Ryzen 7 / RTX 4070 / 32GB / 1TB", 4300]], "An AMD-powered Legion gaming laptop with strong value for money."],
    ["Lenovo", "Legion Pro 5i", 14500, [["Core i7 / RTX 4060 / 16GB / 1TB", 0], ["Core i7 / RTX 4070 / 32GB / 1TB", 3600], ["Core i9 / RTX 4070 / 32GB / 1TB", 5200]], "A higher-performance Legion for competitive gamers who want a larger cooling system."],
    ["Lenovo", "Legion Pro 7i", 19500, [["Core i9 / RTX 4080 / 32GB / 1TB", 0], ["Core i9 / RTX 4090 / 32GB / 2TB", 8500], ["Core i9 / RTX 4090 / 64GB / 2TB", 11500]], "A flagship gaming laptop with top-tier performance and cooling."],
    ["Lenovo", "Legion Slim 5", 11500, [["Ryzen 7 / RTX 4060 / 16GB / 512GB", 0], ["Ryzen 7 / RTX 4060 / 16GB / 1TB", 1000], ["Ryzen 7 / RTX 4070 / 32GB / 1TB", 3800]], "A slimmer Legion that is easier to carry but still powerful enough for modern games."],
    ["Lenovo", "LOQ 15", 6800, [["Core i5 / RTX 3050 / 12GB / 512GB", 0], ["Core i5 / RTX 4050 / 16GB / 512GB", 1500], ["Core i7 / RTX 4050 / 16GB / 1TB", 2400], ["Core i7 / RTX 4060 / 16GB / 1TB", 3600]], "Entry-level gaming laptop to start gaming without breaking the bank."],
    ["Lenovo", "LOQ 16", 7800, [["Ryzen 5 / RTX 4050 / 16GB / 512GB", 0], ["Core i7 / RTX 4060 / 16GB / 1TB", 3000], ["Core i7 / RTX 4070 / 32GB / 1TB", 5000]], "A 16-inch LOQ with a bigger screen and a dedicated graphics card for games and creative work."],
    ["Lenovo", "ThinkBook 14 G6", 4600, [["Core i5-1335U / 8GB / 256GB", 0], ["Core i5-1335U / 16GB / 512GB", 1000], ["Core i7-1355U / 16GB / 1TB", 2400]], "Modern business laptop with a clean look and strong everyday performance."],
    ["Lenovo", "ThinkBook 15 G6", 4800, [["Core i5-1335U / 8GB / 256GB", 0], ["Core i5-1335U / 16GB / 512GB", 1000], ["Core i7-1355U / 16GB / 1TB", 2400]], "A 15.6-inch ThinkBook with a numeric keypad, ideal for office and finance work."],
    ["Lenovo", "ThinkBook 16 G6", 5200, [["Core i5-1335U / 16GB / 512GB", 0], ["Core i7-1355U / 16GB / 1TB", 2200], ["Ryzen 7 7730U / 16GB / 1TB", 1800]], "A larger 16-inch ThinkBook with a roomy display for multitasking."],
    ["Lenovo", "ThinkCentre M70s Gen 4", 4300, [["Core i3-13100 / 8GB / 256GB", 0], ["Core i5-13400 / 8GB / 256GB", 1000], ["Core i5-13400 / 16GB / 512GB", 1800], ["Core i7-13700 / 16GB / 1TB", 3200]], "Small form factor desktop that is quiet, durable and easy to maintain."],
    ["Lenovo", "ThinkCentre M70q Tiny", 4500, [["Core i3-12100T / 8GB / 256GB", 0], ["Core i5-12400T / 8GB / 256GB", 900], ["Core i5-12400T / 16GB / 512GB", 1600]], "A tiny desktop that mounts behind a monitor, great for offices with limited space."],
    ["Lenovo", "ThinkCentre neo 50s", 3900, [["Core i3-12100 / 8GB / 256GB", 0], ["Core i5-12400 / 8GB / 512GB", 1000], ["Core i5-12400 / 16GB / 1TB", 1900]], "A dependable small-business desktop at a friendly price."],
    ["Lenovo", "IdeaCentre 3", 3600, [["Core i3-12100 / 8GB / 256GB", 0], ["Core i5-12400 / 8GB / 512GB", 1000], ["Ryzen 5 5500 / 16GB / 512GB", 1500]], "A compact home desktop for work, study and entertainment."],
    ["Lenovo", "IdeaCentre AIO 3", 5200, [["Core i3-1215U / 8GB / 256GB", 0], ["Core i5-1235U / 8GB / 512GB", 1100], ["Core i5-1235U / 16GB / 1TB", 2100]], "An all-in-one desktop with the computer built into a 23.8-inch display, saving space at home or the office."]
];


/* ---- data: laptops_d ---- */
const LAPTOPS_D = [
["Asus","Vivobook 15 X1504",3700,[["Core i3-1315U / 8GB / 256GB SSD",0],["Core i5-1335U / 8GB / 512GB SSD",900],["Core i5-1335U / 16GB / 512GB SSD",1300],["Core i7-1355U / 16GB / 1TB SSD",2500]],"Everyday 15.6-inch Full HD laptop for students and office work, with a comfortable keyboard and a slim body."],
["Asus","Vivobook Go 15",2800,[["Ryzen 3 7320U / 8GB / 256GB SSD",0],["Ryzen 5 7520U / 8GB / 512GB SSD",700],["Core i3-N305 / 8GB / 256GB SSD",100],["Ryzen 5 7520U / 16GB / 512GB SSD",1100]],"Budget-friendly and lightweight, a good first laptop for browsing, online classes and Microsoft Office."],
["Asus","Vivobook 14 Flip",4300,[["Core i3-1215U / 8GB / 256GB SSD",0],["Core i5-1235U / 8GB / 512GB SSD",900],["Ryzen 5 7530U / 16GB / 512GB SSD",1400],["Core i7-1255U / 16GB / 1TB SSD",2400]],"A 14-inch 2-in-1 with a touchscreen that folds into tablet mode, useful for note-taking and presentations."],
["Asus","Vivobook S 14 OLED",7400,[["Core Ultra 5 125H / 16GB / 512GB SSD",0],["Core Ultra 7 155H / 16GB / 1TB SSD",1900],["Core Ultra 7 155H / 32GB / 1TB SSD",3100],["Snapdragon X Plus / 16GB / 512GB SSD",300]],"Stylish thin laptop with a vivid OLED display and a modern processor, aimed at professionals and creators."],
["Asus","Vivobook S 16",7900,[["Core Ultra 7 155H / 16GB / 512GB SSD",0],["Core Ultra 7 155H / 16GB / 1TB SSD",900],["Core Ultra 9 185H / 32GB / 1TB SSD",3200],["Ryzen 7 8845HS / 16GB / 1TB SSD",1100]],"A larger 16-inch Vivobook with a roomy display for multitasking, spreadsheets and photo editing."],
["Asus","Vivobook Pro 15 OLED",9800,[["Core i7-13700H / RTX 3050 / 16GB / 512GB",0],["Core i7-13700H / RTX 4050 / 16GB / 1TB",1700],["Ryzen 7 7735HS / RTX 3050 / 16GB / 1TB",1100],["Core i9-13900H / RTX 4060 / 32GB / 1TB",4200]],"Creator-oriented laptop pairing an OLED screen with a dedicated NVIDIA graphics card for editing and design work."],
["Asus","Zenbook 14 OLED UX3405",9200,[["Core Ultra 5 125H / 16GB / 512GB SSD",0],["Core Ultra 7 155H / 16GB / 1TB SSD",2300],["Core Ultra 7 155H / 32GB / 1TB SSD",3500],["Core Ultra 9 185H / 32GB / 2TB SSD",5600]],"Light, premium 14-inch laptop with a sharp OLED display and a metal body, made for travel and daily productivity."],
["Asus","Zenbook 14 Flip OLED",8900,[["Core i5-1340P / 16GB / 512GB SSD",0],["Core i7-1360P / 16GB / 1TB SSD",1900],["Ryzen 7 7730U / 16GB / 1TB SSD",1500],["Core i7-1360P / 32GB / 1TB SSD",3000]],"Convertible OLED laptop that flips into a tablet, with a stylus-friendly touchscreen."],
["Asus","Zenbook S 14",13500,[["Core Ultra 7 258V / 16GB / 512GB",0],["Core Ultra 7 258V / 32GB / 1TB",2800],["Core Ultra 9 288V / 32GB / 1TB",4100],["Core Ultra 9 288V / 32GB / 2TB",5600]],"Ultra-thin premium Zenbook with a 3K OLED display and a lightweight ceraluminum finish."],
["Asus","Zenbook S 16",16500,[["Ryzen AI 9 HX 370 / 24GB / 1TB",0],["Ryzen AI 9 HX 370 / 32GB / 1TB",1300],["Ryzen AI 9 HX 370 / 32GB / 2TB",3300]],"A big-screen thin laptop with a 3K OLED panel and strong processing for creative and office work."],
["Asus","Zenbook Duo UX8406",17500,[["Core Ultra 7 155H / 16GB / 1TB",0],["Core Ultra 7 155H / 32GB / 1TB",1700],["Core Ultra 9 185H / 32GB / 2TB",4800]],"Dual-screen laptop with two OLED displays that lets you work across two screens anywhere."],
["Asus","ExpertBook B1 B1402",4600,[["Core i3-1215U / 8GB / 256GB SSD",0],["Core i5-1235U / 8GB / 512GB SSD",900],["Core i5-1335U / 16GB / 512GB SSD",1500],["Core i7-1355U / 16GB / 1TB SSD",2700]],"Business laptop designed for offices and schools, with a sturdy chassis and security features."],
["Asus","ExpertBook B5 Flip",11500,[["Core i5-1340P / 16GB / 512GB",0],["Core i7-1360P / 16GB / 1TB",2200],["Core i7-1360P / 32GB / 1TB",3400]],"Premium business 2-in-1 with a durable lightweight body and a touch display."],
["Asus","ProArt Studiobook 16",24500,[["Core i7-13700H / RTX 4060 / 32GB / 1TB",0],["Core i9-13980HX / RTX 4070 / 32GB / 1TB",6500],["Core i9-13980HX / RTX 4080 / 64GB / 2TB",13500]],"Workstation-class laptop for 3D, video and design professionals, with a colour-accurate OLED panel."],
["Asus","ProArt P16",23500,[["Ryzen AI 9 HX 370 / RTX 4060 / 32GB / 1TB",0],["Ryzen AI 9 HX 370 / RTX 4070 / 32GB / 2TB",5500],["Ryzen AI 9 HX 370 / RTX 4070 / 64GB / 2TB",8200]],"Creator laptop with a large OLED display and a dedicated dial for adjusting creative software."],
["Asus","ROG Strix G16 G614",12500,[["Core i7-13650HX / RTX 4060 / 16GB / 512GB",0],["Core i7-13650HX / RTX 4060 / 16GB / 1TB",900],["Core i9-13980HX / RTX 4070 / 32GB / 1TB",5000],["Core i9-14900HX / RTX 4070 / 32GB / 1TB",5900]],"Gaming laptop with a 16-inch high-refresh display and a strong cooling system for high frame rates."],
["Asus","ROG Strix G18",17500,[["Core i9-14900HX / RTX 4060 / 16GB / 1TB",0],["Core i9-14900HX / RTX 4070 / 32GB / 1TB",3800],["Core i9-14900HX / RTX 4080 / 32GB / 2TB",9500]],"An 18-inch gaming laptop with a large high-refresh screen for immersive play."],
["Asus","ROG Strix Scar 16",26500,[["Core i9-14900HX / RTX 4070 / 32GB / 1TB",0],["Core i9-14900HX / RTX 4080 / 32GB / 2TB",6500],["Core i9-14900HX / RTX 4090 / 64GB / 2TB",13500]],"A flagship competitive gaming laptop focused on speed, cooling and a fast display."],
["Asus","ROG Zephyrus G14",18500,[["Ryzen 9 8945HS / RTX 4060 / 16GB / 1TB",0],["Ryzen 9 8945HS / RTX 4070 / 32GB / 1TB",4600],["Ryzen 9 8945HS / RTX 4070 / 32GB / 2TB",6100],["Ryzen AI 9 HX 370 / RTX 5070 Ti / 32GB / 1TB",8500]],"Compact, portable gaming laptop with an OLED display that is also great for creative work."],
["Asus","ROG Zephyrus G16",24500,[["Core Ultra 9 185H / RTX 4070 / 32GB / 1TB",0],["Core Ultra 9 185H / RTX 4080 / 32GB / 2TB",6800],["Ryzen AI 9 HX 370 / RTX 5070 Ti / 32GB / 1TB",3900],["Ryzen AI 9 HX 370 / RTX 5080 / 64GB / 2TB",10500]],"Slim 16-inch gaming and creator laptop with an OLED display and a premium metal design."],
["Asus","ROG Flow X13",16500,[["Ryzen 9 6900HS / RTX 3050 Ti / 16GB / 512GB",0],["Ryzen 9 7940HS / RTX 4050 / 16GB / 1TB",3300],["Ryzen 9 7940HS / RTX 4060 / 32GB / 1TB",5000]],"Small convertible gaming laptop with a touchscreen, light enough to carry everywhere."],
["Asus","ROG Flow Z13",21500,[["Ryzen AI Max+ 395 / 32GB / 1TB",0],["Ryzen AI Max+ 395 / 64GB / 1TB",3800],["Ryzen AI Max+ 395 / 128GB / 2TB",9500]],"A detachable gaming tablet with powerful integrated graphics, for gaming and creating on the go."],
["Asus","ROG Ally X",8800,[["Ryzen Z1 Extreme / 24GB / 1TB",0]],"A Windows handheld gaming device with a Full HD 120Hz screen and a large battery."],
["Asus","TUF Gaming F15",6800,[["Core i5-11400H / RTX 3050 / 8GB / 512GB",0],["Core i5-12500H / RTX 3050 Ti / 16GB / 512GB",1300],["Core i7-12700H / RTX 3060 / 16GB / 1TB",2800],["Core i7-13620H / RTX 4060 / 16GB / 1TB",3600]],"Durable gaming laptop with a military-grade build and a 144Hz display, aimed at value-minded gamers."],
["Asus","TUF Gaming A15",6500,[["Ryzen 5 7535HS / RTX 2050 / 8GB / 512GB",0],["Ryzen 5 7535HS / RTX 3050 / 16GB / 512GB",1000],["Ryzen 7 7735HS / RTX 4050 / 16GB / 1TB",2800],["Ryzen 7 7840HS / RTX 4060 / 16GB / 1TB",3700]],"AMD-powered TUF gaming laptop with long battery life for its class and a tough chassis."],
["Asus","TUF Gaming A16 Advantage",8200,[["Ryzen 7 7735HS / RX 7600S / 16GB / 512GB",0],["Ryzen 9 7940HS / RX 7600S / 16GB / 1TB",2200],["Ryzen 9 7940HS / RX 7700S / 32GB / 1TB",3900]],"A 16-inch gaming laptop built around an AMD graphics card with a durable design."],
["Asus","TUF Gaming F16",9200,[["Core i5-13450HX / RTX 4050 / 16GB / 512GB",0],["Core i7-13650HX / RTX 4060 / 16GB / 1TB",2200],["Core i7-13650HX / RTX 4070 / 32GB / 1TB",4300],["Core i9-13900HX / RTX 4070 / 32GB / 1TB",5800]],"16-inch TUF with a 165Hz display and strong cooling for esports and AAA games."],
["Asus","Chromebook CX1400",2400,[["Celeron N4500 / 4GB / 64GB eMMC",0],["Celeron N4500 / 8GB / 128GB eMMC",500],["Pentium Silver N6000 / 8GB / 128GB",800]],"A simple, fast-booting Chromebook for school and web-based work."],
["Asus","Chromebook Plus CX34",4200,[["Core i3-1215U / 8GB / 128GB",0],["Core i3-1215U / 8GB / 256GB",350],["Core i5-1235U / 16GB / 256GB",1400]],"A step-up Chromebook with more memory for smoother multitasking."],
["Acer","Aspire 3 A315",3000,[["Core i3-N305 / 8GB / 256GB SSD",0],["Core i3-1215U / 8GB / 512GB SSD",700],["Ryzen 5 7520U / 8GB / 512GB SSD",900],["Core i5-1235U / 16GB / 512GB SSD",1500]],"A practical 15.6-inch laptop for web browsing, classes and Office work at a friendly price."],
["Acer","Aspire 5 A515",4200,[["Core i3-1315U / 8GB / 512GB SSD",0],["Core i5-1335U / 8GB / 512GB SSD",900],["Core i5-1335U / 16GB / 1TB SSD",1700],["Core i7-1355U / 16GB / 1TB SSD",2500]],"Popular all-rounder with a Full HD screen and a good keyboard, suited to study and work."],
["Acer","Aspire 7 A715",5800,[["Core i5-12450H / GTX 1650 / 8GB / 512GB",0],["Ryzen 5 5625U / RTX 2050 / 16GB / 512GB",1500],["Core i5-12450H / RTX 2050 / 16GB / 1TB",2000],["Core i7-12650H / RTX 3050 / 16GB / 1TB",3000]],"An entry-level gaming and creator laptop with a dedicated graphics card at a modest price."],
["Acer","Aspire Go 15",2600,[["Core i3-N305 / 8GB / 256GB SSD",0],["Ryzen 3 7320U / 8GB / 256GB SSD",150],["Core i3-N305 / 8GB / 512GB SSD",450]],"Lightweight budget laptop for basic tasks like email, documents and video calls."],
["Acer","Aspire Vero",5200,[["Core i5-1235U / 16GB / 512GB SSD",0],["Core i5-1335U / 16GB / 1TB SSD",1100],["Core i7-1355U / 16GB / 1TB SSD",2000]],"An eco-minded laptop using recycled plastics, with a clean look and reliable everyday performance."],
["Acer","Swift Go 14",6800,[["Core Ultra 5 125H / 16GB / 512GB",0],["Core Ultra 7 155H / 16GB / 1TB",2100],["Core Ultra 7 155H / 32GB / 1TB",3300],["Core i7-13700H / 16GB / 512GB",1200]],"Thin and light laptop with an OLED display, ideal for people who are always on the move."],
["Acer","Swift 14 AI",8800,[["Core Ultra 7 258V / 16GB / 512GB",0],["Core Ultra 7 258V / 32GB / 1TB",2300],["Core Ultra 5 226V / 16GB / 512GB",-900]],"A thin laptop built for all-day battery life and on-device AI features."],
["Acer","Swift X 14",9500,[["Ryzen 7 7840HS / RTX 4050 / 16GB / 512GB",0],["Ryzen 7 7840HS / RTX 4050 / 16GB / 1TB",900],["Core Ultra 7 155H / RTX 4060 / 32GB / 1TB",3400]],"Slim creator laptop that includes a dedicated graphics card for editing and design."],
["Acer","Swift Edge 16",11500,[["Ryzen 7 7840U / 16GB / 1TB",0],["Ryzen 7 7840U / 32GB / 1TB",1800]],"A very light 16-inch laptop with an OLED display and a magnesium alloy body."],
["Acer","Nitro V 15",5600,[["Core i5-13420H / RTX 2050 / 8GB / 512GB",0],["Core i5-13420H / RTX 3050 / 16GB / 512GB",1300],["Core i5-13420H / RTX 4050 / 16GB / 1TB",2700],["Ryzen 5 7535HS / RTX 4050 / 16GB / 512GB",2200]],"Value gaming laptop that is easy to afford and good for esports and casual gaming."],
["Acer","Nitro V 16",7200,[["Ryzen 7 8845HS / RTX 4050 / 16GB / 512GB",0],["Ryzen 7 8845HS / RTX 4060 / 16GB / 1TB",2600],["Core i7-13620H / RTX 4060 / 16GB / 1TB",2400],["Core i7-13620H / RTX 4050 / 16GB / 512GB",300]],"A 16-inch gaming laptop with a 165Hz display and a strong value for money."],
["Acer","Nitro 5 AN515",6200,[["Core i5-12500H / RTX 3050 / 8GB / 512GB",0],["Core i5-12500H / RTX 3050 Ti / 16GB / 512GB",1200],["Core i7-12700H / RTX 3060 / 16GB / 1TB",2800],["Ryzen 7 6800H / RTX 3060 / 16GB / 1TB",2600]],"A long-running Nitro gaming laptop with a 15.6-inch 144Hz display."],
["Acer","Nitro 17",9500,[["Core i7-13700H / RTX 4050 / 16GB / 1TB",0],["Core i7-13700H / RTX 4060 / 16GB / 1TB",1500],["Ryzen 7 7840HS / RTX 4070 / 32GB / 1TB",4200]],"Large 17.3-inch gaming laptop, great for a bigger screen and strong cooling."],
["Acer","Predator Helios Neo 16",12500,[["Core i5-13500HX / RTX 4050 / 16GB / 512GB",0],["Core i7-13700HX / RTX 4060 / 16GB / 1TB",2300],["Core i7-14700HX / RTX 4070 / 32GB / 1TB",5300],["Core i9-14900HX / RTX 4070 / 32GB / 1TB",6500]],"Performance gaming laptop with a high-refresh 16-inch display and effective thermals."],
["Acer","Predator Helios 16",16500,[["Core i7-13700HX / RTX 4060 / 16GB / 1TB",0],["Core i7-13700HX / RTX 4070 / 32GB / 1TB",3400],["Core i9-13900HX / RTX 4080 / 32GB / 1TB",7800]],"High-end 16-inch gaming laptop with a fast display and strong CPU performance."],
["Acer","Predator Helios 18",23500,[["Core i9-14900HX / RTX 4070 / 32GB / 1TB",0],["Core i9-14900HX / RTX 4080 / 32GB / 2TB",7500],["Core i9-14900HX / RTX 4090 / 64GB / 2TB",14500]],"An 18-inch gaming powerhouse with a big display and top-tier components."],
["Acer","Predator Triton 14",17500,[["Core Ultra 7 155H / RTX 4050 / 16GB / 1TB",0],["Core Ultra 7 155H / RTX 4060 / 32GB / 1TB",3000]],"Compact premium gaming laptop with a bright mini-LED display and a light metal build."],
["Acer","TravelMate P2 TMP214",4300,[["Core i3-1315U / 8GB / 256GB SSD",0],["Core i5-1335U / 8GB / 512GB SSD",900],["Core i5-1335U / 16GB / 512GB SSD",1300],["Core i7-1355U / 16GB / 1TB SSD",2500]],"Business-focused 14-inch laptop with solid durability and security features."],
["Acer","TravelMate P4 TMP416",5900,[["Core i5-1335U / 16GB / 512GB SSD",0],["Core i7-1355U / 16GB / 1TB SSD",1700],["Ryzen 7 7730U / 16GB / 512GB SSD",900]],"A 16-inch business laptop with a roomy screen and a sturdy body."],
["Acer","Extensa 15 EX215",2700,[["Core i3-1115G4 / 8GB / 256GB SSD",0],["Core i3-1215U / 8GB / 512GB SSD",650],["Core i5-1235U / 8GB / 512GB SSD",1100]],"Economical 15.6-inch laptop for offices and schools."],
["Acer","Chromebook Spin 714",5100,[["Core i5-1335U / 8GB / 256GB",0],["Core i5-1335U / 16GB / 256GB",650],["Core i3-1315U / 8GB / 128GB",-500]],"A premium Chromebook convertible with a touchscreen and a strong all-metal build."],
["Acer","Chromebook 315",2300,[["Celeron N4500 / 4GB / 64GB eMMC",0],["Celeron N4500 / 8GB / 128GB eMMC",450],["Pentium Silver N6000 / 8GB / 128GB",750]],"Affordable Chromebook with a large screen for school and everyday web use."],
["MSI","Modern 14",3600,[["Core i3-1215U / 8GB / 256GB SSD",0],["Core i5-1235U / 16GB / 512GB SSD",1100],["Core i5-1335U / 16GB / 512GB SSD",1500],["Core i7-1355U / 16GB / 1TB SSD",2700]],"Clean, professional-looking 14-inch laptop for work and study."],
["MSI","Modern 15",3900,[["Core i5-1235U / 8GB / 512GB SSD",0],["Core i5-1335U / 16GB / 512GB SSD",900],["Ryzen 5 7530U / 16GB / 512GB SSD",1000],["Core i7-1355U / 16GB / 1TB SSD",2200]],"A 15.6-inch everyday laptop with a slim body and a comfortable keyboard."],
["MSI","Prestige 13 AI+ Evo",12500,[["Core Ultra 7 258V / 32GB / 1TB",0],["Core Ultra 7 258V / 32GB / 2TB",1900],["Core Ultra 5 226V / 16GB / 512GB",-1800]],"An extremely light premium laptop for business travel with long battery life."],
["MSI","Prestige 16 AI Evo",14500,[["Core Ultra 7 155H / 16GB / 1TB",0],["Core Ultra 7 155H / 32GB / 1TB",1700],["Core Ultra 9 185H / 32GB / 2TB",4200]],"A 16-inch lightweight premium laptop with an OLED display, for professionals."],
["MSI","Katana 15 B13V",7800,[["Core i7-13620H / RTX 4050 / 16GB / 512GB",0],["Core i7-13620H / RTX 4060 / 16GB / 1TB",2300],["Core i7-13620H / RTX 4070 / 32GB / 1TB",4300],["Core i5-13420H / RTX 4050 / 16GB / 512GB",-800]],"Gaming laptop with a 144Hz display and a strong cooling system at a fair price."],
["MSI","Katana 17 B13V",9200,[["Core i7-13620H / RTX 4060 / 16GB / 1TB",0],["Core i7-13620H / RTX 4070 / 32GB / 1TB",2200],["Core i9-13900H / RTX 4070 / 32GB / 1TB",3600]],"A 17.3-inch gaming laptop for a bigger screen experience."],
["MSI","Cyborg 15 A13V",6200,[["Core i5-12450H / RTX 4050 / 16GB / 512GB",0],["Core i7-13620H / RTX 4050 / 16GB / 1TB",1700],["Core i7-13620H / RTX 4060 / 16GB / 1TB",2800],["Core i5-12450H / RTX 3050 / 8GB / 512GB",-900]],"Lightweight entry gaming laptop with a distinctive translucent design."],
["MSI","Thin GF63 12UC",5400,[["Core i5-12450H / RTX 3050 / 8GB / 512GB",0],["Core i5-12450H / RTX 3050 / 16GB / 512GB",500],["Core i7-12650H / RTX 3050 / 16GB / 1TB",1700],["Core i7-12650H / RTX 4050 / 16GB / 1TB",2600]],"Thin and light gaming laptop that is great for students who also game."],
["MSI","Thin 15 B12UC",5000,[["Core i5-12450H / RTX 3050 / 8GB / 512GB",0],["Core i5-12450H / RTX 3050 / 16GB / 512GB",500],["Core i7-12650H / RTX 3050 / 16GB / 1TB",1700]],"An affordable thin gaming laptop with a 144Hz display."],
["MSI","Pulse 15 B13V",9800,[["Core i7-13620H / RTX 4060 / 16GB / 1TB",0],["Core i7-13700H / RTX 4070 / 32GB / 1TB",3200],["Core i9-13900H / RTX 4070 / 32GB / 2TB",5200]],"Powerful gaming laptop with a comfortable keyboard and a sharp display."],
["MSI","Pulse 17 AI",12500,[["Core Ultra 7 155H / RTX 4060 / 16GB / 1TB",0],["Core Ultra 7 155H / RTX 4070 / 32GB / 1TB",3300],["Core Ultra 9 185H / RTX 4070 / 32GB / 2TB",5500]],"A large 17-inch gaming laptop with modern Intel Core Ultra processors."],
["MSI","Raider GE68HX",24500,[["Core i9-13950HX / RTX 4070 / 32GB / 1TB",0],["Core i9-14900HX / RTX 4080 / 32GB / 2TB",7500],["Core i9-14900HX / RTX 4090 / 64GB / 2TB",14500]],"A high-performance gaming laptop with a large cooling system and a fast display."],
["MSI","Raider 18 HX",31500,[["Core i9-14900HX / RTX 4080 / 32GB / 2TB",0],["Core i9-14900HX / RTX 4090 / 64GB / 2TB",7500]],"An 18-inch flagship gaming laptop for maximum performance."],
["MSI","Stealth 16 AI Studio",22500,[["Core Ultra 9 185H / RTX 4070 / 32GB / 2TB",0],["Core Ultra 9 185H / RTX 4080 / 32GB / 2TB",6000],["Core Ultra 7 155H / RTX 4060 / 16GB / 1TB",-4000]],"A thin creator and gaming laptop with a QHD+ OLED display."],
["MSI","Stealth 14 AI Studio",17500,[["Core Ultra 7 155H / RTX 4050 / 16GB / 1TB",0],["Core Ultra 7 155H / RTX 4060 / 32GB / 1TB",3200]],"A compact 14-inch gaming laptop with a premium metal design."],
["MSI","Titan 18 HX",52500,[["Core i9-14900HX / RTX 4080 / 64GB / 2TB",0],["Core i9-14900HX / RTX 4090 / 128GB / 4TB",12500]],"MSI's top-end 18-inch desktop-replacement gaming laptop."],
["MSI","Creator Z16",21500,[["Core i7-12700H / RTX 3060 / 32GB / 1TB",0],["Core i9-12900H / RTX 3070 Ti / 32GB / 2TB",5500]],"A creator laptop with a colour-accurate touch display for design and video work."],
["Microsoft","Surface Laptop 7 13.8-inch",11500,[["Snapdragon X Plus / 16GB / 256GB",0],["Snapdragon X Plus / 16GB / 512GB",1800],["Snapdragon X Elite / 16GB / 512GB",3400],["Snapdragon X Elite / 32GB / 1TB",5600]],"Premium Windows laptop with a sharp touchscreen, long battery life and an excellent keyboard."],
["Microsoft","Surface Laptop 7 15-inch",14500,[["Snapdragon X Plus / 16GB / 256GB",0],["Snapdragon X Elite / 16GB / 512GB",3000],["Snapdragon X Elite / 32GB / 1TB",5500]],"The larger Surface Laptop with a 15-inch touchscreen and a refined design."],
["Microsoft","Surface Laptop Go 3",6200,[["Core i5-1235U / 8GB / 256GB",0],["Core i5-1235U / 16GB / 256GB",900],["Core i5-1235U / 16GB / 512GB",1500]],"A light, compact Surface that is easy to carry to class or work."],
["Microsoft","Surface Laptop 5",10500,[["Core i5-1235U / 8GB / 256GB",0],["Core i7-1255U / 16GB / 512GB",2600],["Core i7-1255U / 16GB / 1TB",3900]],"Elegant Surface laptop with a bright PixelSense touchscreen."],
["Microsoft","Surface Pro 11",12500,[["Snapdragon X Plus / 16GB / 256GB",0],["Snapdragon X Elite / 16GB / 512GB",3300],["Snapdragon X Elite / 32GB / 1TB",6000]],"A 2-in-1 tablet and laptop with an OLED display and a detachable keyboard."],
["Microsoft","Surface Pro 9",9500,[["Core i5-1235U / 8GB / 256GB",0],["Core i7-1255U / 16GB / 256GB",2400],["Core i7-1255U / 16GB / 512GB",3600]],"Versatile 2-in-1 with a kickstand and a 13-inch touchscreen."],
["Microsoft","Surface Laptop Studio 2",22500,[["Core i7-13700H / RTX 4050 / 16GB / 512GB",0],["Core i7-13700H / RTX 4060 / 32GB / 1TB",5500],["Core i7-13700H / RTX 4060 / 64GB / 2TB",9500]],"A creator-focused Surface with a pull-forward screen and a dedicated graphics card."],
["Microsoft","Surface Go 4",4600,[["Pentium N200 / 8GB / 128GB",0],["Pentium N200 / 8GB / 256GB",650]],"A small and light Windows tablet for students and mobile work."],
["Samsung","Galaxy Book4",5800,[["Core i5-1335U / 8GB / 256GB",0],["Core i5-1335U / 16GB / 512GB",1500],["Core i7-1355U / 16GB / 512GB",2600]],"Everyday Galaxy laptop with an AMOLED display and links well with Galaxy phones."],
["Samsung","Galaxy Book4 Pro",13500,[["Core Ultra 5 125H / 16GB / 512GB",0],["Core Ultra 7 155H / 16GB / 512GB",1700],["Core Ultra 7 155H / 32GB / 1TB",3600]],"Slim laptop with a vivid AMOLED touchscreen and seamless Galaxy phone integration."],
["Samsung","Galaxy Book4 Pro 360",15500,[["Core Ultra 7 155H / 16GB / 512GB",0],["Core Ultra 7 155H / 32GB / 1TB",3200],["Core Ultra 5 125H / 16GB / 512GB",-1800]],"A 2-in-1 convertible with an AMOLED touchscreen and S Pen support."],
["Samsung","Galaxy Book4 Edge",11500,[["Snapdragon X Elite / 16GB / 512GB",0],["Snapdragon X Elite / 16GB / 1TB",1500]],"An Arm-based Galaxy Book with strong battery life and a lightweight design."],
["Samsung","Galaxy Book3 Pro",9500,[["Core i5-1340P / 16GB / 512GB",0],["Core i7-1360P / 16GB / 1TB",2200],["Core i7-1360P / 32GB / 1TB",3400]],"Thin and light Galaxy laptop with a vibrant AMOLED display."],
["LG","Gram 14",9500,[["Core i5-1340P / 16GB / 512GB",0],["Core i7-1360P / 16GB / 1TB",2300],["Core Ultra 7 155H / 16GB / 512GB",3000]],"An ultralight 14-inch laptop that is very easy to carry all day."],
["LG","Gram 16",11500,[["Core i5-1340P / 16GB / 512GB",0],["Core i7-1360P / 16GB / 1TB",2400],["Core Ultra 7 155H / 16GB / 1TB",3600],["Core Ultra 7 155H / 32GB / 2TB",5600]],"A big-screen 16-inch laptop with a very low weight for its size."],
["LG","Gram 17",12500,[["Core i7-1360P / 16GB / 1TB",0],["Core i7-1360P / 32GB / 2TB",2900],["Core Ultra 7 155H / 32GB / 1TB",3600]],"A large 17-inch lightweight laptop for people who want maximum screen space."],
["LG","Gram Pro 16",14500,[["Core Ultra 7 155H / 16GB / 512GB",0],["Core Ultra 7 155H / 32GB / 1TB",2400],["Core Ultra 7 155H / RTX 3050 / 32GB / 1TB",5200]],"Premium ultralight 16-inch laptop with a bright OLED display."],
["LG","Gram 2-in-1 14",11500,[["Core i5-1340P / 16GB / 512GB",0],["Core i7-1360P / 16GB / 1TB",2200]],"A lightweight convertible with a touchscreen and a stylus."],
["Huawei","MateBook D 15",4300,[["Core i3-1215U / 8GB / 256GB",0],["Core i5-1235U / 8GB / 512GB",1000],["Core i5-1340P / 16GB / 512GB",1900],["Core i7-1360P / 16GB / 1TB",3300]],"A well-built 15.6-inch laptop with a metal body and a Full HD display."],
["Huawei","MateBook D 16",5600,[["Core i5-12450H / 8GB / 512GB",0],["Core i5-13420H / 16GB / 512GB",1400],["Core i7-13700H / 16GB / 1TB",3100]],"A larger 16-inch Huawei laptop with a roomy screen and a strong battery."],
["Huawei","MateBook 14",6800,[["Core i5-1340P / 16GB / 512GB",0],["Core i7-1360P / 16GB / 1TB",2400],["Ryzen 7 7840HS / 16GB / 1TB",2000]],"Premium 14-inch laptop with a high-resolution touchscreen."],
["Huawei","MateBook X Pro",14500,[["Core Ultra 7 155H / 16GB / 1TB",0],["Core Ultra 9 185H / 32GB / 2TB",4200]],"Premium ultra-thin laptop with a 3K touch display and a refined metal design."],
["Huawei","MateBook 16s",8600,[["Core i7-13700H / 16GB / 1TB",0],["Core i9-13900H / 32GB / 1TB",3300]],"A big, high-resolution 16-inch laptop suited to creators and office professionals."],
["Razer","Blade 14",24500,[["Ryzen 9 8945HS / RTX 4060 / 16GB / 1TB",0],["Ryzen 9 8945HS / RTX 4070 / 32GB / 1TB",4500],["Ryzen 9 8945HS / RTX 4070 / 32GB / 2TB",6500]],"Compact premium gaming laptop with a CNC aluminium chassis."],
["Razer","Blade 16",36500,[["Core i9-14900HX / RTX 4070 / 32GB / 1TB",0],["Core i9-14900HX / RTX 4080 / 32GB / 2TB",8500],["Core i9-14900HX / RTX 4090 / 64GB / 2TB",15500]],"A high-end 16-inch gaming and creator laptop with a dual-mode display."],
["Razer","Blade 18",43500,[["Core i9-14900HX / RTX 4070 / 32GB / 1TB",0],["Core i9-14900HX / RTX 4080 / 32GB / 2TB",7000],["Core i9-14900HX / RTX 4090 / 64GB / 4TB",15000]],"Razer's large 18-inch flagship gaming laptop."],
["Razer","Blade 15",27500,[["Core i7-12800H / RTX 3070 Ti / 16GB / 1TB",0],["Core i7-12800H / RTX 3080 Ti / 32GB / 1TB",6500]],"A slim 15.6-inch gaming laptop with a premium metal body."],
["Gigabyte","Aorus 15",11500,[["Core i7-13700H / RTX 4060 / 16GB / 1TB",0],["Core i7-13700H / RTX 4070 / 16GB / 1TB",2700],["Core i7-13700H / RTX 4070 / 32GB / 2TB",4800]],"Fast gaming laptop with a high-refresh display and strong cooling."],
["Gigabyte","Aorus 16X",15500,[["Core i7-13700HX / RTX 4060 / 16GB / 1TB",0],["Core i9-14900HX / RTX 4070 / 32GB / 1TB",4500],["Core i9-14900HX / RTX 4070 / 32GB / 2TB",5600]],"A 16-inch gaming laptop that is portable for its performance class."],
["Gigabyte","Aorus 17H",19500,[["Core i7-13700H / RTX 4070 / 16GB / 1TB",0],["Core i7-13700H / RTX 4080 / 32GB / 2TB",6200]],"17.3-inch gaming laptop with a large high-refresh display."],
["Gigabyte","G5",5800,[["Core i5-12500H / RTX 3050 / 8GB / 512GB",0],["Core i5-12500H / RTX 3050 / 16GB / 512GB",500],["Core i5-13500H / RTX 4050 / 16GB / 1TB",2700]],"Entry-level gaming laptop with a 144Hz display."],
["Gigabyte","G6",7200,[["Core i7-13620H / RTX 4050 / 16GB / 512GB",0],["Core i7-13620H / RTX 4060 / 16GB / 1TB",1600],["Core i7-13620H / RTX 4060 / 32GB / 1TB",2300]],"A step-up gaming laptop with a 16-inch display and solid cooling."],
["Gigabyte","G5 KF",6500,[["Core i5-12500H / RTX 4060 / 8GB / 512GB",0],["Core i5-12500H / RTX 4060 / 16GB / 1TB",1400]],"A budget laptop with a modern RTX 40-series graphics card for gaming."],
["Gigabyte","Aero 16 OLED",17500,[["Core i7-13700H / RTX 4060 / 16GB / 1TB",0],["Core i9-13900H / RTX 4070 / 32GB / 1TB",4300],["Ryzen 9 7940HS / RTX 4070 / 32GB / 2TB",5500]],"Creator laptop with a 4K OLED display and certified colour accuracy."],
["Xiaomi","Redmi Book 15",2500,[["Core i3-1115G4 / 8GB / 256GB",0],["Core i5-1135G7 / 8GB / 512GB",900],["Core i5-1135G7 / 16GB / 512GB",1300]],"Affordable 15.6-inch laptop for everyday computing."],
["Xiaomi","Redmi Book Pro 15",5200,[["Core i5-12450H / 16GB / 512GB",0],["Core i7-12650H / 16GB / 1TB",2000],["Ryzen 7 6800H / 16GB / 512GB",1500]],"A well-specified Redmi laptop with a sharp 3.2K display."],
["Xiaomi","Book Pro 14",7600,[["Core Ultra 5 125H / 16GB / 512GB",0],["Core Ultra 7 155H / 16GB / 1TB",2300],["Core Ultra 7 155H / 32GB / 1TB",3400]],"A premium 14-inch laptop with a high-resolution OLED display."],
["Xiaomi","Book Pro 16",8800,[["Core Ultra 5 125H / 16GB / 512GB",0],["Core Ultra 7 155H / 16GB / 1TB",2200],["Core Ultra 9 185H / 32GB / 1TB",4300]],"A large 16-inch Xiaomi laptop with a vivid display for productivity."],
["Xiaomi","Redmi G Pro",8500,[["Core i7-13650HX / RTX 4060 / 16GB / 512GB",0],["Core i7-13650HX / RTX 4060 / 16GB / 1TB",900],["Core i9-14900HX / RTX 4070 / 32GB / 1TB",4500]],"A gaming laptop from Redmi with a high-refresh display."],
["Honor","MagicBook X14",3800,[["Core i3-12450H / 8GB / 256GB",0],["Core i5-12450H / 8GB / 512GB",800],["Core i5-13420H / 16GB / 512GB",1500]],"Light and affordable laptop with a metal body."],
["Honor","MagicBook X16",4400,[["Core i5-12450H / 8GB / 512GB",0],["Core i5-13420H / 16GB / 512GB",900],["Core i5-13420H / 16GB / 1TB",1500]],"A 16-inch Honor laptop with a roomy display for study and work."],
["Honor","MagicBook 14",5800,[["Core i5-13500H / 16GB / 512GB",0],["Core i5-13500H / 16GB / 1TB",900],["Core i7-13700H / 16GB / 1TB",2200]],"A premium 14-inch laptop with a 2.5K display and good battery life."],
["Honor","MagicBook Pro 16",8800,[["Core Ultra 5 125H / 16GB / 512GB",0],["Core Ultra 7 155H / 32GB / 1TB",3300],["Core Ultra 9 185H / 32GB / 2TB",5700]],"A flagship 16-inch Honor laptop with a bright display."],
["Dynabook","Satellite Pro C50",3300,[["Core i3-1115G4 / 8GB / 256GB",0],["Core i5-1135G7 / 8GB / 512GB",900],["Core i5-1235U / 16GB / 512GB",1600]],"Business laptop from the former Toshiba line, built for office and school use."],
["Dynabook","Tecra A40-K",6600,[["Core i5-1240P / 16GB / 512GB",0],["Core i7-1260P / 16GB / 1TB",2400],["Core i7-1260P / 32GB / 1TB",3600]],"A durable 14-inch business laptop with strong security features."],
["Dynabook","Portege X40-L",11500,[["Core i5-1340P / 16GB / 512GB",0],["Core i7-1360P / 16GB / 1TB",2400]],"An ultralight business laptop with a magnesium alloy body."],
["Chuwi","HeroBook Plus",1700,[["Celeron N4020 / 8GB / 256GB",0],["Celeron N4020 / 8GB / 512GB",300],["Celeron N5095 / 8GB / 256GB",250]],"A budget laptop for light tasks like browsing and videos."],
["Chuwi","GemiBook Plus",2300,[["Intel N100 / 8GB / 256GB",0],["Intel N100 / 16GB / 512GB",700],["Intel N100 / 16GB / 1TB",1100]],"An affordable 15.6-inch laptop with a metal-feel design."],
["Chuwi","CoreBook X",2800,[["Core i3-1215U / 8GB / 512GB",0],["Core i5-1235U / 16GB / 512GB",1000],["Core i5-1235U / 16GB / 1TB",1400]],"A budget laptop with a slim body and a faster Intel processor."],
["Chuwi","MiniBook X",2700,[["Intel N100 / 12GB / 512GB",0],["Intel N150 / 12GB / 512GB",250]],"A very small 10.5-inch convertible laptop that fits in a bag easily."],
["Framework","Laptop 13",10500,[["Core Ultra 5 125H / 16GB / 512GB",0],["Core Ultra 7 155H / 32GB / 1TB",3000],["Ryzen 7 7840U / 32GB / 1TB",2800],["Ryzen 5 7640U / 16GB / 512GB",500]],"A modular, repairable laptop that you can upgrade and fix yourself."],
["Framework","Laptop 16",18500,[["Ryzen 7 7840HS / 16GB / 1TB",0],["Ryzen 7 7840HS / RX 7700S / 32GB / 1TB",5800],["Ryzen 9 7940HS / RX 7700S / 32GB / 2TB",8500]],"A modular 16-inch laptop with swappable ports and an optional graphics module."],
["Framework","Laptop 12",8800,[["Core i3-1315U / 8GB / 256GB",0],["Core i5-1334U / 16GB / 512GB",1700],["Core i5-1334U / 32GB / 1TB",3300]],"A compact, rugged and repairable convertible laptop."],
["TMET","Office PC Basic",3200,[["Core i3-12100 / 8GB / 256GB SSD",0],["Core i3-12100 / 16GB / 512GB SSD",700],["Ryzen 3 4300G / 8GB / 256GB SSD",-100],["Core i5-12400 / 16GB / 512GB SSD",1200]],"A custom-built desktop for reliable office, school and cyber cafe use, with parts tailored to your needs."],
["TMET","Office PC Pro",4800,[["Core i5-12400 / 16GB / 512GB SSD",0],["Core i5-13400 / 16GB / 1TB SSD",1000],["Ryzen 5 5600G / 16GB / 512GB SSD",100],["Core i7-13700 / 32GB / 1TB SSD",3000]],"A faster desktop for accounting, design basics and multi-tasking, built and tested by TMET."],
["TMET","Gaming PC Starter",6800,[["Ryzen 5 5500 / RTX 3050 / 16GB / 512GB",0],["Core i5-12400F / RTX 3060 / 16GB / 512GB",1500],["Ryzen 5 5600 / RTX 3060 / 16GB / 1TB",1800],["Ryzen 5 5600 / RTX 4060 / 16GB / 1TB",3300]],"A custom entry gaming PC that plays popular esports titles smoothly at 1080p."],
["TMET","Gaming PC Performance",11500,[["Ryzen 5 7600 / RTX 4060 / 16GB / 1TB",0],["Core i5-14400F / RTX 4060 Ti / 32GB / 1TB",2800],["Ryzen 7 7700 / RTX 4070 / 32GB / 1TB",5200],["Core i5-14600K / RTX 5060 Ti / 32GB / 1TB",4300]],"A custom gaming PC for high-frame-rate 1080p and smooth 1440p gaming."],
["TMET","Gaming PC Ultra",21500,[["Ryzen 7 7800X3D / RTX 4070 Super / 32GB / 2TB",0],["Core i7-14700K / RTX 4070 Ti Super / 32GB / 2TB",3800],["Ryzen 7 9800X3D / RTX 5080 / 32GB / 2TB",10500],["Core i9-14900K / RTX 4080 Super / 64GB / 2TB",9000]],"A custom high-end gaming and streaming PC with liquid cooling."],
["TMET","Creator Workstation",18500,[["Ryzen 9 7900X / RTX 4070 / 64GB / 2TB",0],["Core i9-14900K / RTX 4070 Ti Super / 64GB / 2TB",5200],["Ryzen 9 7950X / RTX 4080 Super / 128GB / 4TB",12500]],"A custom desktop for video editing, 3D rendering and design, with lots of memory and storage."],
["TMET","Mini PC",2800,[["Intel N100 / 8GB / 256GB SSD",0],["Core i5-1235U / 16GB / 512GB SSD",2000],["Ryzen 5 5560U / 16GB / 512GB SSD",1800],["Core i7-1255U / 32GB / 1TB SSD",3600]],"A tiny desktop that saves space and power, ideal for offices, shops and home use."],
["Alienware","Aurora R16",24500,[["Core i7-14700F / RTX 4070 / 32GB / 1TB",0],["Core i7-14700F / RTX 4070 Ti Super / 32GB / 2TB",5200],["Core i9-14900KF / RTX 4080 Super / 64GB / 2TB",13500]],"Premium prebuilt gaming desktop with a striking case and effective cooling."],
["Alienware","Aurora R15",21500,[["Core i7-13700KF / RTX 4070 / 32GB / 1TB",0],["Core i9-13900KF / RTX 4080 / 32GB / 2TB",9500]],"Alienware's earlier-generation gaming desktop with a distinctive design."],
["Alienware","Aurora R16 Entry",15500,[["Core i5-14400F / RTX 4060 / 16GB / 1TB",0],["Core i7-14700F / RTX 4060 Ti / 32GB / 1TB",3600]],"A more affordable Aurora gaming desktop for 1080p and 1440p gaming."],
["Asus","ROG Strix GA35",25500,[["Ryzen 9 7900X / RTX 4070 Ti / 32GB / 2TB",0],["Ryzen 9 7950X3D / RTX 4080 Super / 64GB / 2TB",9500]],"A prebuilt ROG gaming tower with a large glass panel and strong cooling."],
["Asus","ROG Strix GT15",13500,[["Core i7-13700F / RTX 4060 Ti / 16GB / 1TB",0],["Core i7-14700F / RTX 4070 / 32GB / 1TB",3800],["Core i9-14900KF / RTX 4070 Super / 32GB / 2TB",7500]],"A ROG gaming tower balancing performance and price."],
["Asus","ROG G22CH",11500,[["Core i7-13700F / RTX 4060 Ti / 16GB / 1TB",0],["Core i7-13700F / RTX 4070 / 32GB / 1TB",3300]],"A compact gaming desktop that fits easily on a desk."],
["Asus","ExpertCenter D5",4900,[["Core i5-13400 / 8GB / 512GB",0],["Core i5-13400 / 16GB / 1TB",1000],["Core i7-13700 / 16GB / 1TB",2500]],"A business tower PC suited to offices with solid reliability."],
["Acer","Predator Orion 3000",9800,[["Core i5-12400F / RTX 3060 / 16GB / 1TB",0],["Core i7-12700F / RTX 3060 Ti / 16GB / 1TB",2400],["Core i7-13700F / RTX 4060 Ti / 32GB / 1TB",4300]],"A mid-range gaming desktop with RGB lighting and good airflow."],
["Acer","Predator Orion 5000",14500,[["Core i7-13700F / RTX 4060 Ti / 16GB / 1TB",0],["Core i7-13700F / RTX 4070 / 32GB / 2TB",4600],["Core i9-13900F / RTX 4070 Ti / 32GB / 2TB",8300]],"A powerful gaming desktop with a see-through side panel."],
["Acer","Nitro 50",8200,[["Core i5-13400F / RTX 4060 / 16GB / 512GB",0],["Core i7-13700F / RTX 4060 / 16GB / 1TB",2200],["Ryzen 5 5600G / RTX 3050 / 16GB / 512GB",-800]],"An accessible gaming desktop for those starting with PC gaming."],
["Acer","Veriton X",4600,[["Core i3-12100 / 8GB / 256GB",0],["Core i5-12400 / 8GB / 512GB",1000],["Core i5-12400 / 16GB / 1TB",1700]],"Business desktop PC built for reliable daily office use."],
["MSI","MAG Infinite S3",9200,[["Core i5-13400F / RTX 4060 / 16GB / 1TB",0],["Core i7-13700F / RTX 4060 Ti / 16GB / 1TB",2800],["Core i7-14700F / RTX 4070 / 32GB / 1TB",5000]],"A compact gaming desktop with solid performance and a neat design."],
["MSI","MPG Trident AS",15500,[["Core i7-13700F / RTX 4070 / 32GB / 1TB",0],["Core i7-14700F / RTX 4070 Ti Super / 32GB / 2TB",4500],["Core i9-14900KF / RTX 4080 Super / 64GB / 2TB",11500]],"A compact but powerful gaming desktop with an eye-catching design."],
["MSI","Aegis RS 14",17500,[["Core i7-14700KF / RTX 4070 Super / 32GB / 1TB",0],["Core i9-14900KF / RTX 4080 Super / 32GB / 2TB",8500],["Core i9-14900KF / RTX 4090 / 64GB / 2TB",18500]],"MSI's prebuilt gaming desktop with liquid cooling options."],
["MSI","Aegis R2",9800,[["Ryzen 5 7600 / RTX 4060 / 16GB / 1TB",0],["Ryzen 7 7700 / RTX 4060 Ti / 32GB / 1TB",3200],["Ryzen 7 7800X3D / RTX 4070 / 32GB / 1TB",6500]],"An AMD-based gaming desktop with great frame rates for the price."],
["MSI","Pro DP21",3800,[["Core i3-12100 / 8GB / 256GB",0],["Core i5-12400 / 8GB / 512GB",900],["Core i5-12400 / 16GB / 512GB",1300]],"A compact business desktop for offices and schools."],
["Lenovo","IdeaCentre 3",3500,[["Core i3-12100 / 8GB / 256GB",0],["Core i5-12400 / 8GB / 512GB",900],["Ryzen 5 5600G / 16GB / 512GB",1100]],"Entry-level desktop for home and office use."],
["Lenovo","Legion Tower 5i",12500,[["Core i5-13400F / RTX 4060 / 16GB / 1TB",0],["Core i7-13700F / RTX 4060 Ti / 32GB / 1TB",3500],["Core i7-14700F / RTX 4070 / 32GB / 1TB",5300]],"Gaming desktop with an easy-to-upgrade case and efficient cooling."],
["HP","Victus 15L",8200,[["Core i5-13400F / RTX 3050 / 8GB / 512GB",0],["Core i5-13400F / RTX 4060 / 16GB / 1TB",2600],["Ryzen 5 5600G / RTX 3060 / 16GB / 512GB",1300]],"A value gaming desktop with a clean look."],
["HP","OMEN 25L",13500,[["Core i7-13700F / RTX 4060 Ti / 16GB / 1TB",0],["Core i7-13700F / RTX 4070 / 32GB / 1TB",3500],["Ryzen 7 7700 / RTX 4070 Ti / 32GB / 2TB",7200]],"A mid-size gaming desktop with performance and good cooling."]
];


/* ---- data: acc_1 ---- */
const ACC_1 = [
    // ---- Earbuds & headphones ----
    ["Apple", "Apple AirPods Pro 3", 2900, "Apple's wireless earbuds with active noise cancellation and a USB-C charging case."],
    ["Apple", "Apple AirPods Pro 2 (USB-C)", 2500, "Wireless earbuds with active noise cancellation, Adaptive Audio and a USB-C charging case."],
    ["Apple", "Apple AirPods 4", 1650, "Open-fit wireless earbuds with a USB-C charging case."],
    ["Apple", "Apple AirPods 4 with Active Noise Cancellation", 2150, "AirPods 4 with active noise cancellation added, in a USB-C charging case."],
    ["Apple", "Apple AirPods 3rd Generation", 1350, "Wireless earbuds with spatial audio and a MagSafe-compatible charging case."],
    ["Apple", "Apple AirPods Max", 4600, "Over-ear wireless headphones with active noise cancellation and an aluminium build."],
    ["Apple", "Apple EarPods with Lightning Connector", 130, "Wired earbuds with an in-line remote and microphone, for iPhones with a Lightning port."],
    ["Apple", "Apple EarPods with USB-C", 130, "Wired earbuds with an in-line remote and microphone and a USB-C plug."],
    ["Beats", "Beats Studio Pro", 3100, "Over-ear wireless headphones with active noise cancellation and USB-C audio."],
    ["Beats", "Beats Solo 4", 1750, "On-ear wireless headphones that work with both iPhone and Android."],
    ["Beats", "Beats Fit Pro", 2200, "True wireless earbuds with secure-fit wing tips and noise cancellation."],
    ["Beats", "Beats Studio Buds+", 1500, "True wireless earbuds with noise cancellation that work with iOS and Android."],
    ["Beats", "Beats Flex", 450, "Neckband-style wireless earphones with magnetic earbuds."],
    ["Samsung", "Samsung Galaxy Buds3 Pro", 1900, "Earbuds with active noise cancellation designed for Galaxy phones."],
    ["Samsung", "Samsung Galaxy Buds3", 1250, "Wireless earbuds with a blade-style design for Galaxy devices."],
    ["Samsung", "Samsung Galaxy Buds2 Pro", 1250, "True wireless earbuds with active noise cancellation."],
    ["Samsung", "Samsung Galaxy Buds FE", 650, "Affordable true wireless earbuds with active noise cancellation."],
    ["Samsung", "Samsung Galaxy Buds Core", 400, "Budget true wireless earbuds for Galaxy and other Android phones."],
    ["Sony", "Sony WH-1000XM5 Headphones", 3100, "Over-ear wireless noise-cancelling headphones."],
    ["Sony", "Sony WH-1000XM4 Headphones", 2300, "Over-ear wireless noise-cancelling headphones with touch controls."],
    ["Sony", "Sony WF-1000XM5 Earbuds", 2400, "True wireless noise-cancelling earbuds."],
    ["Sony", "Sony WF-C700N Earbuds", 1100, "Compact true wireless earbuds with noise cancellation."],
    ["Sony", "Sony WH-CH520 Wireless Headphones", 550, "Lightweight on-ear Bluetooth headphones."],
    ["Sony", "Sony WH-CH720N Headphones", 1200, "Over-ear wireless headphones with noise cancellation."],
    ["Sony", "Sony MDR-ZX110 Headphones", 180, "Lightweight wired on-ear stereo headphones."],
    ["Sony", "Sony MDR-EX15AP Earphones", 90, "Wired in-ear earphones with an in-line microphone."],
    ["Bose", "Bose QuietComfort Ultra Headphones", 4300, "Over-ear wireless headphones with noise cancelling and spatial audio."],
    ["Bose", "Bose QuietComfort Ultra Earbuds", 3300, "True wireless earbuds with noise cancelling."],
    ["Bose", "Bose QuietComfort Headphones", 3200, "Over-ear wireless noise-cancelling headphones."],
    ["Bose", "Bose QuietComfort Earbuds", 2600, "True wireless noise-cancelling earbuds."],
    ["Bose", "Bose SoundLink Flex Headphones", 1700, "Wireless over-ear headphones for everyday listening."],
    ["JBL", "JBL Tune 520BT Headphones", 320, "Lightweight on-ear Bluetooth headphones."],
    ["JBL", "JBL Tune 720BT Headphones", 480, "Over-ear Bluetooth headphones with JBL Pure Bass sound."],
    ["JBL", "JBL Tune 770NC Headphones", 750, "Over-ear Bluetooth headphones with adaptive noise cancelling."],
    ["JBL", "JBL Live 670NC Headphones", 900, "On-ear wireless headphones with noise cancelling."],
    ["JBL", "JBL Tune Buds Earbuds", 550, "True wireless earbuds with noise cancelling."],
    ["JBL", "JBL Wave Beam Earbuds", 380, "True wireless earbuds for everyday listening."],
    ["JBL", "JBL Tune 230NC TWS Earbuds", 550, "True wireless earbuds with noise cancelling."],
    ["JBL", "JBL Endurance Peak 3 Earbuds", 600, "Water-resistant true wireless earbuds for workouts."],
    ["JBL", "JBL C100SI In-Ear Headphones", 70, "Wired in-ear headphones with a microphone."],
    ["Anker Soundcore", "Soundcore Liberty 4 NC Earbuds", 850, "True wireless earbuds with adaptive noise cancelling."],
    ["Anker Soundcore", "Soundcore Space One Headphones", 900, "Over-ear wireless headphones with noise cancelling."],
    ["Anker Soundcore", "Soundcore P40i Earbuds", 380, "True wireless earbuds with noise cancelling."],
    ["Anker Soundcore", "Soundcore R50i Earbuds", 220, "Affordable true wireless earbuds."],
    ["Anker Soundcore", "Soundcore Life Q30 Headphones", 650, "Over-ear Bluetooth headphones with active noise cancelling."],
    ["Anker Soundcore", "Soundcore Life P3 Earbuds", 500, "True wireless earbuds with noise cancelling."],
    ["Oraimo", "Oraimo FreePods 4 Earbuds", 300, "True wireless earbuds with a charging case."],
    ["Oraimo", "Oraimo FreePods 3 Earbuds", 250, "True wireless earbuds with a charging case."],
    ["Oraimo", "Oraimo SpaceBuds Earbuds", 330, "True wireless earbuds with noise cancelling."],
    ["Oraimo", "Oraimo Riff Earbuds", 200, "Compact true wireless earbuds."],
    ["Oraimo", "Oraimo Necklace Neckband Earphones", 150, "Wireless neckband-style earphones."],
    ["Oraimo", "Oraimo BoomPop 2 Headphones", 300, "Over-ear Bluetooth headphones."],
    ["Oraimo", "Oraimo OEB-E54D Wired Earphones", 40, "Wired in-ear earphones with a microphone."],
    ["Tecno", "Tecno Buds 3 Earbuds", 180, "True wireless earbuds from Tecno."],
    ["Tecno", "Tecno Hipods H2 Earbuds", 150, "Affordable true wireless earbuds."],
    ["Tecno", "Tecno Hipods Pro Earbuds", 220, "True wireless earbuds with a charging case."],
    ["Realme", "Realme Buds Air 6 Pro Earbuds", 600, "True wireless earbuds with active noise cancellation."],
    ["Realme", "Realme Buds T300 Earbuds", 380, "True wireless earbuds with noise cancellation."],
    ["Realme", "Realme Buds Wireless 3 Neckband", 250, "Wireless neckband earphones."],
    ["Xiaomi", "Xiaomi Redmi Buds 6 Pro", 400, "True wireless earbuds with noise cancellation."],
    ["Xiaomi", "Xiaomi Redmi Buds 5", 250, "True wireless earbuds with a charging case."],
    ["Xiaomi", "Xiaomi Buds 5 Earbuds", 550, "True wireless earbuds from Xiaomi."],
    ["Xiaomi", "Xiaomi Mi In-Ear Headphones Basic", 60, "Wired in-ear headphones with a microphone."],
    ["Huawei", "Huawei FreeBuds 6i", 650, "True wireless earbuds with noise cancellation."],
    ["Huawei", "Huawei FreeBuds SE 2", 280, "Affordable true wireless earbuds."],
    ["Huawei", "Huawei FreeClip Earbuds", 1250, "Open-ear clip-style wireless earbuds."],
    ["Huawei", "Huawei FreeBuds Pro 3", 1500, "True wireless earbuds with noise cancellation."],
    ["Jabra", "Jabra Elite 4 Earbuds", 700, "True wireless earbuds with active noise cancellation."],
    ["Jabra", "Jabra Elite 8 Active Earbuds", 1800, "Rugged true wireless earbuds with noise cancellation."],
    ["Jabra", "Jabra Evolve2 65 Headset", 1900, "Wireless on-ear headset for calls and meetings."],
    ["Sennheiser", "Sennheiser Momentum 4 Wireless", 3000, "Over-ear wireless headphones with adaptive noise cancellation."],
    ["Sennheiser", "Sennheiser Momentum True Wireless 4", 2700, "True wireless earbuds with noise cancellation."],
    ["Sennheiser", "Sennheiser Accentum Wireless", 1400, "Over-ear wireless headphones with hybrid noise cancelling."],
    ["Sennheiser", "Sennheiser CX 80S In-Ear Headphones", 250, "Wired in-ear headphones with an in-line microphone."],
    ["QCY", "QCY T13 Earbuds", 140, "True wireless earbuds with a charging case."],
    ["QCY", "QCY HT05 Melobuds ANC Earbuds", 230, "True wireless earbuds with active noise cancellation."],
    ["QCY", "QCY T20 AilyBuds Pro Earbuds", 260, "True wireless earbuds with a charging case."],
    ["boAt", "boAt Airdopes 141 Earbuds", 140, "True wireless earbuds with a charging case."],
    ["boAt", "boAt Rockerz 450 Headphones", 220, "On-ear Bluetooth headphones."],
    ["boAt", "boAt Rockerz 255 Neckband", 130, "Wireless neckband earphones."],
    ["Skullcandy", "Skullcandy Hesh ANC Headphones", 1100, "Over-ear wireless headphones with active noise cancelling."],
    ["Skullcandy", "Skullcandy Dime 3 Earbuds", 250, "Compact true wireless earbuds."],
    ["Nothing", "Nothing Ear (3) Earbuds", 1500, "True wireless earbuds with active noise cancellation."],
    ["Nothing", "Nothing Ear (a) Earbuds", 850, "True wireless earbuds with noise cancellation."],
    ["Nothing", "CMF Buds Pro 2 Earbuds", 450, "True wireless earbuds from Nothing's CMF line."],
    ["Google", "Google Pixel Buds Pro 2", 2000, "True wireless earbuds with active noise cancellation."],
    ["Google", "Google Pixel Buds A-Series", 700, "True wireless earbuds designed for Pixel phones."],
    ["Philips", "Philips TAH1108 In-Ear Headphones", 150, "Wired in-ear headphones with a microphone."],
    ["Philips", "Philips TAT2206 True Wireless Earbuds", 300, "True wireless earbuds with a charging case."],
    ["Infinix", "Infinix XE23 Earbuds", 140, "True wireless earbuds."],
    ["Soundpeats", "Soundpeats Air4 Earbuds", 400, "True wireless earbuds with noise cancelling."],
    ["Edifier", "Edifier W820NB Plus Headphones", 650, "Over-ear Bluetooth headphones with noise cancelling."],
    ["Edifier", "Edifier TWS1 Pro 2 Earbuds", 350, "True wireless earbuds with noise cancelling."],
    ["Hoco", "Hoco EW14 Earbuds", 120, "True wireless earbuds with a charging case."],

    // ---- Bluetooth speakers ----
    ["JBL", "JBL Flip 6 Bluetooth Speaker", 900, "Portable waterproof Bluetooth speaker."],
    ["JBL", "JBL Flip 7 Bluetooth Speaker", 1150, "Portable waterproof Bluetooth speaker."],
    ["JBL", "JBL Charge 5 Bluetooth Speaker", 1300, "Portable waterproof speaker that can also charge a phone."],
    ["JBL", "JBL Charge 6 Bluetooth Speaker", 1500, "Portable waterproof Bluetooth speaker with a built-in power bank."],
    ["JBL", "JBL Go 4 Bluetooth Speaker", 330, "Compact portable Bluetooth speaker."],
    ["JBL", "JBL Clip 5 Bluetooth Speaker", 480, "Small portable speaker with an integrated carabiner."],
    ["JBL", "JBL Xtreme 4 Bluetooth Speaker", 2900, "Large portable Bluetooth speaker with a carrying strap."],
    ["JBL", "JBL PartyBox Club 120", 4500, "Party speaker with built-in lights."],
    ["JBL", "JBL Boombox 3 Bluetooth Speaker", 4400, "Large portable Bluetooth speaker with a handle."],
    ["JBL", "JBL Partybox Stage 320", 7500, "Large party speaker with lights and a built-in handle."],
    ["Sony", "Sony SRS-XB100 Bluetooth Speaker", 450, "Compact portable speaker with a built-in strap."],
    ["Sony", "Sony SRS-XE200 Bluetooth Speaker", 1200, "Portable Bluetooth speaker."],
    ["Sony", "Sony ULT Field 1 Speaker", 1250, "Portable Bluetooth speaker from Sony's ULT line."],
    ["Sony", "Sony SRS-XG300 Speaker", 2800, "Large portable Bluetooth speaker with a carry handle."],
    ["Anker Soundcore", "Soundcore Boom 2 Speaker", 1800, "Large portable waterproof Bluetooth speaker."],
    ["Anker Soundcore", "Soundcore Motion 300 Speaker", 800, "Portable Bluetooth speaker."],
    ["Anker Soundcore", "Soundcore 3 Speaker", 550, "Portable Bluetooth speaker."],
    ["Anker Soundcore", "Soundcore Select 4 Go Speaker", 400, "Compact portable Bluetooth speaker."],
    ["Marshall", "Marshall Emberton III Speaker", 2000, "Compact portable Bluetooth speaker with a classic Marshall design."],
    ["Marshall", "Marshall Stanmore III Speaker", 4300, "Home Bluetooth speaker with a classic Marshall design."],
    ["Marshall", "Marshall Kilburn III Speaker", 3300, "Portable Bluetooth speaker with a classic Marshall design."],
    ["Marshall", "Marshall Willen II Speaker", 1250, "Small portable Bluetooth speaker."],
    ["Oraimo", "Oraimo Boom 2 Speaker", 350, "Portable Bluetooth speaker."],
    ["Oraimo", "Oraimo SoundGo Speaker", 280, "Compact portable Bluetooth speaker."],
    ["Oraimo", "Oraimo Tempo 30 Speaker", 450, "Portable Bluetooth speaker."],
    ["Bose", "Bose SoundLink Flex Speaker", 1900, "Portable waterproof Bluetooth speaker."],
    ["Bose", "Bose SoundLink Max Speaker", 4200, "Large portable Bluetooth speaker."],
    ["Bose", "Bose SoundLink Micro Speaker", 1050, "Small portable Bluetooth speaker with a strap."],
    ["Ultimate Ears", "UE Boom 4 Speaker", 1700, "Portable waterproof Bluetooth speaker."],
    ["Ultimate Ears", "UE Wonderboom 4 Speaker", 900, "Compact portable waterproof Bluetooth speaker."],
    ["Xiaomi", "Xiaomi Portable Bluetooth Speaker 30W", 600, "Portable Bluetooth speaker."],
    ["Tribit", "Tribit StormBox Micro 2 Speaker", 350, "Compact portable Bluetooth speaker."],
    ["Harman Kardon", "Harman Kardon Onyx Studio 9", 4200, "Home Bluetooth speaker with a round design."],
    ["Harman Kardon", "Harman Kardon Aura Studio 4", 3800, "Home Bluetooth speaker with ambient lighting."],
    ["Samsung", "Samsung Q-Series Soundbar HW-Q600C", 3500, "Soundbar for TV audio."],
    ["Samsung", "Samsung Sound Tower MX-T50", 4500, "Large party speaker."],
    ["LG", "LG XBOOM Go XG5 Speaker", 1300, "Portable Bluetooth speaker."],
    ["LG", "LG XBOOM XL5S Speaker", 3600, "Large Bluetooth party speaker."],
    ["Amazon", "Amazon Echo Dot 5th Gen", 700, "Compact smart speaker with Alexa."],
    ["Google", "Google Nest Mini", 450, "Small smart speaker with Google Assistant."],

    // ---- Smartwatches & bands ----
    ["Apple", "Apple Watch Series 11", 5200, "Apple's latest Apple Watch with a sapphire-free aluminium case."],
    ["Apple", "Apple Watch Series 10", 4300, "Smartwatch with a large always-on display and health tracking."],
    ["Apple", "Apple Watch SE 3", 2400, "More affordable Apple Watch with essential health features."],
    ["Apple", "Apple Watch SE 2nd Generation", 2200, "Apple Watch with core fitness and safety features."],
    ["Apple", "Apple Watch Ultra 3", 9000, "Rugged Apple Watch with a titanium case."],
    ["Apple", "Apple Watch Ultra 2", 7500, "Rugged Apple Watch with a titanium case and bright display."],
    ["Samsung", "Samsung Galaxy Watch8", 3400, "Smartwatch running Wear OS with health tracking."],
    ["Samsung", "Samsung Galaxy Watch8 Classic", 4500, "Smartwatch with a rotating bezel and Wear OS."],
    ["Samsung", "Samsung Galaxy Watch7", 2600, "Smartwatch running Wear OS with health tracking."],
    ["Samsung", "Samsung Galaxy Watch Ultra", 5200, "Rugged Galaxy smartwatch with a titanium case."],
    ["Samsung", "Samsung Galaxy Watch FE", 1450, "Affordable Galaxy smartwatch."],
    ["Samsung", "Samsung Galaxy Fit3", 600, "Slim fitness band for Galaxy and Android phones."],
    ["Samsung", "Samsung Galaxy Ring", 3600, "Smart ring with health and sleep tracking."],
    ["Huawei", "Huawei Watch GT 5", 1500, "Smartwatch with health and fitness tracking."],
    ["Huawei", "Huawei Watch GT 5 Pro", 2700, "Premium smartwatch with a titanium option."],
    ["Huawei", "Huawei Watch Fit 4", 1250, "Slim rectangular smartwatch for fitness."],
    ["Huawei", "Huawei Watch D2", 4200, "Smartwatch focused on health monitoring."],
    ["Huawei", "Huawei Band 10", 350, "Slim fitness band."],
    ["Huawei", "Huawei Band 9", 300, "Fitness band with a bright AMOLED screen."],
    ["Xiaomi", "Xiaomi Smart Band 10", 330, "Fitness band with an AMOLED display."],
    ["Xiaomi", "Xiaomi Smart Band 9", 300, "Fitness band with an AMOLED display."],
    ["Xiaomi", "Xiaomi Redmi Watch 5", 650, "Smartwatch with a large display."],
    ["Xiaomi", "Xiaomi Watch S4", 1450, "Premium round smartwatch."],
    ["Xiaomi", "Redmi Watch 5 Active", 400, "Affordable smartwatch with Bluetooth calling."],
    ["Amazfit", "Amazfit Active 2", 750, "Smartwatch with a bright display."],
    ["Amazfit", "Amazfit Bip 6", 600, "Lightweight smartwatch with built-in GPS."],
    ["Amazfit", "Amazfit Balance 2", 1550, "Smartwatch with a round AMOLED display."],
    ["Amazfit", "Amazfit T-Rex 3", 2500, "Rugged outdoor smartwatch."],
    ["Amazfit", "Amazfit Cheetah Pro", 2600, "Running-focused sports watch."],
    ["Amazfit", "Amazfit Band 7", 330, "Slim fitness band."],
    ["Garmin", "Garmin Forerunner 165", 2700, "GPS running smartwatch."],
    ["Garmin", "Garmin Forerunner 265", 4200, "GPS running smartwatch with an AMOLED display."],
    ["Garmin", "Garmin Venu 3", 5000, "GPS smartwatch with health features."],
    ["Garmin", "Garmin Fenix 8", 11500, "Premium multisport GPS smartwatch."],
    ["Garmin", "Garmin Instinct 3", 3600, "Rugged GPS smartwatch."],
    ["Garmin", "Garmin Vivosmart 5", 1350, "Slim fitness tracker."],
    ["Oraimo", "Oraimo Watch 5 Lite", 350, "Affordable smartwatch with a large display."],
    ["Oraimo", "Oraimo Watch 4 Plus", 450, "Smartwatch with Bluetooth calling."],
    ["Oraimo", "Oraimo Watch ES", 300, "Entry-level smartwatch."],
    ["Oraimo", "Oraimo OSW-801 Smartwatch", 500, "Smartwatch from Oraimo's range."],
    ["Fitbit", "Fitbit Charge 6", 1850, "Fitness tracker with built-in GPS."],
    ["Fitbit", "Fitbit Inspire 3", 950, "Slim fitness tracker."],
    ["Google", "Google Pixel Watch 3", 3800, "Smartwatch running Wear OS."],
    ["Google", "Google Pixel Watch 4", 4400, "Latest Pixel smartwatch running Wear OS."],
    ["Honor", "Honor Band 9", 250, "Slim fitness band."],
    ["Honor", "Honor Watch 5 Pro", 1900, "Smartwatch with a premium build."],
    ["Realme", "Realme Watch S2", 550, "Round smartwatch with Bluetooth calling."],
    ["Realme", "Realme Band 2", 220, "Basic fitness band."],
    ["Tecno", "Tecno Watch GT 1", 350, "Smartwatch from Tecno."],
    ["Tecno", "Tecno Watch Pro 2", 450, "Smartwatch from Tecno with a large screen."],
    ["Infinix", "Infinix XWatch 3", 400, "Smartwatch from Infinix."],
    ["Infinix", "Infinix XBand 3", 220, "Fitness band from Infinix."],
    ["Mi", "Mi Band 8", 280, "Fitness band with a large display."],
    ["Casio", "Casio G-Shock GA-2100", 1400, "Shock-resistant digital-analog watch."],
    ["Casio", "Casio G-Shock DW-5600E", 1300, "Classic digital shock-resistant watch."],

    // ---- Power banks ----
    ["Anker", "Anker PowerCore 10000 Power Bank", 280, "Compact portable power bank."],
    ["Anker", "Anker PowerCore 20000 Power Bank", 420, "High-capacity portable power bank."],
    ["Anker", "Anker 737 Power Bank 24000mAh", 1100, "140W portable power bank that can charge laptops."],
    ["Anker", "Anker 523 Power Bank PowerCore Slim 10000", 310, "Slim portable power bank."],
    ["Anker", "Anker Nano Power Bank 22.5W", 400, "Compact power bank with a built-in USB-C cable."],
    ["Anker", "Anker MagGo Power Bank 10000mAh", 850, "Magnetic wireless power bank for iPhone."],
    ["Anker", "Anker Prime Power Bank 26250mAh", 1500, "High-capacity power bank with fast charging."],
    ["Anker", "Anker 535 Power Bank 20000mAh", 620, "Portable power bank with fast charging."],
    ["Oraimo", "Oraimo Traveler 3 Power Bank 20000mAh", 260, "High-capacity portable power bank."],
    ["Oraimo", "Oraimo Ultra Slim 10000mAh Power Bank", 190, "Slim portable power bank."],
    ["Oraimo", "Oraimo Traveler 2 Power Bank 10000mAh", 170, "Portable power bank."],
    ["Oraimo", "Oraimo Power Station 30000mAh", 380, "Large-capacity power bank."],
    ["Oraimo", "Oraimo Ostand Power Bank 10000mAh", 250, "Power bank with a built-in stand."],
    ["Baseus", "Baseus Adaman 20000mAh Power Bank", 380, "High-capacity fast-charging power bank."],
    ["Baseus", "Baseus Blade Power Bank 20000mAh", 650, "Ultra-thin high-capacity power bank."],
    ["Baseus", "Baseus Airpow 10000mAh Power Bank", 330, "Compact portable power bank."],
    ["Baseus", "Baseus Magnetic Wireless Power Bank 10000mAh", 520, "Magnetic wireless power bank for iPhone."],
    ["Baseus", "Baseus Star-Lord 30000mAh Power Bank", 550, "Large-capacity power bank."],
    ["Xiaomi", "Xiaomi Power Bank 20000mAh 50W", 520, "High-capacity fast-charging power bank."],
    ["Xiaomi", "Xiaomi Power Bank 10000mAh 22.5W", 260, "Compact portable power bank."],
    ["Xiaomi", "Xiaomi Mi Power Bank 3 20000mAh", 400, "High-capacity power bank."],
    ["Ugreen", "Ugreen Nexode Power Bank 20000mAh 100W", 750, "High-capacity 100W power bank."],
    ["Ugreen", "Ugreen 10000mAh Power Bank 20W", 300, "Compact portable power bank."],
    ["Ugreen", "Ugreen Magnetic Wireless Power Bank 10000mAh", 480, "Magnetic wireless power bank."],
    ["Romoss", "Romoss Sense 8 30000mAh Power Bank", 380, "Large-capacity portable power bank."],
    ["Romoss", "Romoss PEA40 40000mAh Power Bank", 520, "Very large capacity power bank."],
    ["Romoss", "Romoss Ares 10 10000mAh Power Bank", 220, "Portable power bank."],
    ["Samsung", "Samsung 10000mAh Battery Pack 25W", 450, "Samsung's portable power bank with fast charging."],
    ["Samsung", "Samsung 20000mAh Battery Pack 45W", 700, "High-capacity Samsung power bank."],
    ["Apple", "Apple MagSafe Battery Pack", 850, "Wireless magnetic battery pack for iPhone."],
    ["Belkin", "Belkin BoostCharge 10000mAh Power Bank", 400, "Portable power bank."],
    ["Belkin", "Belkin BoostCharge Pro 20000mAh Power Bank", 850, "High-capacity power bank."],
    ["EcoFlow", "EcoFlow River 3 Portable Power Station", 5500, "Portable power station for devices and small appliances."],
    ["EcoFlow", "EcoFlow Trail 300 DC Power Station", 6500, "Portable power station."],
    ["Anker", "Anker Solix C300 DC Power Station", 5200, "Portable power station with USB and DC outputs."],
    ["Jackery", "Jackery Explorer 300 Plus", 6200, "Portable power station for camping and outages."],
    ["Powerology", "Powerology 20000mAh Power Bank 65W", 650, "Power bank with fast charging."],
    ["Tecno", "Tecno Power Bank 10000mAh", 200, "Portable power bank."],
    ["Infinix", "Infinix Power Bank 10000mAh", 190, "Portable power bank."],

    // ---- Chargers ----
    ["Apple", "Apple 20W USB-C Power Adapter", 220, "Compact fast charger for iPhone and iPad."],
    ["Apple", "Apple 30W USB-C Power Adapter", 340, "30W USB-C charger for iPad and MacBook Air."],
    ["Apple", "Apple 35W Dual USB-C Port Compact Adapter", 450, "Two-port compact adapter."],
    ["Apple", "Apple 70W USB-C Power Adapter", 600, "70W charger for MacBook Air and Pro."],
    ["Apple", "Apple 140W USB-C Power Adapter", 900, "High-power charger for MacBook Pro."],
    ["Apple", "Apple MagSafe Charger", 450, "Magnetic wireless charger for iPhone."],
    ["Apple", "Apple MagSafe Charger 2m", 550, "2-metre MagSafe wireless charger."],
    ["Apple", "Apple MagSafe Duo Charger", 1300, "Foldable charger for iPhone and Apple Watch."],
    ["Apple", "Apple Watch Magnetic Fast Charger to USB-C Cable", 350, "Charging cable for Apple Watch."],
    ["Samsung", "Samsung 25W Super Fast Charger", 180, "Official fast charger for Galaxy phones."],
    ["Samsung", "Samsung 45W Super Fast Charger 2.0", 280, "Fast charger for Galaxy phones and tablets."],
    ["Samsung", "Samsung 15W Wireless Charger Pad", 250, "Wireless charging pad for Galaxy phones."],
    ["Samsung", "Samsung 65W Trio Adapter", 450, "Three-port charger."],
    ["Anker", "Anker Nano 30W USB-C Charger", 160, "Tiny GaN charger."],
    ["Anker", "Anker 313 Charger 30W", 180, "Compact fast charger."],
    ["Anker", "Anker 735 Charger GaNPrime 65W", 380, "Three-port GaN charger."],
    ["Anker", "Anker 521 Charger Nano Pro 40W", 220, "Compact fast charger."],
    ["Anker", "Anker PowerPort III 65W Charger", 350, "Fast charger for laptops and phones."],
    ["Anker", "Anker 747 Charger GaNPrime 150W", 800, "High-power multi-port charger."],
    ["Anker", "Anker MagGo Wireless Charger Pad", 450, "Magnetic wireless charger."],
    ["Anker", "Anker 3-in-1 Wireless Charging Station", 1100, "Charges phone, earbuds and watch."],
    ["Baseus", "Baseus 65W GaN Fast Charger", 250, "Multi-port charger for laptops and phones."],
    ["Baseus", "Baseus GaN5 Pro 100W Charger", 480, "100W multi-port GaN charger."],
    ["Baseus", "Baseus 20W Mini Fast Charger", 90, "Compact 20W charger."],
    ["Baseus", "Baseus 3-in-1 Wireless Charging Station", 620, "Charges phone, earbuds and watch."],
    ["Baseus", "Baseus Car Charger 65W Dual USB-C", 220, "Dual-port car charger."],
    ["Ugreen", "Ugreen Nexode 65W GaN Charger", 330, "Multi-port GaN charger."],
    ["Ugreen", "Ugreen Nexode 100W GaN Charger", 520, "100W multi-port charger."],
    ["Ugreen", "Ugreen 30W Fast Charger", 140, "Compact fast charger."],
    ["Ugreen", "Ugreen Car Charger 36W Dual Port", 130, "Dual-port car charger."],
    ["Oraimo", "Oraimo FireDragon 20W Charger", 95, "Fast charger with USB-C."],
    ["Oraimo", "Oraimo FireDragon 33W Charger", 130, "Fast charger."],
    ["Oraimo", "Oraimo 65W GaN Charger", 280, "Multi-port charger."],
    ["Oraimo", "Oraimo Wireless Charger 15W", 150, "Wireless charging pad."],
    ["Oraimo", "Oraimo Car Charger 36W", 90, "Dual-port car charger."],
    ["Xiaomi", "Xiaomi 67W Charger", 220, "Fast charger for Xiaomi phones."],
    ["Xiaomi", "Xiaomi 120W HyperCharge Charger", 330, "High-power charger for compatible Xiaomi phones."],
    ["Xiaomi", "Xiaomi 33W Charger", 130, "Fast charger."],
    ["Huawei", "Huawei SuperCharge 66W Charger", 250, "Fast charger for Huawei phones."],
    ["Huawei", "Huawei 40W SuperCharge Charger", 180, "Fast charger for compatible Huawei phones."],
    ["Tecno", "Tecno 33W Fast Charger", 110, "Charger for Tecno phones."],
    ["Infinix", "Infinix 45W Charger", 140, "Fast charger for compatible Infinix phones."],
    ["Itel", "Itel 18W Fast Charger", 65, "Charger for Itel phones."],
    ["Oppo", "Oppo 80W SUPERVOOC Charger", 250, "Fast charger for compatible Oppo phones."],
    ["OnePlus", "OnePlus 80W SUPERVOOC Charger", 260, "Fast charger for compatible OnePlus phones."],
    ["Belkin", "Belkin BoostCharge 3-in-1 Wireless Charger", 1300, "Charges phone, earbuds and watch."],
    ["Belkin", "Belkin 65W Dual USB-C GaN Charger", 480, "Two-port GaN charger."],
    ["Belkin", "Belkin Car Charger 36W", 200, "Dual-port car charger."],
    ["Spigen", "Spigen ArcStation 45W Charger", 250, "Compact fast charger."],
    ["Spigen", "Spigen PowerArc 20W Charger", 130, "Compact USB-C charger."],
    ["Mophie", "Mophie 3-in-1 Travel Charger", 850, "Foldable charger for several devices."],
    ["Generic", "Dual USB Wall Charger 2.4A", 55, "Two-port USB wall charger."],
    ["Generic", "Universal Laptop Charger 90W", 250, "Replacement laptop charger with multiple tips."],
    ["Generic", "Car Charger Dual USB 12V", 45, "Basic car charger."],
    ["Generic", "Wireless Charging Stand 15W", 120, "Stand-style wireless charger."],

    // ---- Cables ----
    ["Apple", "Apple USB-C to Lightning Cable 1m", 130, "Official Apple cable for iPhone."],
    ["Apple", "Apple USB-C to Lightning Cable 2m", 180, "2-metre Apple cable for iPhone."],
    ["Apple", "Apple USB-C Charge Cable 1m", 130, "USB-C to USB-C cable for iPhone 15 and newer."],
    ["Apple", "Apple USB-C Charge Cable 2m", 190, "2-metre USB-C cable."],
    ["Apple", "Apple Thunderbolt 4 Pro Cable", 700, "High-speed Thunderbolt cable."],
    ["Anker", "Anker PowerLine III USB-C to Lightning 1.8m", 160, "Durable USB-C to Lightning cable."],
    ["Anker", "Anker 322 USB-C to USB-C Cable 1.8m", 110, "Durable USB-C cable."],
    ["Anker", "Anker 765 USB-C to USB-C Cable 140W", 220, "High-power USB-C cable."],
    ["Anker", "Anker PowerLine+ III Micro-USB Cable", 70, "Durable micro-USB cable."],
    ["Anker", "Anker 3-in-1 Charging Cable", 150, "Cable with Lightning, USB-C and micro-USB tips."],
    ["Baseus", "Baseus USB-C to Lightning Cable 2m", 80, "Braided fast-charging cable."],
    ["Baseus", "Baseus Cafule USB-C Cable 100W", 90, "100W USB-C charging cable."],
    ["Baseus", "Baseus Dynamic Series Micro-USB Cable", 50, "Micro-USB charging cable."],
    ["Baseus", "Baseus 3-in-1 Retractable Charging Cable", 140, "Multi-tip retractable cable."],
    ["Ugreen", "Ugreen USB-C to USB-C Cable 100W 1m", 70, "100W charging cable."],
    ["Ugreen", "Ugreen USB-A to Micro-USB Cable 2m", 40, "Micro-USB cable."],
    ["Ugreen", "Ugreen USB-C to Lightning MFi Cable 1m", 120, "MFi-certified cable for iPhone."],
    ["Ugreen", "Ugreen USB 3.0 Extension Cable 1m", 55, "USB extension cable."],
    ["Oraimo", "Oraimo USB-C Fast Charging Cable 1m", 35, "Durable USB-C cable."],
    ["Oraimo", "Oraimo Lightning Cable 1m", 45, "Charging cable for iPhone."],
    ["Oraimo", "Oraimo Micro-USB Cable 1m", 30, "Basic micro-USB cable."],
    ["Oraimo", "Oraimo Type-C to Type-C Cable 65W", 60, "USB-C to USB-C cable."],
    ["Samsung", "Samsung USB-C to USB-C Cable 1.8m", 90, "Official Samsung cable."],
    ["Samsung", "Samsung 5A USB-C Cable 1m", 100, "Cable supporting fast charging."],
    ["Xiaomi", "Xiaomi USB-C Cable 1m", 45, "Xiaomi USB-C charging cable."],
    ["Belkin", "Belkin BoostCharge USB-C to Lightning Braided Cable", 220, "Braided MFi cable."],
    ["Belkin", "Belkin USB-C to USB-C Cable 2m", 140, "USB-C cable."],
    ["Generic", "Micro-USB Charging Cable 3m", 25, "Long micro-USB cable."],
    ["Generic", "USB-C Cable 3m Braided", 55, "Long braided USB-C cable."],
    ["Generic", "USB-A to Lightning Cable 1m", 40, "Basic Lightning cable."],
    ["Generic", "USB-A to USB-C Cable 1m", 30, "Basic USB-C cable."],
    ["Generic", "HDMI Cable 2m", 55, "Standard HDMI cable."],
    ["Generic", "HDMI Cable 5m", 110, "Long HDMI cable."],
    ["Generic", "DisplayPort Cable 1.8m", 90, "DisplayPort cable for monitors."],
    ["Generic", "AUX 3.5mm Audio Cable 1m", 25, "3.5mm stereo audio cable."],
    ["Generic", "VGA Cable 1.5m", 35, "VGA cable for monitors and projectors."],
    ["Generic", "USB Printer Cable 1.5m", 35, "USB A-to-B printer cable."],

    // ---- Hubs, adapters & dongles ----
    ["Ugreen", "Ugreen 7-in-1 USB-C Hub", 320, "Adds HDMI, USB and card readers to a laptop."],
    ["Ugreen", "Ugreen 5-in-1 USB-C Hub", 220, "Compact hub for laptops."],
    ["Ugreen", "Ugreen USB-C to HDMI Adapter", 120, "Connect a laptop or phone to an HDMI display."],
    ["Ugreen", "Ugreen USB-C to Ethernet Adapter", 140, "Adds a wired network port."],
    ["Ugreen", "Ugreen USB-A to Ethernet Adapter", 90, "Adds a wired network port to a laptop."],
    ["Ugreen", "Ugreen USB-C to 3.5mm Audio Adapter", 55, "Headphone adapter for USB-C phones."],
    ["Anker", "Anker 341 USB-C Hub 7-in-1", 480, "Hub with HDMI, USB and card readers."],
    ["Anker", "Anker PowerExpand 8-in-1 USB-C Hub", 600, "Multi-port hub for laptops."],
    ["Anker", "Anker 332 USB-C Hub 5-in-1", 280, "Compact multi-port hub."],
    ["Anker", "Anker 4-Port USB 3.0 Hub", 130, "Expands USB ports."],
    ["Baseus", "Baseus Metal Gleam 6-in-1 USB-C Hub", 280, "Multi-port USB-C hub."],
    ["Baseus", "Baseus Lite 4-Port USB-C Hub", 90, "Compact hub."],
    ["Baseus", "Baseus USB-C to HDMI Adapter", 100, "Video adapter."],
    ["Belkin", "Belkin USB-C 4-in-1 Mini Dock", 700, "Compact dock for laptops."],
    ["Belkin", "Belkin USB-C to HDMI Adapter", 280, "HDMI video adapter."],
    ["Apple", "Apple USB-C Digital AV Multiport Adapter", 700, "Adds HDMI, USB-A and USB-C to a Mac or iPad."],
    ["Apple", "Apple Lightning to 3.5mm Headphone Jack Adapter", 130, "Adapter for wired headphones."],
    ["Apple", "Apple USB-C to 3.5mm Headphone Jack Adapter", 130, "Adapter for wired headphones."],
    ["Apple", "Apple Lightning to USB 3 Camera Adapter", 280, "Connects USB devices to an iPhone or iPad."],
    ["Apple", "Apple USB-C to USB Adapter", 100, "Adds a USB-A port to USB-C devices."],
    ["TP-Link", "TP-Link UB400 Bluetooth 4.0 USB Adapter", 80, "Adds Bluetooth to a PC."],
    ["TP-Link", "TP-Link UB500 Bluetooth 5.0 Nano USB Adapter", 100, "Adds Bluetooth 5.0 to a PC."],
    ["TP-Link", "TP-Link Archer T3U Plus USB Wi-Fi Adapter", 200, "USB Wi-Fi adapter for desktops and laptops."],
    ["TP-Link", "TP-Link TL-WN725N Nano USB Wi-Fi Adapter", 70, "Compact USB Wi-Fi adapter."],
    ["Generic", "USB-C OTG Adapter", 30, "Connect USB devices to USB-C phones."],
    ["Generic", "Micro-USB OTG Adapter", 20, "Connect USB devices to Android phones."],
    ["Generic", "Lightning OTG Adapter", 80, "Connect USB devices to iPhones."],
    ["Generic", "USB-C to USB 3.0 Adapter", 40, "Adds a USB-A port."],
    ["Generic", "Nano SIM to Micro SIM Adapter Set", 15, "SIM card adapters."],
    ["Generic", "SIM Card Ejector Pin Set", 10, "Pins for removing SIM trays."],
    ["Generic", "Dual USB Card Reader SD and microSD", 70, "Reads SD and microSD memory cards."],
    ["Generic", "USB-C Card Reader SD and microSD", 90, "Card reader for USB-C devices."],
    ["Generic", "microSD to SD Card Adapter", 15, "Use a microSD card in an SD slot."],
    ["Generic", "VGA to HDMI Adapter", 110, "Convert VGA output to HDMI."],
    ["Generic", "HDMI to VGA Adapter", 90, "Connect HDMI outputs to VGA displays."],
    ["Generic", "USB Bluetooth 5.3 Adapter", 90, "Bluetooth receiver for PCs."],
    ["Generic", "USB Sound Card Adapter", 70, "External USB audio adapter."],
    ["Generic", "3.5mm Bluetooth Audio Receiver", 120, "Adds Bluetooth to a speaker or car stereo."],
    ["Generic", "Lightning to HDMI Adapter", 220, "Connect an iPhone or iPad to a TV."],
    ["Generic", "USB-C to VGA Adapter", 110, "Video adapter for projectors."],
    ["Generic", "USB 3.0 4-Port Hub", 70, "Basic USB hub."],
    ["Generic", "USB 3.0 7-Port Powered Hub", 190, "Powered hub for many USB devices."]
];


/* ---- data: acc_2 ---- */
const ACC_2 = [
    // ---- Keyboards ----
    ["Logitech", "Logitech K380 Multi-Device Bluetooth Keyboard", 360, "Compact Bluetooth keyboard that pairs with up to three devices and switches between them with one key."],
    ["Logitech", "Logitech K120 Wired USB Keyboard", 110, "Full-size wired USB keyboard with a quiet, spill-resistant design for office use."],
    ["Logitech", "Logitech MK270 Wireless Keyboard and Mouse Combo", 280, "Wireless keyboard and mouse that share a single USB receiver."],
    ["Logitech", "Logitech MK545 Advanced Wireless Keyboard and Mouse Combo", 520, "Wireless combo with a cushioned palm rest and a full-size keyboard with number pad."],
    ["Logitech", "Logitech Pebble Keys 2 K380s Keyboard", 390, "Slim, quiet Bluetooth keyboard with a compact layout for desks and travel."],
    ["Logitech", "Logitech G413 SE Mechanical Gaming Keyboard", 650, "Full-size mechanical gaming keyboard with an aluminium top case and backlit keys."],
    ["Logitech", "Logitech G Pro X TKL Mechanical Gaming Keyboard", 1350, "Tenkeyless mechanical keyboard with hot-swappable switches designed for esports."],
    ["Logitech", "Logitech G915 TKL Wireless Mechanical Keyboard", 2300, "Low-profile wireless mechanical keyboard with RGB lighting and Lightspeed connectivity."],
    ["Razer", "Razer BlackWidow V4 Mechanical Gaming Keyboard", 1700, "Full-size mechanical keyboard with Razer switches, RGB lighting and macro keys."],
    ["Razer", "Razer Huntsman Mini 60% Gaming Keyboard", 1050, "Compact 60% layout keyboard with optical switches for fast actuation."],
    ["Razer", "Razer Cynosa V2 Membrane Gaming Keyboard", 520, "Membrane gaming keyboard with per-key RGB lighting and a spill-resistant build."],
    ["Corsair", "Corsair K70 RGB Pro Mechanical Gaming Keyboard", 1500, "Full-size mechanical keyboard with an aluminium frame and per-key RGB lighting."],
    ["Corsair", "Corsair K55 RGB Pro Gaming Keyboard", 520, "Membrane gaming keyboard with dynamic RGB lighting and dedicated media keys."],
    ["Corsair", "Corsair K65 RGB Mini 60% Mechanical Keyboard", 1250, "Compact 60% mechanical keyboard with RGB lighting and onboard profiles."],
    ["Redragon", "Redragon K552 Kumara Mechanical Keyboard", 320, "Compact tenkeyless mechanical keyboard with a metal-plate construction."],
    ["Redragon", "Redragon K617 Fizz 60% Mechanical Keyboard", 360, "Small 60% mechanical keyboard with RGB backlighting and a USB-C connection."],
    ["Redragon", "Redragon K630 Dragonborn 60% Mechanical Keyboard", 350, "Compact 60% wired mechanical keyboard with RGB lighting."],
    ["Redragon", "Redragon K582 Surara RGB Mechanical Keyboard", 450, "Full-size mechanical keyboard with RGB backlighting and a detachable wrist rest."],
    ["HyperX", "HyperX Alloy Origins 60 Mechanical Keyboard", 1050, "Compact 60% mechanical keyboard in an aluminium body with HyperX switches."],
    ["HyperX", "HyperX Alloy Core RGB Membrane Keyboard", 520, "Full-size membrane gaming keyboard with five-zone RGB lighting."],
    ["Keychron", "Keychron K2 V2 Wireless Mechanical Keyboard", 1050, "75% layout Bluetooth mechanical keyboard that works with Mac and Windows."],
    ["Keychron", "Keychron K8 Wireless Mechanical Keyboard", 1150, "Tenkeyless Bluetooth mechanical keyboard with hot-swappable options and Mac/Windows support."],
    ["Keychron", "Keychron K6 65% Wireless Mechanical Keyboard", 950, "Compact 65% wireless mechanical keyboard with Bluetooth and wired modes."],
    ["Microsoft", "Microsoft Ergonomic Keyboard", 900, "Split-design wired keyboard with a cushioned palm rest to support a natural wrist position."],
    ["Microsoft", "Microsoft Wireless Desktop 900 Keyboard and Mouse", 480, "Wireless keyboard and mouse set that shares one USB receiver."],
    ["HP", "HP 125 Wired USB Keyboard", 130, "Standard wired USB keyboard for everyday office and home typing."],
    ["HP", "HP 230 Wireless Keyboard and Mouse Combo", 330, "Wireless keyboard and mouse set that uses a single USB receiver."],
    ["Dell", "Dell KB216 Wired USB Keyboard", 140, "Quiet-key wired keyboard with a full-size layout and number pad."],
    ["Dell", "Dell KM3322W Wireless Keyboard and Mouse Combo", 420, "Wireless keyboard and mouse combo for office desks with a single USB receiver."],
    ["A4Tech", "A4Tech KRS-85 Wired Keyboard", 95, "Wired USB keyboard with a standard layout for general use."],
    ["A4Tech", "A4Tech 3000N Wireless Keyboard and Mouse Combo", 260, "2.4GHz wireless keyboard and mouse set with a compact receiver."],
    ["Havit", "Havit KB487L Mechanical Gaming Keyboard", 350, "Wired mechanical gaming keyboard with LED backlighting."],
    ["Havit", "Havit KB500 Wired Gaming Keyboard", 180, "Wired gaming keyboard with colour backlighting and a durable body."],
    ["Rapoo", "Rapoo E9700M Ultra-Slim Wireless Keyboard", 320, "Slim wireless keyboard with a low-profile design for desks and travel."],
    ["Lenovo", "Lenovo 510 Wireless Keyboard and Mouse Combo", 350, "Wireless keyboard and mouse combo with a USB receiver for office use."],
    // ---- Mice ----
    ["Logitech", "Logitech MX Anywhere 3S Wireless Mouse", 750, "Compact wireless mouse with quiet clicks that works on most surfaces."],
    ["Logitech", "Logitech MX Vertical Ergonomic Mouse", 900, "Vertical-grip wireless mouse designed to reduce wrist strain."],
    ["Logitech", "Logitech M331 Silent Plus Wireless Mouse", 190, "Wireless mouse with silent clicks and a comfortable right-hand shape."],
    ["Logitech", "Logitech M590 Multi-Device Silent Mouse", 330, "Silent wireless mouse that pairs with two devices via Bluetooth or USB receiver."],
    ["Logitech", "Logitech G203 Lightsync Gaming Mouse", 230, "Wired gaming mouse with RGB lighting and six programmable buttons."],
    ["Logitech", "Logitech G304 Lightspeed Wireless Gaming Mouse", 360, "Lightweight wireless gaming mouse with the Hero sensor."],
    ["Logitech", "Logitech G Pro X Superlight 2 Wireless Gaming Mouse", 1750, "Ultra-lightweight wireless esports mouse under 65 grams."],
    ["Logitech", "Logitech Lift Vertical Ergonomic Mouse", 700, "Compact vertical mouse suited to small and medium hands."],
    ["Razer", "Razer Viper V2 Pro Wireless Gaming Mouse", 1750, "Lightweight wireless esports mouse with an optical sensor."],
    ["Razer", "Razer Basilisk V3 Gaming Mouse", 780, "Ergonomic wired gaming mouse with a customisable scroll wheel and RGB lighting."],
    ["Razer", "Razer Orochi V2 Wireless Gaming Mouse", 720, "Compact, light wireless gaming mouse with Bluetooth and 2.4GHz modes."],
    ["Corsair", "Corsair Harpoon RGB Wireless Gaming Mouse", 520, "Wireless gaming mouse with Bluetooth and slipstream connection and RGB lighting."],
    ["Corsair", "Corsair Katar Pro Wireless Gaming Mouse", 380, "Small, light wireless gaming mouse with a high-precision optical sensor."],
    ["Redragon", "Redragon M601 Centrophorus Gaming Mouse", 170, "Wired gaming mouse with backlighting and programmable buttons."],
    ["Redragon", "Redragon M711 Cobra Gaming Mouse", 210, "Wired RGB gaming mouse with adjustable DPI settings."],
    ["Redragon", "Redragon M719 Invader RGB Gaming Mouse", 220, "Wired gaming mouse with RGB lighting and adjustable DPI up to 10,000."],
    ["HyperX", "HyperX Pulsefire Haste Gaming Mouse", 520, "Lightweight honeycomb-shell wired gaming mouse."],
    ["HyperX", "HyperX Pulsefire Core RGB Gaming Mouse", 330, "Wired RGB gaming mouse with seven programmable buttons."],
    ["Microsoft", "Microsoft Bluetooth Ergonomic Mouse", 420, "Bluetooth mouse with a sculpted shape for comfortable all-day use."],
    ["Microsoft", "Microsoft Surface Arc Mouse", 1050, "Slim, curved Bluetooth mouse that flattens for carrying."],
    ["HP", "HP X1000 Wired Mouse", 70, "Basic wired USB mouse for everyday computing."],
    ["HP", "HP 200 Silent Wireless Mouse", 150, "Wireless mouse with silent clicks and a USB receiver."],
    ["Dell", "Dell MS116 Wired Optical Mouse", 65, "Simple wired USB optical mouse for office and home use."],
    ["Dell", "Dell WM126 Wireless Mouse", 120, "Compact wireless mouse with a 2.4GHz USB receiver."],
    ["A4Tech", "A4Tech OP-620D Wired Optical Mouse", 55, "Wired USB optical mouse with a comfortable standard shape."],
    ["A4Tech", "A4Tech Bloody V8M Gaming Mouse", 260, "Wired gaming mouse with a high-resolution optical sensor."],
    ["Havit", "Havit MS1002 Wired Gaming Mouse", 120, "Wired gaming mouse with LED backlight and adjustable DPI."],
    ["Rapoo", "Rapoo M20 Wireless Optical Mouse", 90, "Compact wireless mouse with a 2.4GHz nano receiver."],
    ["Rapoo", "Rapoo MT550 Multi-Mode Wireless Mouse", 260, "Wireless mouse that connects to up to four devices via Bluetooth and 2.4GHz."],
    ["Lenovo", "Lenovo 300 Wireless Compact Mouse", 110, "Compact 2.4GHz wireless mouse with a nano USB receiver."],
    ["Lenovo", "Lenovo Go Wireless Multi-Device Mouse", 280, "Wireless mouse that pairs with multiple devices through Bluetooth or USB-C receiver."],
    ["Apple", "Apple Magic Mouse", 1050, "Wireless multi-touch mouse for Mac with a rechargeable battery."],
    ["Apple", "Apple Magic Trackpad", 1400, "Multi-Touch Bluetooth trackpad with a glass surface for Mac and iPad."],
    // ---- Webcams, microphones ----
    ["Logitech", "Logitech C270 HD Webcam", 260, "720p HD webcam with a built-in microphone for video calls."],
    ["Logitech", "Logitech C922 Pro Stream Webcam", 780, "Full HD webcam with 60fps support for streaming and recording."],
    ["Logitech", "Logitech Brio 4K Ultra HD Webcam", 1450, "4K webcam with HDR and Windows Hello compatibility."],
    ["Logitech", "Logitech C505 HD Webcam", 330, "720p webcam with a long-range microphone for meetings."],
    ["Logitech", "Logitech StreamCam Full HD Webcam", 1000, "Full HD webcam with USB-C connection and vertical video support."],
    ["Razer", "Razer Kiyo Full HD Streaming Webcam", 700, "Full HD webcam with a built-in ring light for streaming."],
    ["Razer", "Razer Seiren Mini USB Condenser Microphone", 380, "Compact USB condenser microphone for streaming and voice chat."],
    ["Fifine", "Fifine K669B USB Condenser Microphone", 270, "Plug-and-play USB condenser microphone with a mute button."],
    ["Fifine", "Fifine AmpliGame A6T USB Microphone", 380, "USB microphone with RGB lighting and a gain knob for gaming."],
    ["Fifine", "Fifine T669 USB Microphone Kit", 320, "USB microphone with desk stand and pop filter for recording and streaming."],
    ["Blue", "Blue Yeti USB Microphone", 1400, "Popular multi-pattern USB condenser microphone for podcasting and streaming."],
    ["Blue", "Blue Snowball iCE USB Microphone", 650, "Plug-and-play USB microphone suitable for calls and basic recording."],
    ["HyperX", "HyperX SoloCast USB Microphone", 480, "Plug-and-play USB condenser microphone with a tap-to-mute sensor."],
    ["Rode", "Rode NT-USB Mini Microphone", 1250, "Compact studio-quality USB condenser microphone."],
    ["Boya", "Boya BY-M1 Lavalier Microphone", 120, "Clip-on lavalier microphone with 3.5mm connector for phones, cameras and computers."],
    ["Boya", "Boya BY-WM4 Pro Wireless Microphone System", 780, "Wireless lavalier microphone kit for phones, cameras and laptops."],
    ["Hikvision", "Hikvision DS-U02 2MP USB Webcam", 340, "Full HD USB webcam with a built-in microphone for online meetings."],
    // ---- Console and gaming controllers ----
    ["Sony", "Sony DualSense Wireless Controller for PS5 (White)", 780, "Official PS5 controller with haptic feedback and adaptive triggers."],
    ["Sony", "Sony DualSense Edge Wireless Controller", 2200, "Customisable pro-level PS5 controller with swappable stick modules and back buttons."],
    ["Sony", "Sony PlayStation Pulse 3D Wireless Headset", 1250, "Wireless headset designed for PS5 3D audio."],
    ["Sony", "Sony PlayStation 5 DualSense Charging Station", 450, "Dock that charges two DualSense controllers at once."],
    ["Sony", "Sony PlayStation Media Remote", 450, "Remote control for streaming and media apps on PS5."],
    ["Sony", "Sony PlayStation 5 HD Camera", 750, "Full HD camera for streaming and capturing gameplay on PS5."],
    ["Microsoft", "Xbox Wireless Controller (Carbon Black)", 650, "Official Xbox controller for Xbox consoles, PC and mobile."],
    ["Microsoft", "Xbox Elite Wireless Controller Series 2", 2100, "Premium Xbox controller with adjustable tension thumbsticks and back paddles."],
    ["Microsoft", "Xbox Wireless Headset", 1050, "Wireless headset with spatial audio support for Xbox and PC."],
    ["Microsoft", "Xbox Play and Charge Kit", 350, "Rechargeable battery pack and USB-C cable for Xbox wireless controllers."],
    ["Nintendo", "Nintendo Switch Pro Controller", 950, "Official Switch controller with motion controls and HD rumble."],
    ["Nintendo", "Nintendo Joy-Con Pair (Neon Red and Blue)", 1100, "Pair of detachable controllers for Nintendo Switch."],
    ["Nintendo", "Nintendo Switch Carrying Case", 280, "Protective carrying case for the Nintendo Switch console and accessories."],
    ["8BitDo", "8BitDo Pro 2 Bluetooth Controller", 750, "Customisable Bluetooth controller compatible with Switch, PC and Android."],
    ["8BitDo", "8BitDo Ultimate Bluetooth Controller", 850, "Wireless controller with a charging dock for Switch and PC."],
    ["Thrustmaster", "Thrustmaster T150 Force Feedback Racing Wheel", 4300, "Force-feedback racing wheel and pedals for PS5, PS4 and PC."],
    ["Thrustmaster", "Thrustmaster T-Flight Hotas One Flight Stick", 1950, "Flight stick and throttle for flight simulation games on Xbox and PC."],
    ["Logitech", "Logitech G29 Driving Force Racing Wheel", 3700, "Force-feedback racing wheel with pedals for PlayStation and PC."],
    ["Logitech", "Logitech F310 Gamepad", 260, "Wired gamepad for PC with a familiar console-style layout."],
    ["Logitech", "Logitech G923 Racing Wheel and Pedals", 4800, "TrueForce racing wheel and pedals for Xbox, PlayStation and PC."],
    ["PowerA", "PowerA Enhanced Wired Controller for Xbox", 420, "Wired Xbox-compatible controller with mappable buttons."],
    ["Hori", "Hori Fighting Stick Mini for PS5", 1450, "Compact arcade-style fighting stick for PlayStation consoles."],
    ["Nacon", "Nacon Revolution 5 Pro Controller", 1800, "Pro controller for PS5 with swappable thumbsticks and back buttons."],
    ["SteelSeries", "SteelSeries Nimbus+ Mobile Gaming Controller", 950, "Bluetooth gamepad with a phone clip for mobile gaming."],
    ["Generic", "Gaming Controller Thumb Grips Set", 55, "Silicone thumb-stick covers for improved grip on console controllers."],
    ["Generic", "PS5 Console Dual Controller Charging Dock", 220, "Third-party charging dock for two PS5 controllers."],
    ["Generic", "Nintendo Switch Charging Dock Stand", 260, "Replacement-style charging dock stand for Nintendo Switch."],
    // ---- Gaming headsets ----
    ["HyperX", "HyperX Cloud Stinger 2 Gaming Headset", 480, "Lightweight wired gaming headset with 50mm drivers and a swivel-to-mute microphone."],
    ["HyperX", "HyperX Cloud III Gaming Headset", 900, "Wired gaming headset with angled drivers and memory-foam ear cushions."],
    ["HyperX", "HyperX Cloud Alpha Wireless Gaming Headset", 1750, "Wireless gaming headset with a very long battery life."],
    ["Razer", "Razer Kraken V3 X USB Gaming Headset", 520, "USB gaming headset with 7.1 surround sound and a cardioid microphone."],
    ["Razer", "Razer BlackShark V2 X Gaming Headset", 600, "Wired esports headset with triforce 50mm drivers."],
    ["Razer", "Razer Barracuda X Wireless Gaming Headset", 1100, "Lightweight wireless headset that works with PC, PlayStation and mobile devices."],
    ["Corsair", "Corsair HS55 Wireless Gaming Headset", 1050, "Lightweight wireless headset with Bluetooth and a low-latency dongle."],
    ["Corsair", "Corsair HS65 Surround Gaming Headset", 750, "Wired gaming headset with 7.1 surround sound and a noise-cancelling microphone."],
    ["Logitech", "Logitech G435 Lightspeed Wireless Gaming Headset", 750, "Lightweight wireless headset with Bluetooth and Lightspeed connection."],
    ["Logitech", "Logitech G Pro X 2 Lightspeed Wireless Headset", 2300, "Premium wireless gaming headset with graphene drivers."],
    ["Logitech", "Logitech H390 USB Headset", 280, "USB headset with noise-cancelling microphone for calls and online classes."],
    ["Logitech", "Logitech Zone Vibe 100 Wireless Headphones", 900, "Lightweight Bluetooth headphones with a noise-cancelling microphone for work calls."],
    ["SteelSeries", "SteelSeries Arctis Nova 1 Gaming Headset", 780, "Wired gaming headset with a retractable microphone and comfortable ear cups."],
    ["SteelSeries", "SteelSeries Arctis 7+ Wireless Headset", 1750, "Wireless headset with USB-C dongle and long battery life for PC and consoles."],
    ["JBL", "JBL Quantum 100 Wired Gaming Headset", 360, "Wired over-ear headset with a detachable boom microphone."],
    ["JBL", "JBL Quantum 400 USB Gaming Headset", 900, "USB gaming headset with surround sound and RGB lighting."],
    ["Redragon", "Redragon H510 Zeus RGB Gaming Headset", 360, "Wired 7.1 surround sound gaming headset with a detachable microphone."],
    ["Havit", "Havit H2002D Wired Gaming Headset", 190, "Wired over-ear gaming headset with a noise-reducing microphone."],
    ["Sades", "Sades SA-904 Gaming Headset", 150, "Wired gaming headset with a flexible microphone and LED lighting."],
    ["Sennheiser", "Sennheiser HD 450BT Wireless Headphones", 1050, "Bluetooth over-ear headphones with active noise cancellation."],
    // ---- Laptop bags and sleeves ----
    ["Targus", "Targus Intellect 15.6-inch Laptop Backpack", 480, "Padded laptop backpack with multiple compartments for chargers and accessories."],
    ["Targus", "Targus CitySmart 15.6-inch Laptop Backpack", 650, "Backpack with a padded laptop compartment and organiser pockets."],
    ["Targus", "Targus Classic 15.6-inch Messenger Bag", 520, "Shoulder messenger bag with a padded laptop compartment."],
    ["Targus", "Targus Pulse 14-inch Laptop Sleeve", 180, "Protective padded sleeve designed to fit 14-inch laptops."],
    ["Samsonite", "Samsonite Network 4 Laptop Backpack 15.6-inch", 1150, "Business backpack with a padded laptop pocket and an organiser section."],
    ["Samsonite", "Samsonite Guardit 2.0 Laptop Backpack", 1250, "Durable backpack with a padded compartment for a 15.6-inch laptop."],
    ["Samsonite", "Samsonite Vectura Evo Laptop Briefcase 15.6-inch", 1750, "Briefcase-style laptop bag for work and travel."],
    ["HP", "HP Prelude Pro Recycled 15.6-inch Backpack", 480, "Backpack with a padded laptop section made from recycled materials."],
    ["HP", "HP Renew Travel 15.6-inch Laptop Backpack", 650, "Travel-friendly backpack with a padded laptop compartment."],
    ["HP", "HP Executive 14-inch Laptop Sleeve", 160, "Slim padded sleeve for 14-inch notebooks."],
    ["Dell", "Dell Essential 15.6-inch Backpack", 430, "Lightweight backpack with a padded laptop compartment."],
    ["Dell", "Dell EcoLoop Pro 15.6-inch Backpack", 650, "Backpack made partly from recycled materials with a padded laptop pocket."],
    ["Lenovo", "Lenovo B210 15.6-inch Casual Backpack", 350, "Everyday backpack with a padded laptop compartment."],
    ["Lenovo", "Lenovo ThinkPad Professional 15.6-inch Backpack", 760, "Professional backpack with padding and compartments for accessories."],
    ["Lenovo", "Lenovo 14-inch Laptop Sleeve", 140, "Protective sleeve for 14-inch notebooks."],
    ["Kingsons", "Kingsons Smart Series 15.6-inch Laptop Backpack", 320, "Water-resistant backpack with a padded laptop compartment."],
    ["Kingsons", "Kingsons Business 14-inch Laptop Sleeve", 130, "Padded sleeve with a front accessory pocket."],
    ["Tomtoc", "Tomtoc 360 Protection 13-inch Laptop Sleeve", 320, "Padded sleeve with corner protection for 13-inch laptops."],
    ["Tomtoc", "Tomtoc Navigator-T66 16-inch Laptop Backpack", 780, "Urban laptop backpack with a protective padded compartment."],
    ["Tomtoc", "Tomtoc Defender-A13 15-inch Laptop Case", 360, "Shock-absorbing laptop case with a front accessory pocket."],
    ["Case Logic", "Case Logic Notion 15.6-inch Laptop Backpack", 850, "Backpack with a padded laptop section and a tablet pocket."],
    ["Case Logic", "Case Logic Huxton 14-inch Laptop Sleeve", 260, "Padded sleeve for 14-inch laptops with an accessory pocket."],
    ["Mark Ryden", "Mark Ryden 17-inch Anti-Theft Laptop Backpack", 360, "Backpack with a hidden zip and a USB charging port."],
    ["Spigen", "Spigen Rugged Armor 13-inch Laptop Sleeve", 360, "Padded laptop sleeve with a soft lining for 13-inch notebooks."],
    ["Incase", "Incase ICON Slim Laptop Backpack", 1500, "Slim backpack with a padded laptop compartment designed for MacBooks."],
    ["Apple", "Apple MacBook Air 13-inch Leather-Look Sleeve", 520, "Protective sleeve designed for the 13-inch MacBook Air."],
    ["Generic", "Neoprene Laptop Sleeve 15.6-inch", 110, "Soft neoprene sleeve that protects laptops from scratches and light bumps."],
    ["Generic", "Waterproof Laptop Briefcase 15.6-inch", 280, "Water-resistant briefcase with a padded laptop section."],
    // ---- Laptop chargers ----
    ["HP", "HP 65W Smart AC Adapter (Blue Pin)", 320, "Replacement 65W AC adapter for many HP laptops with a 4.5mm blue pin connector."],
    ["HP", "HP 90W Smart AC Adapter", 410, "90W replacement adapter for HP laptops that use a 4.5mm connector."],
    ["HP", "HP 65W USB-C Laptop Charger", 360, "65W USB-C power adapter compatible with HP USB-C laptops."],
    ["Dell", "Dell 65W Laptop Charger (Slim Pin)", 350, "65W replacement AC adapter for Dell laptops with a 4.5mm slim connector."],
    ["Dell", "Dell 90W Laptop Charger (Slim Pin)", 440, "90W replacement adapter for Dell laptops with a slim pin connector."],
    ["Dell", "Dell 130W Laptop Charger", 650, "130W replacement adapter for larger Dell laptops and workstations."],
    ["Dell", "Dell 65W USB-C Laptop Charger", 380, "65W USB-C adapter compatible with Dell USB-C laptops."],
    ["Lenovo", "Lenovo 65W Slim Tip Laptop Charger", 330, "65W adapter with a slim rectangular tip for many Lenovo laptops."],
    ["Lenovo", "Lenovo 65W Round Tip Laptop Charger", 320, "65W adapter for older Lenovo laptops with a round pin connector."],
    ["Lenovo", "Lenovo 65W USB-C Laptop Charger", 370, "65W USB-C power adapter for Lenovo USB-C laptops."],
    ["Lenovo", "Lenovo 170W Gaming Laptop Charger", 780, "High-power 170W adapter for Lenovo Legion and gaming laptops."],
    ["Asus", "Asus 65W Laptop Charger (4.5mm)", 320, "65W adapter for many Asus laptops with a 4.5mm connector."],
    ["Asus", "Asus 120W Laptop Charger (6.0mm)", 520, "120W adapter for Asus laptops using a 6.0mm connector."],
    ["Asus", "Asus 180W ROG Gaming Laptop Charger", 850, "180W adapter for Asus ROG and TUF gaming laptops."],
    ["Acer", "Acer 65W Laptop Charger (5.5mm)", 320, "65W adapter for many Acer Aspire laptops with a 5.5mm connector."],
    ["Acer", "Acer 135W Nitro Gaming Laptop Charger", 650, "135W adapter for Acer Nitro gaming laptops."],
    ["MSI", "MSI 180W Gaming Laptop Charger", 800, "180W adapter for MSI gaming laptops."],
    ["Toshiba", "Toshiba 65W Laptop Charger (5.5mm)", 280, "65W replacement adapter for many Toshiba laptops."],
    ["Apple", "Apple 30W USB-C Power Adapter", 420, "Compact USB-C adapter suited to MacBook Air and iPad charging."],
    ["Apple", "Apple 67W USB-C Power Adapter", 780, "USB-C adapter for 13-inch MacBook Pro and other USB-C Apple laptops."],
    ["Apple", "Apple 140W USB-C Power Adapter", 1100, "High-power USB-C adapter for 16-inch MacBook Pro."],
    ["Apple", "Apple MagSafe 3 to USB-C Cable (2 m)", 520, "Woven cable that connects a USB-C adapter to a MagSafe 3 MacBook."],
    ["Anker", "Anker 735 GaNPrime 65W Charger", 400, "Compact multi-port GaN charger that can power a laptop and phone together."],
    ["Anker", "Anker 737 GaNPrime 120W Charger", 650, "Three-port 120W GaN charger for laptops, tablets and phones."],
    ["Ugreen", "Ugreen Nexode 100W 4-Port GaN Charger", 520, "Four-port 100W GaN charger suitable for laptops and phones."],
    ["Baseus", "Baseus GaN5 Pro 65W Laptop Charger", 320, "65W GaN charger with USB-C and USB-A ports for laptops and phones."],
    ["Generic", "Universal 90W Laptop Charger with 8 Tips", 260, "Universal laptop adapter with interchangeable tips for many laptop brands."],
    ["Generic", "USB-C PD 100W Laptop Charging Cable (2 m)", 120, "USB-C to USB-C cable rated for 100W power delivery."],
    // ---- RAM and SSD upgrades ----
    ["Crucial", "Crucial 8GB DDR4-3200 SODIMM Laptop RAM", 480, "8GB DDR4 laptop memory module running at 3200MHz."],
    ["Crucial", "Crucial 16GB DDR4-3200 SODIMM Laptop RAM", 850, "16GB DDR4 laptop memory module running at 3200MHz."],
    ["Crucial", "Crucial 16GB DDR5-4800 SODIMM Laptop RAM", 950, "16GB DDR5 laptop memory module running at 4800MHz."],
    ["Crucial", "Crucial P3 Plus 1TB NVMe M.2 SSD", 780, "PCIe Gen4 NVMe solid state drive for fast laptop and PC upgrades."],
    ["Crucial", "Crucial BX500 480GB SATA SSD", 350, "2.5-inch SATA SSD upgrade for older laptops and desktops."],
    ["Kingston", "Kingston FURY Impact 8GB DDR4-3200 SODIMM", 460, "8GB DDR4 laptop memory module at 3200MHz."],
    ["Kingston", "Kingston FURY Impact 16GB DDR4-3200 SODIMM", 820, "16GB DDR4 laptop memory module at 3200MHz."],
    ["Kingston", "Kingston FURY Impact 32GB DDR5-5600 SODIMM", 1500, "32GB DDR5 laptop memory module at 5600MHz."],
    ["Kingston", "Kingston NV3 1TB NVMe M.2 SSD", 650, "PCIe 4.0 NVMe SSD for laptops and desktops."],
    ["Kingston", "Kingston A400 480GB SATA SSD", 330, "2.5-inch SATA SSD that speeds up older computers."],
    ["Kingston", "Kingston KC3000 1TB NVMe M.2 SSD", 1100, "High-performance PCIe 4.0 NVMe SSD for demanding workloads."],
    ["Samsung", "Samsung 870 EVO 500GB SATA SSD", 580, "2.5-inch SATA SSD with reliable performance for laptop and desktop upgrades."],
    ["Samsung", "Samsung 980 1TB NVMe M.2 SSD", 880, "PCIe 3.0 NVMe SSD for fast boot and loading times."],
    ["Samsung", "Samsung 990 PRO 1TB NVMe M.2 SSD", 1400, "PCIe 4.0 NVMe SSD aimed at gaming and creative work."],
    ["Samsung", "Samsung DDR4 16GB 3200MHz SODIMM Laptop RAM", 840, "16GB DDR4 laptop memory module at 3200MHz."],
    ["Western Digital", "WD Blue SN580 1TB NVMe M.2 SSD", 780, "PCIe Gen4 NVMe SSD for everyday laptop and desktop use."],
    ["Western Digital", "WD Green SN350 500GB NVMe M.2 SSD", 380, "Affordable NVMe SSD for upgrading laptops."],
    ["Lexar", "Lexar NM620 1TB NVMe M.2 SSD", 620, "PCIe 3.0 NVMe SSD for laptops and PCs."],
    ["Transcend", "Transcend JetRam 8GB DDR4-3200 SODIMM", 450, "8GB DDR4 laptop memory module at 3200MHz."],
    ["Generic", "M.2 NVMe SSD Enclosure USB-C", 220, "Aluminium enclosure that turns an M.2 NVMe SSD into a portable drive."],
    // ---- Flash drives and memory cards ----
    ["SanDisk", "SanDisk Ultra USB 3.0 64GB Flash Drive", 110, "Compact USB 3.0 flash drive with file-transfer speeds up to 130MB/s."],
    ["SanDisk", "SanDisk Ultra Dual Drive Go 128GB USB-C Flash Drive", 220, "Flash drive with both USB-C and USB-A connectors for phones and computers."],
    ["SanDisk", "SanDisk Extreme Go 256GB USB 3.2 Flash Drive", 330, "Fast USB 3.2 flash drive with a sliding connector."],
    ["SanDisk", "SanDisk Ultra microSDXC 128GB Card", 180, "A1-rated microSD card for phones, tablets and cameras."],
    ["SanDisk", "SanDisk Extreme Pro 128GB SDXC Card", 380, "High-speed SD card for photography and 4K video recording."],
    ["Kingston", "Kingston DataTraveler Exodia 64GB USB Flash Drive", 90, "Capped USB 3.2 flash drive with a keyring loop."],
    ["Kingston", "Kingston DataTraveler Max 256GB USB-C Flash Drive", 420, "High-speed USB 3.2 Gen 2 flash drive with a USB-C connector."],
    ["Kingston", "Kingston Canvas Select Plus 128GB microSD Card", 170, "A1 microSD card for Android phones and tablets."],
    ["Samsung", "Samsung BAR Plus 128GB USB 3.1 Flash Drive", 240, "Metal-cased USB 3.1 flash drive that is water and shock resistant."],
    ["Samsung", "Samsung EVO Plus 256GB microSD Card", 280, "microSD card with adapter for phones, tablets and cameras."],
    ["Samsung", "Samsung PRO Plus 128GB SD Card", 330, "Fast SD card for cameras and 4K video."],
    ["Lexar", "Lexar JumpDrive S80 64GB USB 3.1 Flash Drive", 95, "Compact USB 3.1 flash drive with a slim body."],
    ["Lexar", "Lexar Professional 1066x 128GB SDXC Card", 420, "UHS-I SDXC card for photo and video recording."],
    ["Lexar", "Lexar Play 256GB microSD Card", 260, "microSD card suited to handheld consoles and phones."],
    ["Transcend", "Transcend JetFlash 790 64GB USB Flash Drive", 90, "Simple USB 3.1 flash drive with a sliding cap."],
    ["Transcend", "Transcend JetFlash 920 128GB USB 3.1 Flash Drive", 150, "Metal-bodied USB 3.1 flash drive with a retractable connector."],
    ["Transcend", "Transcend 128GB 300S SDXC Card", 240, "SDXC card for cameras and camcorders."],
    ["HP", "HP v236w 64GB USB 3.1 Flash Drive", 95, "Metal flash drive with a compact design for everyday file transfers."],
    ["Verbatim", "Verbatim Store 'n' Go 32GB USB Flash Drive", 65, "Basic USB flash drive for documents and everyday files."],
    ["Generic", "USB 3.0 SD and microSD Card Reader", 85, "Card reader for SD and microSD cards that connects via USB 3.0."],
    // ---- Laptop stands, cooling, docking ----
    ["Rain Design", "Rain Design mStand Laptop Stand", 800, "Aluminium laptop stand that raises the screen to eye level and improves airflow."],
    ["Nillkin", "Nillkin ProDesk Adjustable Laptop Stand", 420, "Aluminium foldable stand with adjustable height and angle."],
    ["Ugreen", "Ugreen Adjustable Aluminium Laptop Stand", 380, "Foldable aluminium stand compatible with laptops up to 16 inches."],
    ["Baseus", "Baseus Ultra High Laptop Stand", 330, "Height-adjustable laptop stand with a fold-flat design."],
    ["Cooler Master", "Cooler Master NotePal X3 Cooling Pad", 480, "Laptop cooling pad with a large 200mm fan for laptops up to 17 inches."],
    ["Cooler Master", "Cooler Master NotePal L2 Cooling Pad", 320, "Laptop cooling pad with a 160mm fan and height adjustment."],
    ["Havit", "Havit F2056 Laptop Cooling Pad", 220, "Laptop cooler with a built-in fan and a metal mesh surface."],
    ["Havit", "Havit HV-F2050 Dual Fan Laptop Cooler", 260, "Dual-fan cooling pad with adjustable height."],
    ["Llano", "Llano V12 Laptop Cooling Pad", 280, "Cooling pad with a large fan and an adjustable stand for 12-17 inch laptops."],
    ["Anker", "Anker 553 PowerExpand 8-in-1 USB-C Hub", 850, "USB-C hub with HDMI, Ethernet, SD, USB ports and power delivery."],
    ["Anker", "Anker 341 USB-C Hub 7-in-1", 520, "Seven-port USB-C hub with HDMI, USB and card reader ports."],
    ["Ugreen", "Ugreen USB-C to Gigabit Ethernet Adapter", 130, "Adapter that adds a wired network port to laptops without Ethernet."],
    ["Ugreen", "Ugreen USB-C 10-in-1 Docking Station", 780, "Multi-port dock with dual HDMI, Ethernet and USB ports for laptops."],
    ["Baseus", "Baseus 6-in-1 USB-C Hub", 260, "USB-C hub with HDMI, USB 3.0 and card reader ports."],
    ["Dell", "Dell WD19S USB-C Docking Station", 2600, "Business docking station with 130W power delivery and multiple display outputs."],
    ["Dell", "Dell DA310 USB-C Mobile Adapter", 650, "Compact 7-in-1 USB-C adapter with HDMI, VGA, Ethernet and USB ports."],
    ["HP", "HP USB-C Dock G5", 2400, "USB-C docking station with multiple display outputs and 100W power delivery."],
    ["Lenovo", "Lenovo ThinkPad USB-C Dock Gen 2", 2900, "Docking station that adds displays, USB, Ethernet and power in one cable."],
    ["Belkin", "Belkin USB-C 4-Port Hub", 480, "Four-port USB-C hub for connecting accessories."],
    ["Satechi", "Satechi USB-C Multi-Port Adapter 4K", 1050, "Aluminium USB-C hub with HDMI 4K, USB ports and a card reader."],
    // ---- Tripods, ring lights, gimbals, action cameras ----
    ["Ulanzi", "Ulanzi MT-44 Extendable Tripod with Phone Holder", 150, "Extendable tripod with a phone clamp and Bluetooth remote."],
    ["Ulanzi", "Ulanzi VL49 RGB Video Light", 280, "Pocket-size rechargeable RGB LED light for photo and video."],
    ["Ulanzi", "Ulanzi U-Rig Pro Smartphone Video Rig", 330, "Phone cage with mounting points for lights and microphones."],
    ["Ulanzi", "Ulanzi O-LOCK Phone Tripod Mount", 120, "Quick-release mount for attaching phones to tripods."],
    ["DJI", "DJI Osmo Mobile 6 Smartphone Gimbal", 2000, "Foldable three-axis smartphone gimbal with ActiveTrack and a built-in extension rod."],
    ["DJI", "DJI Osmo Mobile SE Smartphone Gimbal", 1250, "Compact three-axis gimbal for smooth phone video."],
    ["DJI", "DJI Mic 2 Wireless Microphone System", 3300, "Wireless microphone system with transmitters and receiver for content creators."],
    ["DJI", "DJI Osmo Action 4 Action Camera", 3900, "Waterproof 4K action camera with a large sensor and long battery life."],
    ["DJI", "DJI Osmo Pocket 3 Camera", 5600, "Pocket-sized camera with a 3-axis gimbal and a 1-inch sensor."],
    ["GoPro", "GoPro HERO13 Black Action Camera", 5300, "Waterproof action camera with 5.3K video recording and interchangeable lenses."],
    ["GoPro", "GoPro HERO12 Black Action Camera", 4600, "Waterproof 5.3K action camera with HyperSmooth stabilisation."],
    ["Insta360", "Insta360 GO 3 Action Camera", 3300, "Small, wearable action camera that records stabilised video."],
    ["Insta360", "Insta360 X4 360 Camera", 5800, "360-degree camera with 8K video and a replaceable lens guard."],
    ["Zhiyun", "Zhiyun Smooth 5 Smartphone Gimbal", 1850, "Three-axis phone gimbal with a built-in fill light and quick-release plate."],
    ["Neewer", "Neewer 18-inch LED Ring Light Kit with Stand", 520, "Dimmable LED ring light with stand and phone holder for video and photos."],
    ["Neewer", "Neewer 10-inch Ring Light with Tripod Stand", 260, "Compact ring light with adjustable stand and phone clip."],
    ["Neewer", "Neewer 2-Pack LED Video Light Kit", 650, "Two dimmable LED panels with stands for photo and video."],
    ["Manfrotto", "Manfrotto PIXI Mini Tabletop Tripod", 400, "Small, sturdy tabletop tripod for compact cameras and phones."],
    ["Manfrotto", "Manfrotto Element Traveller Tripod", 1800, "Lightweight travel tripod with a ball head."],
    ["Joby", "Joby GorillaPod Mobile Mini Flexible Tripod", 290, "Flexible tripod with bendable legs for phones and small cameras."],
    ["Generic", "Selfie Stick Tripod with Bluetooth Remote", 120, "Extendable selfie stick that doubles as a tripod."],
    ["Generic", "Adjustable Phone Desk Holder with Flexible Arm", 110, "Flexible-arm phone holder that clamps to desks and tables."],
    // ---- Mouse pads ----
    ["Logitech", "Logitech G240 Cloth Gaming Mouse Pad", 190, "Cloth gaming mouse pad with a low-friction surface."],
    ["Logitech", "Logitech Desk Mat Studio Series", 280, "Large desk mat that covers the keyboard and mouse area."],
    ["Razer", "Razer Goliathus Extended Chroma RGB Mouse Mat", 780, "Extended mouse mat with RGB edge lighting."],
    ["Razer", "Razer Gigantus V2 Large Gaming Mouse Mat", 280, "Soft cloth mouse mat with a non-slip rubber base."],
    ["Corsair", "Corsair MM300 Extended Gaming Mouse Pad", 330, "Anti-fray cloth surface extended mouse pad."],
    ["SteelSeries", "SteelSeries QcK Heavy XXL Mouse Pad", 520, "Thick cloth mouse pad in an extra-large size."],
    ["HyperX", "HyperX Fury S Pro Gaming Mouse Pad Large", 260, "Stitched-edge cloth mouse pad in a large size."],
    ["Redragon", "Redragon P016 Large Gaming Mouse Pad", 120, "Large cloth mouse pad with a non-slip rubber base."],
    ["Redragon", "Redragon P026 Neon Wave Extended Mouse Pad", 220, "Extended mouse pad with colour-changing backlight."],
    ["Havit", "Havit MP830 Extended Gaming Mouse Pad", 110, "Extended mouse pad with stitched edges."],
    ["Generic", "Leather Desk Pad Mouse Mat 80x40cm", 150, "Water-resistant desk mat with a smooth surface for keyboards and mice."],
    // ---- Monitor arms and stands ----
    ["Ergotron", "Ergotron LX Desk Mount Monitor Arm", 2800, "Premium monitor arm with height and tilt adjustment for screens up to 34 inches."],
    ["Amazon Basics", "Amazon Basics Single Monitor Stand Arm", 650, "Single monitor arm with gas-spring adjustment."],
    ["North Bayou", "North Bayou F80 Monitor Desk Mount", 480, "Gas-spring arm for 17 to 30 inch monitors."],
    ["North Bayou", "North Bayou F160 Dual Monitor Arm", 750, "Dual monitor arm holding two 17 to 27 inch screens."],
    ["Fleximounts", "Fleximounts M1 Monitor Desk Mount", 420, "Single monitor desk mount with full-motion adjustment."],
    ["Generic", "Monitor Riser Stand with Drawer", 250, "Wooden desk riser stand that raises a monitor and stores accessories."],
    // ---- Display cables ----
    ["Ugreen", "Ugreen HDMI 2.0 Cable 3m", 85, "4K 60Hz HDMI cable with gold-plated connectors."],
    ["Ugreen", "Ugreen DisplayPort 1.4 Cable 2m", 120, "DisplayPort cable supporting up to 8K at 60Hz."],
    ["Ugreen", "Ugreen HDMI to VGA Adapter with Audio", 130, "Adapter that connects an HDMI source to a VGA display."],
    ["Ugreen", "Ugreen USB-C to HDMI Cable 1.5m", 140, "USB-C to HDMI cable for 4K output from compatible laptops and phones."],
    ["Baseus", "Baseus HDMI 2.1 8K Cable 1m", 130, "HDMI 2.1 cable supporting 8K and 4K 120Hz."],
    ["Belkin", "Belkin Ultra High Speed HDMI 2.1 Cable 2m", 280, "Certified Ultra High Speed HDMI 2.1 cable."],
    ["Amazon Basics", "Amazon Basics HDMI to DVI Adapter Cable", 110, "Cable that links an HDMI source to a DVI display."],
    ["Generic", "VGA Cable Male to Male 5m", 60, "Standard VGA monitor and projector cable."],
    ["Generic", "USB-C to DisplayPort Cable 1.8m", 140, "USB-C to DisplayPort cable for 4K displays."],
    ["Generic", "Mini DisplayPort to HDMI Adapter", 75, "Adapter for connecting Mini DisplayPort devices to HDMI displays."],
    // ---- Cleaning ----
    ["Whoosh", "Whoosh Screen Cleaner Spray Kit", 160, "Streak-free screen cleaner with a microfibre cloth for phones, tablets and laptops."],
    ["Belkin", "Belkin Screen Cleaning Wipes Pack", 90, "Pre-moistened wipes for safely cleaning screens and keyboards."],
    ["Generic", "Laptop and Keyboard Cleaning Kit 7-in-1", 85, "Brush, cloth, spray bottle and tools for cleaning laptops and keyboards."],
    ["Generic", "Compressed Air Duster 400ml", 90, "Canned air for blowing dust from keyboards, fans and ports."],
    ["Generic", "Microfibre Cleaning Cloths Pack of 10", 45, "Lint-free cloths suitable for screens, lenses and glass."],
    // ---- Surge protectors and extension strips ----
    ["APC", "APC SurgeArrest 6-Outlet Surge Protector", 450, "Six-outlet surge protector with a built-in circuit breaker."],
    ["APC", "APC Essential SurgeArrest 5-Outlet with USB Charger", 520, "Five-outlet surge protector with two USB charging ports."],
    ["Belkin", "Belkin 8-Outlet Surge Protector Power Strip", 650, "Eight-outlet surge protector power strip for computers and entertainment systems."],
    ["Tripp Lite", "Tripp Lite 6-Outlet Surge Protector 2m Cord", 420, "Six-outlet surge suppressor with a 2 metre cord."],
    ["Philips", "Philips 4-Way Extension Strip 3m", 160, "Four-socket extension lead with an overload switch and 3 metre cable."],
    ["Philips", "Philips 6-Way Extension Strip 5m", 230, "Six-socket extension lead with a 5 metre cable and individual switch."],
    ["Generic", "Heavy-Duty 5-Way Extension Cord 5m", 150, "Five-socket extension cord with thick cable for appliances and tools."],
    ["Generic", "USB Charging Power Strip with 4 Sockets and 4 USB Ports", 190, "Power strip with four sockets and four USB charging ports."],
    ["Generic", "Wall Plug Travel Adapter Universal", 85, "Travel adapter that fits sockets in most countries."],
    ["Generic", "Cable Management Sleeve Kit", 55, "Flexible cable sleeve and ties for tidying desk cables."]
];


/* ---- data: ict_books ---- */
const ICT_ITEMS = [
    // ---- Routers, mesh and access points ----
    ["TP-Link", "TP-Link Archer AX55 Wi-Fi 6 Router", 650, "Dual-band Wi-Fi 6 router for homes and small offices with gigabit wired ports and easy app setup."],
    ["TP-Link", "TP-Link Archer AX23 Wi-Fi 6 Router", 480, "Affordable dual-band Wi-Fi 6 router suited to everyday browsing, streaming and video calls."],
    ["TP-Link", "TP-Link Archer AX73 Wi-Fi 6 Router", 980, "Higher-end Wi-Fi 6 router for busy households with many connected devices."],
    ["TP-Link", "TP-Link Archer C6 AC1200 Router", 280, "Dual-band AC1200 router for reliable home internet at a low price."],
    ["TP-Link", "TP-Link Archer C80 AC1900 Router", 420, "Dual-band AC1900 Wi-Fi router with strong coverage for medium-sized homes."],
    ["TP-Link", "TP-Link TL-WR841N 300Mbps Router", 150, "Entry-level wireless router for small spaces and basic internet sharing."],
    ["TP-Link", "TP-Link Deco XE75 Mesh Wi-Fi 6E (2-Pack)", 2200, "Whole-home tri-band Wi-Fi 6E mesh system that removes dead spots."],
    ["TP-Link", "TP-Link Deco M4 Mesh Wi-Fi (2-Pack)", 780, "Easy whole-home mesh Wi-Fi system managed from a phone app."],
    ["TP-Link", "TP-Link Deco X20 Mesh Wi-Fi 6 (2-Pack)", 1250, "Wi-Fi 6 mesh system for seamless coverage across larger homes."],
    ["TP-Link", "TP-Link EAP225 Ceiling Access Point", 650, "Ceiling-mount dual-band access point for offices, shops and hotels."],
    ["TP-Link", "TP-Link TL-WA850RE Wi-Fi Range Extender", 140, "Plug-in range extender that boosts an existing Wi-Fi signal."],
    ["TP-Link", "TP-Link TL-MR100 4G LTE Router", 360, "SIM-card router that shares a 4G mobile data connection over Wi-Fi."],
    ["TP-Link", "TP-Link UE300 USB Gigabit Ethernet Adapter", 110, "USB to gigabit Ethernet adapter for laptops without a network port."],
    ["TP-Link", "TP-Link Archer T3U USB Wi-Fi Adapter", 120, "Dual-band USB Wi-Fi adapter to add or upgrade wireless on a PC."],
    ["Tenda", "Tenda AC10 AC1200 Gigabit Router", 280, "Dual-band gigabit router with good value for homes and small offices."],
    ["Tenda", "Tenda AX3 Wi-Fi 6 Router", 360, "Wi-Fi 6 router for faster speeds and better handling of many devices."],
    ["Tenda", "Tenda F3 300Mbps Wireless Router", 120, "Budget wireless router for basic home internet use."],
    ["Tenda", "Tenda Nova MW6 Mesh Wi-Fi (3-Pack)", 1150, "Whole-home mesh Wi-Fi kit for wide coverage and easy setup."],
    ["Tenda", "Tenda A9 Wi-Fi Range Extender", 130, "Compact extender that expands your wireless coverage."],
    ["Mercusys", "Mercusys MR30G AC1200 Router", 230, "Dual-band gigabit router with simple setup for everyday use."],
    ["Mercusys", "Mercusys MW305R 300Mbps Router", 120, "Entry-level wireless router for small homes."],
    ["Mercusys", "Mercusys Halo H30G Mesh Wi-Fi (3-Pack)", 1050, "Mesh Wi-Fi system designed to cover the whole home."],
    ["Huawei", "Huawei B311 4G LTE Router", 320, "Plug-and-play SIM router that shares mobile data over Wi-Fi."],
    ["Huawei", "Huawei B535 4G+ CPE 3 Pro Router", 820, "4G+ router with gigabit ports for faster mobile broadband sharing."],
    ["Huawei", "Huawei E5576 Pocket Wi-Fi Mobile Hotspot", 350, "Portable pocket hotspot that turns a SIM into Wi-Fi on the go."],
    ["Ubiquiti", "Ubiquiti UniFi U6 Lite Access Point", 1050, "Professional Wi-Fi 6 ceiling access point managed through UniFi."],
    ["Ubiquiti", "Ubiquiti UniFi U6+ Access Point", 1250, "Wi-Fi 6 access point for offices needing reliable managed wireless."],
    ["Ubiquiti", "Ubiquiti UniFi Dream Machine", 2350, "All-in-one UniFi gateway, switch and access point for small networks."],
    ["Ubiquiti", "Ubiquiti NanoStation 5AC Loco", 780, "Outdoor 5GHz CPE for point-to-point and point-to-multipoint links."],
    ["MikroTik", "MikroTik hAP ax3 Router", 1100, "Wi-Fi 6 router for advanced network setups with RouterOS."],
    ["MikroTik", "MikroTik hEX RB750Gr3 Router", 520, "Five-port gigabit router with RouterOS for small business networks."],
    ["MikroTik", "MikroTik RB951Ui-2HnD Router", 400, "Compact wireless router with PoE out ports for small networks."],
    ["Netgear", "Netgear Nighthawk RAX30 Wi-Fi 6 Router", 1450, "Dual-band Wi-Fi 6 router built for fast speeds and many devices."],
    ["Netgear", "Netgear R6700 AC1750 Router", 700, "Dual-band AC1750 router for reliable home coverage."],
    ["Netgear", "Netgear Orbi RBK352 Mesh Wi-Fi (2-Pack)", 2100, "Mesh Wi-Fi system for consistent coverage through larger homes."],
    ["D-Link", "D-Link DIR-615 N300 Router", 160, "Basic wireless-N router for simple home internet sharing."],
    ["D-Link", "D-Link DIR-842 AC1200 Router", 380, "Dual-band gigabit router with strong everyday performance."],
    ["D-Link", "D-Link DAP-2610 Ceiling Access Point", 780, "Dual-band access point for business and hospitality networks."],

    // ---- Switches ----
    ["TP-Link", "TP-Link TL-SG105 5-Port Gigabit Switch", 110, "Plug-and-play unmanaged gigabit switch for small desks and offices."],
    ["TP-Link", "TP-Link TL-SG108 8-Port Gigabit Switch", 160, "Eight-port unmanaged gigabit switch for expanding a wired network."],
    ["TP-Link", "TP-Link TL-SG116 16-Port Gigabit Switch", 360, "Sixteen-port unmanaged gigabit switch for offices and labs."],
    ["TP-Link", "TP-Link TL-SG1024D 24-Port Gigabit Rackmount Switch", 950, "Rack-mountable 24-port unmanaged gigabit switch."],
    ["TP-Link", "TP-Link TL-SG108PE 8-Port PoE Easy Smart Switch", 520, "Easy Smart switch with PoE ports for powering cameras and access points."],
    ["TP-Link", "TP-Link TL-SF1008D 8-Port Fast Ethernet Switch", 90, "Low-cost 10/100 switch for basic wired connections."],
    ["Tenda", "Tenda TEG1016D 16-Port Gigabit Switch", 380, "Sixteen-port gigabit switch for small business networks."],
    ["Tenda", "Tenda SG108 8-Port Gigabit Switch", 140, "Eight-port gigabit desktop switch."],
    ["Netgear", "Netgear GS308 8-Port Gigabit Switch", 220, "Compact metal gigabit switch with simple plug-and-play use."],
    ["Netgear", "Netgear GS324 24-Port Gigabit Switch", 1050, "Rackmount 24-port gigabit switch for offices."],
    ["D-Link", "D-Link DGS-1016A 16-Port Gigabit Switch", 480, "Sixteen-port unmanaged gigabit switch."],
    ["Ubiquiti", "Ubiquiti UniFi Switch Lite 8 PoE", 1150, "Managed 8-port PoE switch for UniFi networks."],
    ["Cisco", "Cisco CBS110-24T 24-Port Gigabit Switch", 1750, "Unmanaged 24-port gigabit switch from Cisco Business."],
    ["Cisco", "Cisco CBS250-24T-4G Smart Switch", 3300, "Smart managed 24-port gigabit switch for small business networks."],
    ["MikroTik", "MikroTik CSS326-24G-2S+RM Switch", 1500, "24-port gigabit managed switch with SFP+ uplinks for racks."],

    // ---- Cabling, racks and network tools ----
    ["Generic", "Cat6 UTP Network Cable 305m Box", 780, "Full box of Cat6 UTP cable for office and building wiring."],
    ["Generic", "Cat5e UTP Network Cable 305m Box", 520, "Box of Cat5e cable for basic structured cabling."],
    ["Generic", "Cat6 Patch Cable 1m", 20, "Moulded Cat6 patch lead for connecting devices to switches and routers."],
    ["Generic", "Cat6 Patch Cable 3m", 35, "Three-metre Cat6 patch lead."],
    ["Generic", "Cat6 Patch Cable 5m", 50, "Five-metre Cat6 patch lead."],
    ["Generic", "Cat6 Patch Cable 10m", 85, "Ten-metre Cat6 patch lead."],
    ["Generic", "RJ45 Cat6 Connectors (100-Pack)", 95, "Pack of 100 RJ45 plugs for terminating Cat6 cable."],
    ["Generic", "RJ45 Crimping and Network Tester Kit", 180, "Crimping tool, cable tester and accessories for network cabling."],
    ["Generic", "Network Cable Tester LAN Tool", 85, "Handheld tester that checks RJ45 and RJ11 cable continuity."],
    ["Generic", "Punch Down Tool for Keystone Jacks", 70, "Punch-down tool for terminating network cable on patch panels."],
    ["Generic", "Cat6 Keystone Jacks (10-Pack)", 90, "Pack of ten Cat6 keystone jacks for wall plates and patch panels."],
    ["Generic", "24-Port Cat6 Patch Panel", 260, "Rack-mount patch panel for neat network cable termination."],
    ["Generic", "12-Port Cat6 Patch Panel", 160, "Compact 12-port patch panel."],
    ["Generic", "6U Wall-Mount Network Cabinet", 1250, "Lockable wall cabinet for switches and patch panels."],
    ["Generic", "9U Wall-Mount Network Cabinet", 1650, "Nine-unit wall cabinet with a glass door for network gear."],
    ["Generic", "12U Floor-Standing Server Rack", 2900, "Floor-standing 19-inch rack for servers and networking equipment."],
    ["Generic", "Rack Mount Power Distribution Unit 8-Way", 380, "8-outlet rack PDU for powering equipment in a cabinet."],
    ["Generic", "1U Rack Cable Management Panel", 90, "Cable organiser for tidy rack wiring."],
    ["Generic", "SFP Gigabit Fibre Transceiver Module", 150, "SFP module for gigabit fibre links on compatible switches."],
    ["Generic", "Fibre Optic Patch Cord LC-LC 3m", 70, "Duplex LC-LC fibre patch cord."],
    ["Generic", "Wall Plate Dual Port RJ45", 35, "Dual-port wall plate for network sockets."],
    ["Generic", "Network Cable Clips 100-Pack", 30, "Clips for fixing round network cable to walls."],
    ["Generic", "Velcro Cable Ties Roll", 35, "Reusable hook-and-loop cable tie roll."],
    ["Generic", "HDMI Cable 2m", 45, "HDMI cable for TVs, projectors and monitors."],
    ["Generic", "HDMI Cable 5m", 85, "Five-metre HDMI cable for projectors and large rooms."],
    ["Generic", "VGA Cable 1.8m", 40, "VGA cable for older monitors and projectors."],
    ["Generic", "DisplayPort Cable 1.8m", 75, "DisplayPort cable for monitors and graphics cards."],
    ["Generic", "USB 3.0 Extension Cable 3m", 60, "Extension cable for USB 3.0 devices."],
    ["Generic", "USB-C to HDMI Adapter", 110, "Adapter that outputs video from a USB-C device to HDMI."],

    // ---- UPS, inverters and stabilizers ----
    ["APC", "APC Back-UPS BX650LI-MS 650VA UPS", 520, "Entry-level UPS that keeps a computer running through short power cuts."],
    ["APC", "APC Back-UPS BX1100LI-MS 1100VA UPS", 950, "Mid-size UPS for desktops and small network equipment."],
    ["APC", "APC Back-UPS Pro BR1500G-GR 1500VA UPS", 2200, "Higher-capacity UPS with automatic voltage regulation for workstations."],
    ["APC", "APC Easy UPS SMV1500CAI 1500VA UPS", 2650, "Line-interactive UPS for offices and network rooms."],
    ["APC", "APC Smart-UPS SMC1500I 1500VA UPS", 5600, "Smart-UPS with line-interactive protection for servers and network gear."],
    ["APC", "APC Rack PDU Basic 8-Outlet", 1250, "Rack-mount power distribution unit for equipment cabinets."],
    ["Mecer", "Mecer ME-650-VU 650VA UPS", 460, "Budget UPS for desktop computers and routers."],
    ["Mecer", "Mecer ME-1000-VU 1000VA UPS", 780, "Mid-range UPS for desktops and small offices."],
    ["Mecer", "Mecer ME-2000-VU 2000VA UPS", 1850, "Higher-capacity UPS for workstations and small servers."],
    ["Mecer", "Mecer Inverter 1kVA 12V", 1650, "Inverter for backup power with a connected battery."],
    ["Mecer", "Mecer Inverter 3kVA 24V", 3600, "Larger inverter for homes and small businesses."],
    ["Eaton", "Eaton 5E 850i USB 850VA UPS", 780, "Line-interactive UPS with USB monitoring for PCs."],
    ["Eaton", "Eaton 5E 1500i USB 1500VA UPS", 1750, "1500VA UPS for workstations and network equipment."],
    ["Eaton", "Eaton 5S 1500i 1500VA UPS", 2450, "Line-interactive UPS with automatic voltage regulation."],
    ["CyberPower", "CyberPower UT650EG 650VA UPS", 480, "Compact UPS for a PC and router."],
    ["CyberPower", "CyberPower CP1500EPFCLCD 1500VA UPS", 2300, "1500VA UPS with LCD status display."],
    ["Generic", "Automatic Voltage Stabilizer 1000VA", 420, "Stabilizer that evens out unstable mains voltage for appliances."],
    ["Generic", "Automatic Voltage Stabilizer 5000VA", 1350, "Wall-mount stabilizer for larger loads."],
    ["Generic", "12V 100Ah Deep Cycle Solar Battery", 1650, "Deep-cycle battery for inverter and solar setups."],
    ["Generic", "6-Way Surge Protector Extension", 160, "Surge-protected power strip for computers and electronics."],

    // ---- Printers, copiers and scanners ----
    ["HP", "HP LaserJet Pro M404dn Printer", 2700, "Fast monochrome laser printer with automatic double-sided printing."],
    ["HP", "HP LaserJet Pro M404dw Printer", 2950, "Monochrome laser printer with duplex and wireless printing."],
    ["HP", "HP LaserJet M141w Multifunction Printer", 1250, "Compact wireless mono laser print, scan and copy machine."],
    ["HP", "HP LaserJet Pro MFP M428fdw", 4400, "Mono laser multifunction printer with fax, duplex and wireless."],
    ["HP", "HP Color LaserJet Pro M454dw", 4800, "Colour laser printer with duplex and wireless printing."],
    ["HP", "HP Smart Tank 515 Wireless All-in-One", 1950, "Refillable ink tank all-in-one printer for low-cost printing."],
    ["HP", "HP Smart Tank 720 Wireless All-in-One", 2650, "Ink tank all-in-one with automatic duplex printing."],
    ["HP", "HP DeskJet 2710 All-in-One Printer", 700, "Compact wireless inkjet all-in-one for home use."],
    ["HP", "HP OfficeJet Pro 9010 All-in-One Printer", 2400, "Inkjet all-in-one for small office printing, scanning and copying."],
    ["HP", "HP ScanJet Pro 2500 f1 Flatbed Scanner", 3600, "Flatbed scanner with a document feeder for office scanning."],
    ["Canon", "Canon PIXMA G2420 Ink Tank Printer", 1250, "Refillable ink tank all-in-one for low-cost printing."],
    ["Canon", "Canon PIXMA G3430 Ink Tank Printer", 1500, "Wireless ink tank all-in-one with a very low cost per page."],
    ["Canon", "Canon PIXMA G4410 Ink Tank All-in-One", 1900, "Ink tank all-in-one with fax and automatic document feeder."],
    ["Canon", "Canon PIXMA TS3340 Inkjet Printer", 650, "Compact wireless inkjet all-in-one for home use."],
    ["Canon", "Canon imageCLASS MF3010 Laser Printer", 1550, "Compact mono laser printer, scanner and copier."],
    ["Canon", "Canon imageCLASS LBP6030 Laser Printer", 1100, "Compact monochrome laser printer for everyday documents."],
    ["Canon", "Canon imageCLASS MF445dw Laser Printer", 4300, "Mono laser multifunction printer with duplex and wireless."],
    ["Canon", "Canon imageRUNNER 2224N Photocopier", 11500, "Office multifunction copier for medium-volume print, copy and scan."],
    ["Epson", "Epson EcoTank L3250 Printer", 1650, "Wireless ink tank all-in-one with high page yields."],
    ["Epson", "Epson EcoTank L3210 Printer", 1400, "Ink tank all-in-one for low-cost home and office printing."],
    ["Epson", "Epson EcoTank L5290 Printer", 2650, "Ink tank all-in-one with fax, wireless and automatic document feeder."],
    ["Epson", "Epson EcoTank L121 Printer", 1100, "Single-function ink tank printer for text and graphics."],
    ["Epson", "Epson L805 Photo Printer", 2500, "Six-colour ink tank photo printer for high-quality prints."],
    ["Epson", "Epson L1800 A3 Photo Printer", 5800, "A3 ink tank photo printer for large prints."],
    ["Epson", "Epson WorkForce Pro WF-C5790", 5200, "Business inkjet all-in-one with duplex and a document feeder."],
    ["Brother", "Brother HL-L2350DW Laser Printer", 1400, "Compact wireless monochrome laser printer."],
    ["Brother", "Brother HL-L2375DW Laser Printer", 1650, "Mono laser printer with duplex and wireless printing."],
    ["Brother", "Brother DCP-L2540DW Multifunction Printer", 2350, "Mono laser print, scan and copy machine with wireless."],
    ["Brother", "Brother DCP-T520W Ink Tank Printer", 1750, "Ink tank all-in-one printer, scanner and copier."],
    ["Brother", "Brother MFC-L2750DW Multifunction Printer", 3300, "Mono laser multifunction printer with fax and duplex."],
    ["Xerox", "Xerox B210 Mono Laser Printer", 1450, "Wireless mono laser printer for small offices."],
    ["Xerox", "Xerox B225 Multifunction Printer", 2300, "Compact mono laser multifunction with print, scan and copy."],
    ["Kyocera", "Kyocera ECOSYS P2040dw Laser Printer", 2700, "Mono laser printer with duplex and wireless printing and low running costs."],
    ["Kyocera", "Kyocera ECOSYS M2540dn Multifunction Printer", 4600, "Mono laser multifunction printer for busy offices."],
    ["Ricoh", "Ricoh SP 330SN Mono Laser Printer", 1850, "Monochrome laser printer with network connectivity."],
    ["Ricoh", "Ricoh MP 2014 Photocopier", 9800, "Compact office photocopier for print, copy and scan."],

    // ---- Ink and toner ----
    ["HP", "HP 85A (CE285A) Black Toner Cartridge", 280, "Original-type black toner cartridge for compatible HP LaserJet printers."],
    ["HP", "HP 78A (CE278A) Black Toner Cartridge", 290, "Black toner cartridge for compatible HP LaserJet printers."],
    ["HP", "HP 12A (Q2612A) Black Toner Cartridge", 260, "Black toner cartridge for compatible HP LaserJet printers."],
    ["HP", "HP 26A (CF226A) Black Toner Cartridge", 420, "Black toner cartridge for compatible HP LaserJet Pro printers."],
    ["HP", "HP 17A (CF217A) Black Toner Cartridge", 330, "Black toner cartridge for compatible HP LaserJet Pro printers."],
    ["HP", "HP 305A Black Toner Cartridge (CE410A)", 520, "Black toner cartridge for compatible HP colour LaserJet printers."],
    ["HP", "HP 305A Cyan Toner Cartridge (CE411A)", 560, "Cyan toner cartridge for compatible HP colour LaserJet printers."],
    ["HP", "HP 305A Magenta Toner Cartridge (CE413A)", 560, "Magenta toner cartridge for compatible HP colour LaserJet printers."],
    ["HP", "HP 305A Yellow Toner Cartridge (CE412A)", 560, "Yellow toner cartridge for compatible HP colour LaserJet printers."],
    ["HP", "HP 650 Black Ink Cartridge", 190, "Black ink cartridge for compatible HP DeskJet Ink Advantage printers."],
    ["HP", "HP 678 Tri-Color Ink Cartridge", 210, "Tri-colour ink cartridge for compatible HP DeskJet printers."],
    ["Canon", "Canon 303 Black Toner Cartridge", 300, "Black toner cartridge for compatible Canon laser printers."],
    ["Canon", "Canon 337 Black Toner Cartridge", 340, "Black toner cartridge for compatible Canon imageCLASS printers."],
    ["Canon", "Canon 725 Black Toner Cartridge", 280, "Black toner cartridge for compatible Canon LBP printers."],
    ["Canon", "Canon GI-490 Black Ink Bottle", 85, "Black refill ink bottle for Canon PIXMA G-series ink tank printers."],
    ["Canon", "Canon GI-490 Cyan Ink Bottle", 85, "Cyan refill ink bottle for Canon PIXMA G-series ink tank printers."],
    ["Canon", "Canon GI-490 Magenta Ink Bottle", 85, "Magenta refill ink bottle for Canon PIXMA G-series ink tank printers."],
    ["Canon", "Canon GI-490 Yellow Ink Bottle", 85, "Yellow refill ink bottle for Canon PIXMA G-series ink tank printers."],
    ["Epson", "Epson 003 Black Ink Bottle", 90, "Black refill ink bottle for Epson EcoTank printers."],
    ["Epson", "Epson 003 Cyan Ink Bottle", 90, "Cyan refill ink bottle for Epson EcoTank printers."],
    ["Epson", "Epson 003 Magenta Ink Bottle", 90, "Magenta refill ink bottle for Epson EcoTank printers."],
    ["Epson", "Epson 003 Yellow Ink Bottle", 90, "Yellow refill ink bottle for Epson EcoTank printers."],
    ["Epson", "Epson 664 Black Ink Bottle", 80, "Black refill ink bottle for Epson EcoTank L-series printers."],
    ["Brother", "Brother TN-2350 Black Toner Cartridge", 340, "High-yield black toner for compatible Brother laser printers."],
    ["Brother", "Brother TN-1050 Black Toner Cartridge", 260, "Black toner cartridge for compatible Brother laser printers."],
    ["Brother", "Brother DR-2325 Drum Unit", 480, "Replacement drum unit for compatible Brother laser printers."],
    ["Brother", "Brother BT-D60BK Black Ink Bottle", 90, "Black refill ink bottle for Brother ink tank printers."],
    ["Xerox", "Xerox 106R02777 Black Toner Cartridge", 360, "Black toner cartridge for compatible Xerox WorkCentre and Phaser printers."],
    ["Kyocera", "Kyocera TK-1170 Black Toner Kit", 520, "Black toner kit for compatible Kyocera ECOSYS printers."],
    ["Generic", "A4 Copy Paper 80gsm Ream (500 Sheets)", 55, "A4 copier paper for everyday printing and copying."],
    ["Generic", "A4 Copy Paper 80gsm Box (5 Reams)", 255, "Box of five reams of A4 copier paper."],

    // ---- Monitors ----
    ["Dell", "Dell P2425H 24-inch Monitor", 1400, "24-inch Full HD IPS monitor with a height-adjustable stand."],
    ["Dell", "Dell S2425H 24-inch Monitor", 1250, "24-inch Full HD monitor with built-in speakers."],
    ["Dell", "Dell P2723QE 27-inch 4K USB-C Monitor", 3900, "27-inch 4K monitor with USB-C connectivity for laptops."],
    ["Dell", "Dell E2423HN 24-inch Monitor", 950, "24-inch Full HD monitor for everyday office work."],
    ["LG", "LG 24MR400 24-inch IPS Monitor", 1050, "24-inch Full HD IPS monitor with a 100Hz refresh rate."],
    ["LG", "LG 27MP400 27-inch IPS Monitor", 1350, "27-inch Full HD IPS monitor for work and entertainment."],
    ["LG", "LG UltraGear 27GP850-B 27-inch Monitor", 3100, "27-inch QHD Nano IPS gaming monitor with a fast refresh rate."],
    ["LG", "LG UltraWide 29WQ600 29-inch Monitor", 1950, "29-inch ultrawide monitor for multitasking."],
    ["Samsung", "Samsung S24C310 24-inch Monitor", 1000, "24-inch Full HD monitor for office and home use."],
    ["Samsung", "Samsung Odyssey G5 27-inch Curved Monitor", 2300, "27-inch QHD 144Hz curved gaming monitor."],
    ["Samsung", "Samsung ViewFinity S6 27-inch Monitor", 2400, "27-inch QHD monitor for productivity and creative work."],
    ["Samsung", "Samsung T350 22-inch Monitor", 750, "22-inch Full HD monitor for basic office use."],
    ["HP", "HP P24h G5 24-inch Monitor", 1300, "24-inch Full HD IPS monitor for business use."],
    ["HP", "HP M27ha 27-inch Monitor", 1850, "27-inch Full HD IPS monitor with built-in audio."],
    ["HP", "HP V20 20-inch Monitor", 650, "20-inch monitor for basic computing tasks."],
    ["Acer", "Acer SB241Y 24-inch IPS Monitor", 950, "24-inch Full HD IPS monitor with a thin frame."],
    ["Acer", "Acer Nitro VG240Y 24-inch Gaming Monitor", 1250, "24-inch IPS gaming monitor with a high refresh rate."],
    ["Acer", "Acer Predator XB273K 27-inch Monitor", 5800, "27-inch 4K gaming monitor for high-end graphics cards."],
    ["AOC", "AOC 24B2XH 24-inch IPS Monitor", 880, "24-inch Full HD IPS monitor with a borderless design."],
    ["AOC", "AOC C24G1 24-inch Curved Gaming Monitor", 1350, "24-inch curved gaming monitor with a fast refresh rate."],
    ["AOC", "AOC 27G2 27-inch Gaming Monitor", 1750, "27-inch IPS gaming monitor with a 144Hz refresh rate."],
    ["ViewSonic", "ViewSonic VA2432-H 24-inch Monitor", 920, "24-inch Full HD IPS monitor for work and home."],
    ["ViewSonic", "ViewSonic VX2758-2KP-MHD 27-inch Monitor", 2100, "27-inch QHD gaming monitor with a fast refresh rate."],
    ["BenQ", "BenQ GW2480 24-inch Eye-Care Monitor", 1150, "24-inch IPS monitor designed for comfortable viewing."],
    ["BenQ", "BenQ PD2705Q 27-inch Designer Monitor", 4200, "27-inch QHD monitor for designers and creators."],
    ["Asus", "Asus VA24EHE 24-inch Monitor", 900, "24-inch Full HD IPS monitor with Adaptive-Sync."],
    ["Asus", "Asus TUF Gaming VG27AQ 27-inch Monitor", 3000, "27-inch QHD gaming monitor with a high refresh rate."],
    ["Asus", "Asus ProArt PA278QV 27-inch Monitor", 3500, "27-inch QHD monitor for colour-accurate design work."],

    // ---- Projectors ----
    ["Epson", "Epson EB-X06 Projector", 3800, "Bright XGA projector for classrooms and presentations."],
    ["Epson", "Epson EB-E01 XGA Projector", 3500, "Entry-level business projector for meeting rooms and schools."],
    ["Epson", "Epson EB-982W WXGA Projector", 7200, "Bright WXGA projector for classrooms and conference rooms."],
    ["BenQ", "BenQ MS535 SVGA Projector", 2900, "Compact projector for business and education."],
    ["BenQ", "BenQ MX560 XGA Projector", 3700, "Bright XGA projector for classrooms."],
    ["ViewSonic", "ViewSonic PA503S SVGA Projector", 2500, "Affordable projector for home and office presentations."],
    ["Optoma", "Optoma X400LVe XGA Projector", 3900, "XGA projector for business and education."],
    ["Acer", "Acer X1228H XGA Projector", 3400, "XGA projector for presentations and home cinema."],
    ["Generic", "Projector Screen 100-inch Tripod Stand", 650, "Portable tripod projection screen."],
    ["Generic", "Projector Ceiling Mount Bracket", 160, "Universal ceiling mount for projectors."],

    // ---- CCTV, NVR and cameras ----
    ["Hikvision", "Hikvision DS-2CE16D0T-IRPF 2MP Bullet Camera", 220, "Analogue 2MP bullet camera with night vision."],
    ["Hikvision", "Hikvision DS-2CD1043G0-I 4MP IP Bullet Camera", 480, "4MP network bullet camera with night vision."],
    ["Hikvision", "Hikvision DS-2CD2143G2-I 4MP AcuSense Camera", 850, "4MP network camera with smart detection."],
    ["Hikvision", "Hikvision DS-2CE56D0T-IRPF 2MP Dome Camera", 210, "Analogue 2MP dome camera for indoor use."],
    ["Hikvision", "Hikvision DS-7208HQHI-K1 8-Channel DVR", 780, "8-channel DVR for analogue and HD-TVI cameras."],
    ["Hikvision", "Hikvision DS-7108NI-Q1 8-Channel NVR", 650, "8-channel network video recorder for IP cameras."],
    ["Hikvision", "Hikvision DS-7616NI-K2 16-Channel NVR", 1250, "16-channel network video recorder with two drive bays."],
    ["Hikvision", "Hikvision 4-Channel CCTV Kit with 4 Cameras", 1750, "Complete CCTV system with a recorder and four cameras."],
    ["Hikvision", "Hikvision 8-Channel CCTV Kit with 4 Cameras", 2400, "CCTV system with an 8-channel recorder and four cameras."],
    ["Hikvision", "Hikvision 8-Channel CCTV Kit with 8 Cameras", 3600, "CCTV system with an 8-channel recorder and eight cameras."],
    ["Dahua", "Dahua IPC-HFW1230S1-S5 2MP Bullet Camera", 360, "2MP network bullet camera with night vision."],
    ["Dahua", "Dahua IPC-HDW1230T1-S5 2MP Dome Camera", 380, "2MP network dome camera for indoor and outdoor use."],
    ["Dahua", "Dahua HAC-HFW1200RP 2MP HDCVI Bullet Camera", 210, "2MP HDCVI analogue bullet camera."],
    ["Dahua", "Dahua XVR4108HS-I 8-Channel DVR", 850, "8-channel penta-brid DVR for HD analogue and IP cameras."],
    ["Dahua", "Dahua NVR2108HS-S3 8-Channel NVR", 600, "8-channel network video recorder."],
    ["Dahua", "Dahua 4-Channel CCTV Kit with 4 Cameras", 1650, "Complete Dahua CCTV system with four cameras."],
    ["Reolink", "Reolink RLC-510A 5MP PoE Camera", 650, "5MP PoE camera with person and vehicle detection."],
    ["Reolink", "Reolink RLC-810A 4K PoE Camera", 880, "4K PoE security camera with smart detection."],
    ["Reolink", "Reolink Argus 3 Pro Wireless Camera", 1100, "Battery-powered wireless security camera with colour night vision."],
    ["Reolink", "Reolink RLN8-410 8-Channel PoE NVR", 1150, "8-channel PoE NVR for Reolink cameras."],
    ["Imou", "Imou Ranger 2 1080p Wi-Fi Camera", 280, "Indoor pan-and-tilt Wi-Fi camera with two-way talk."],
    ["Imou", "Imou Bullet 2C 2MP Wi-Fi Camera", 310, "Outdoor Wi-Fi bullet camera with night vision."],
    ["Imou", "Imou Cue 2 1080p Wi-Fi Camera", 240, "Compact indoor Wi-Fi camera for homes."],
    ["Imou", "Imou Cell 2 Battery Wi-Fi Camera", 520, "Wire-free battery camera for easy installation."],
    ["Generic", "CCTV Power Supply 12V 10A 8-Channel", 180, "Centralised power supply box for CCTV cameras."],
    ["Generic", "BNC Video Balun Pair", 55, "Pair of baluns for sending video over network cable."],
    ["Generic", "CCTV Cable 100m Roll", 380, "Roll of combined video and power cable for CCTV."],

    // ---- POS hardware ----
    ["Xprinter", "Xprinter XP-80C 80mm Thermal Receipt Printer", 780, "Reliable receipt printer for point-of-sale systems."],
    ["Xprinter", "Xprinter XP-58IIH 58mm Thermal Receipt Printer", 520, "Compact 58mm thermal receipt printer."],
    ["Xprinter", "Xprinter XP-365B Thermal Label Printer", 850, "Thermal label printer for barcode and shipping labels."],
    ["Epson", "Epson TM-T20III Thermal Receipt Printer", 1650, "Dependable thermal receipt printer for retail and restaurants."],
    ["Zebra", "Zebra DS2208 Barcode Scanner", 650, "Handheld 2D barcode scanner for shops and warehouses."],
    ["Zebra", "Zebra GK420t Thermal Label Printer", 2350, "Desktop thermal transfer label printer."],
    ["Honeywell", "Honeywell Voyager 1200g Barcode Scanner", 780, "Handheld laser barcode scanner for retail counters."],
    ["Honeywell", "Honeywell Xenon 1900 Barcode Scanner", 1250, "Area-imaging barcode scanner for retail and healthcare."],
    ["Generic", "Wireless Barcode Scanner 2D", 420, "Cordless 2D barcode scanner for stock and sales."],
    ["Generic", "Cash Drawer 5-Bill 8-Coin", 520, "Metal cash drawer that connects to a receipt printer."],
    ["Generic", "Thermal Receipt Paper Roll 80mm (10 Rolls)", 120, "Ten rolls of 80mm thermal paper for receipt printers."],
    ["Generic", "Thermal Receipt Paper Roll 58mm (10 Rolls)", 90, "Ten rolls of 58mm thermal paper."],
    ["Generic", "POS Customer Display Pole", 480, "Customer-facing pole display for sales terminals."],
    ["Generic", "15-inch Touchscreen POS Terminal", 2900, "All-in-one touchscreen terminal for retail point of sale."],
    ["Samsung", "Samsung Galaxy Tab A9+ POS Tablet", 2400, "Android tablet suited to mobile point-of-sale applications."],
    ["Lenovo", "Lenovo Tab M10 POS Tablet", 1650, "10-inch Android tablet for mobile point-of-sale and inventory apps."],

    // ---- Storage: external drives, SSDs, NAS ----
    ["Western Digital", "WD My Passport 1TB Portable Hard Drive", 520, "Portable hard drive with password protection and automatic backup."],
    ["Western Digital", "WD My Passport 2TB Portable Hard Drive", 750, "2TB portable hard drive for photos, videos and backups."],
    ["Western Digital", "WD My Passport 4TB Portable Hard Drive", 1250, "4TB portable hard drive for large collections and backups."],
    ["Western Digital", "WD Elements 2TB Portable Hard Drive", 680, "Simple plug-and-play portable hard drive."],
    ["Western Digital", "WD Elements 5TB Desktop Hard Drive", 1550, "Desktop external hard drive for large backups."],
    ["Western Digital", "WD Blue 1TB Internal Hard Drive", 420, "3.5-inch internal hard drive for desktop PCs."],
    ["Western Digital", "WD Blue SN580 1TB NVMe SSD", 520, "NVMe SSD upgrade for faster boot and load times."],
    ["Western Digital", "WD Blue SA510 500GB SATA SSD", 330, "2.5-inch SATA SSD to speed up older laptops and PCs."],
    ["Western Digital", "WD Red Plus 4TB NAS Hard Drive", 1250, "Hard drive designed for NAS systems that run all day."],
    ["Western Digital", "WD Purple 2TB Surveillance Hard Drive", 780, "Hard drive built for 24/7 CCTV recording."],
    ["Seagate", "Seagate Expansion 2TB Portable Hard Drive", 650, "Portable USB hard drive for everyday backups."],
    ["Seagate", "Seagate Expansion 4TB Hard Drive", 1350, "Large-capacity external hard drive."],
    ["Seagate", "Seagate One Touch 2TB Portable Hard Drive", 720, "Portable drive with backup software and password protection."],
    ["Seagate", "Seagate BarraCuda 2TB Internal Hard Drive", 560, "3.5-inch internal hard drive for desktop PCs."],
    ["Seagate", "Seagate SkyHawk 2TB Surveillance Hard Drive", 760, "Hard drive designed for CCTV recorders."],
    ["Seagate", "Seagate IronWolf 4TB NAS Hard Drive", 1350, "Hard drive designed for NAS use."],
    ["Samsung", "Samsung T7 Portable SSD 500GB", 700, "Fast, pocket-sized external SSD."],
    ["Samsung", "Samsung T7 Portable SSD 1TB", 1100, "1TB pocket-sized external SSD."],
    ["Samsung", "Samsung T7 Shield 2TB Portable SSD", 1950, "Rugged external SSD for photographers and creators."],
    ["Samsung", "Samsung 870 EVO 500GB SATA SSD", 480, "Reliable 2.5-inch SATA SSD."],
    ["Samsung", "Samsung 980 1TB NVMe SSD", 750, "Internal NVMe SSD for laptops and desktops."],
    ["Samsung", "Samsung 990 PRO 1TB NVMe SSD", 1250, "High-performance PCIe 4.0 NVMe SSD."],
    ["Crucial", "Crucial P3 1TB NVMe SSD", 480, "Internal NVMe SSD to speed up any compatible laptop or PC."],
    ["Crucial", "Crucial P3 Plus 1TB NVMe SSD", 620, "PCIe 4.0 NVMe SSD for faster load times."],
    ["Crucial", "Crucial MX500 500GB SATA SSD", 380, "2.5-inch SATA SSD for older laptops and desktops."],
    ["Crucial", "Crucial X6 1TB Portable SSD", 900, "Pocket-sized external SSD for everyday backups."],
    ["Crucial", "Crucial 16GB DDR4 3200MHz Laptop RAM", 420, "16GB DDR4 SO-DIMM memory upgrade for laptops."],
    ["Kingston", "Kingston NV2 500GB NVMe SSD", 300, "Affordable NVMe SSD upgrade."],
    ["Kingston", "Kingston NV2 1TB NVMe SSD", 480, "1TB NVMe SSD for laptops and desktops."],
    ["Kingston", "Kingston A400 480GB SATA SSD", 280, "SATA SSD that breathes new life into older computers."],
    ["Kingston", "Kingston Fury Beast 16GB DDR4 3200MHz RAM", 450, "16GB DDR4 desktop memory module."],
    ["Kingston", "Kingston DataTraveler 64GB USB Flash Drive", 85, "Portable USB flash drive for files and documents."],
    ["Synology", "Synology DiskStation DS224+ NAS", 4800, "Two-bay network storage server for files, backups and media."],
    ["Synology", "Synology DiskStation DS423 NAS", 5800, "Four-bay NAS for shared storage and backups."],
    ["Synology", "Synology DiskStation DS124 NAS", 2400, "Single-bay NAS for personal backup and file sharing."],
    ["QNAP", "QNAP TS-233 2-Bay NAS", 3300, "Two-bay NAS for home and small office file storage."],
    ["QNAP", "QNAP TS-464 4-Bay NAS", 7800, "Four-bay NAS for demanding small business storage."],
    ["Generic", "USB 3.0 2.5-inch Hard Drive Enclosure", 85, "Enclosure that turns an internal 2.5-inch drive into a portable drive."],
    ["Generic", "NVMe M.2 SSD External Enclosure", 150, "Enclosure that turns an M.2 NVMe SSD into a portable drive."],

    // ---- Servers-light and other ICT ----
    ["HP", "HP ProLiant MicroServer Gen10 Plus", 8500, "Compact entry-level server for small offices."],
    ["Dell", "Dell PowerEdge T150 Tower Server", 12500, "Entry-level tower server for small businesses."],
    ["Lenovo", "Lenovo ThinkSystem ST50 V2 Tower Server", 9800, "Entry-level tower server for small offices."],
    ["Logitech", "Logitech Rally Bar Mini Video Conferencing System", 9500, "All-in-one video bar for small meeting rooms."],
    ["Logitech", "Logitech C920 HD Pro Webcam", 520, "Full HD webcam for video calls and online classes."],
    ["Jabra", "Jabra Speak 510 Conference Speakerphone", 950, "Portable USB and Bluetooth speakerphone for meetings."],
    ["Cisco", "Cisco SPA504G IP Phone", 780, "Four-line IP desk phone for business voice systems."],
    ["Yealink", "Yealink SIP-T31P IP Phone", 520, "Entry-level SIP desk phone with PoE."],
    ["Zebra", "Zebra TC21 Mobile Computer", 5200, "Rugged Android handheld for stock-taking and field work."],
    ["Generic", "Smart Interactive Whiteboard 86-inch", 18500, "Large touchscreen interactive display for classrooms and meeting rooms."]
];

const BOOK_ITEMS = [
    ["The Pragmatic Programmer", 330, "A classic guide for software developers about practical habits, craftsmanship and staying adaptable throughout a career."],
    ["Clean Code", 320, "Robert C. Martin's well-known book on writing readable, maintainable code and improving its design."],
    ["Introduction to Algorithms (CLRS)", 650, "The standard university textbook covering algorithms and data structures in depth."],
    ["Designing Data-Intensive Applications", 520, "Martin Kleppmann's guide to the ideas behind reliable, scalable and maintainable data systems."],
    ["Python Crash Course", 330, "A hands-on introduction to Python programming that moves from the basics into projects."],
    ["Eloquent JavaScript", 310, "A modern introduction to JavaScript and programming concepts by Marijn Haverbeke."],
    ["Automate the Boring Stuff with Python", 340, "Practical Python for automating everyday computer tasks such as working with files and spreadsheets."],
    ["Head First Design Patterns", 390, "A visual, beginner-friendly introduction to object-oriented design patterns."],
    ["Code: The Hidden Language of Computer Hardware and Software", 330, "Charles Petzold explains how computers work, building up from simple circuits and codes."],
    ["Don't Make Me Think", 300, "Steve Krug's short guide to usable web and app design."],
    ["Refactoring", 480, "Martin Fowler's catalogue of techniques for improving the structure of existing code."],
    ["Code Complete", 520, "Steve McConnell's comprehensive handbook of software construction practices."],
    ["The Mythical Man-Month", 360, "Fred Brooks's essays on the realities of managing large software projects."],
    ["Learning Python", 560, "Mark Lutz's thorough, in-depth guide to the Python language."],
    ["JavaScript: The Good Parts", 300, "Douglas Crockford's focused look at the most reliable features of JavaScript."],
    ["Structure and Interpretation of Computer Programs", 480, "A foundational computer science text on abstraction, recursion and program design."],
    ["Cracking the Coding Interview", 450, "Gayle Laakmann McDowell's guide to preparing for software engineering interviews."],
    ["The Phoenix Project", 330, "A novel that explains DevOps ideas through the story of an IT department in crisis."],
    ["CompTIA A+ Complete Study Guide", 450, "A comprehensive study guide for the CompTIA A+ certification exams."],
    ["CompTIA Network+ Study Guide", 450, "Preparation material for the CompTIA Network+ certification exam."],
    ["CompTIA Security+ Study Guide", 450, "A complete guide to prepare for the CompTIA Security+ certification exam."],
    ["CCNA 200-301 Official Cert Guide", 620, "Cisco's official guide for the CCNA networking certification."],
    ["Computer Networking: A Top-Down Approach", 560, "A widely used university textbook that teaches networking starting from the application layer."],
    ["Operating System Concepts", 580, "A classic textbook covering how operating systems manage processes, memory and storage."],
    ["TCP/IP Illustrated, Volume 1", 560, "W. Richard Stevens's detailed explanation of the TCP/IP protocol suite."],
    ["Network Warrior", 520, "Gary Donahue's practical guide to real-world networking for network engineers."],
    ["The Web Application Hacker's Handbook", 540, "A detailed guide to finding and exploiting security flaws in web applications."],
    ["The Linux Command Line", 330, "William Shotts's beginner-friendly introduction to using the Linux shell."],
    ["Excel 2021 Bible", 480, "A complete reference for Microsoft Excel from the basics to advanced features."],
    ["Atomic Habits", 280, "James Clear's practical framework for building good habits and breaking bad ones."],
    ["Rich Dad Poor Dad", 220, "Robert Kiyosaki's personal finance book about assets, liabilities and financial education."],
    ["The Lean Startup", 290, "Eric Ries explains how to build a business through rapid testing and learning."],
    ["Zero to One", 270, "Peter Thiel's notes on building companies that create something genuinely new."],
    ["Deep Work", 270, "Cal Newport on how to focus without distraction in a noisy world."],
    ["Think and Grow Rich", 210, "Napoleon Hill's classic on success principles and mindset."],
    ["The Psychology of Money", 260, "Morgan Housel's short stories about how people think about money and risk."],
    ["The Intelligent Investor", 360, "Benjamin Graham's classic on value investing and sound investment thinking."],
    ["Good to Great", 340, "Jim Collins studies what lifts some companies from good to lasting greatness."],
    ["The 7 Habits of Highly Effective People", 290, "Stephen Covey's principles for personal and professional effectiveness."],
    ["How to Win Friends and Influence People", 240, "Dale Carnegie's enduring advice on communication and building relationships."],
    ["The Richest Man in Babylon", 190, "George Clason's parables about saving, investing and building wealth."],
    ["Start with Why", 280, "Simon Sinek on how great leaders inspire action by starting with purpose."],
    ["The Total Money Makeover", 270, "Dave Ramsey's step-by-step plan for getting out of debt and building savings."],
    ["Thinking, Fast and Slow", 330, "Daniel Kahneman explains the two systems that drive how we think and decide."],
    ["Sapiens: A Brief History of Humankind", 310, "Yuval Noah Harari's sweeping history of the human species."],
    ["Algorithms to Live By", 310, "How computer science ideas can help with everyday decisions."],
    ["A Brief History of Time", 260, "Stephen Hawking's accessible introduction to cosmology and the nature of the universe."],
    ["Guns, Germs, and Steel", 320, "Jared Diamond's exploration of why human societies developed so differently."],
    ["The Art of Public Speaking", 380, "A practical guide to planning and delivering effective speeches."],
    ["Business Statistics for Contemporary Decision Making", 520, "A college textbook introducing statistics for business decisions."]
];



/* =====================================================
   PRODUCT PICTURES
   Real photos are shown when you add them (see the notes
   at the top of this section). Until then every product
   shows a clean picture card: a drawing of the TYPE of
   device (phone, laptop, headphones, router, book) with
   its brand and exact model name. It is drawn only when a
   product is displayed, so the page stays fast.
===================================================== */

const placeholderColours = {
    phones: ["#0B3A78", "#1D6FD6"],
    computers: ["#071B3A", "#2A4F8F"],
    accessories: ["#4A1D6B", "#8A4FD0"],
    "ict-equipment": ["#0F4D4A", "#1F9A8F"],
    books: ["#6B3B12", "#C9822B"]
};

const placeholderIcons = {

    phones:
        `<rect x="252" y="40" width="96" height="176" rx="18" fill="#ffffff22" stroke="#fff" stroke-width="4"/>` +
        `<rect x="261" y="58" width="78" height="134" rx="7" fill="#ffffff2e"/>` +
        `<circle cx="300" cy="204" r="4" fill="#fff"/><rect x="287" y="46" width="26" height="5" rx="2.5" fill="#fff"/>`,

    computers:
        `<rect x="212" y="52" width="176" height="118" rx="9" fill="#ffffff22" stroke="#fff" stroke-width="4"/>` +
        `<rect x="223" y="63" width="154" height="96" rx="4" fill="#ffffff2e"/>` +
        `<path d="M186 178h228l-14 22H200z" fill="#ffffff55" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`,

    accessories:
        `<path d="M228 160a72 72 0 0 1 144 0" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>` +
        `<rect x="216" y="150" width="30" height="62" rx="12" fill="#ffffff44" stroke="#fff" stroke-width="4"/>` +
        `<rect x="354" y="150" width="30" height="62" rx="12" fill="#ffffff44" stroke="#fff" stroke-width="4"/>`,

    "ict-equipment":
        `<rect x="206" y="140" width="188" height="60" rx="12" fill="#ffffff22" stroke="#fff" stroke-width="4"/>` +
        `<path d="M240 140V80M300 140V62M360 140V80" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` +
        `<circle cx="236" cy="170" r="5" fill="#fff"/><circle cx="258" cy="170" r="5" fill="#fff"/><circle cx="280" cy="170" r="5" fill="#fff"/>`,

    books:
        `<rect x="232" y="46" width="136" height="164" rx="8" fill="#ffffff22" stroke="#fff" stroke-width="4"/>` +
        `<path d="M256 46v164" stroke="#fff" stroke-width="4"/>` +
        `<path d="M276 84h74M276 106h74M276 128h50" stroke="#ffffffaa" stroke-width="5" stroke-linecap="round"/>`
};

const placeholderCache = new Map();

function placeholderImage(product) {

    const key = product.id;

    if (placeholderCache.has(key)) return placeholderCache.get(key);

    const category = product.category;
    const colours = placeholderColours[category] || placeholderColours.computers;
    const icon = placeholderIcons[category] || placeholderIcons.computers;
    const brand = (product.brand || "TMET").toUpperCase();

    const lines = [];
    let line = "";

    String(product.name).split(" ").forEach(word => {
        if ((line + " " + word).trim().length > 26) {
            lines.push(line.trim());
            line = word;
        } else {
            line = (line + " " + word).trim();
        }
    });

    if (line) lines.push(line);

    const esc = text => String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    const text = lines.slice(0, 3).map((l, i) =>
        `<text x="300" y="${312 + i * 36}" text-anchor="middle" ` +
        `font-family="Arial,sans-serif" font-size="28" font-weight="700" ` +
        `fill="#fff">${esc(l)}</text>`
    ).join("");

    const svg =
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">` +
        `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
        `<stop offset="0" stop-color="${colours[0]}"/>` +
        `<stop offset="1" stop-color="${colours[1]}"/></linearGradient></defs>` +
        `<rect width="600" height="450" fill="url(#g)"/>` +
        icon +
        `<text x="300" y="268" text-anchor="middle" font-family="Arial,sans-serif" ` +
        `font-size="20" letter-spacing="5" fill="#ffffffb8">${esc(brand)}</text>` +
        text +
        `<text x="300" y="436" text-anchor="middle" font-family="Arial,sans-serif" ` +
        `font-size="15" fill="#ffffff80">TMET Technologies</text></svg>`;

    const uri = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);

    placeholderCache.set(key, uri);

    return uri;

}


const products = (() => {

    const catalogue = [];
    const seen = new Set();

    // The markup applied to every cost price. 0.10 = 10%.
    const MARKUP = 0.10;

    function slugify(text) {
        return String(text)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
    }

    // Short descriptions get one helpful extra sentence based on
    // what the product is, so every listing tells the buyer more.
    const extraDetails = [
        [/earbud|buds|airpods|earphone|in-ear/i, "Pairs wirelessly or by cable with phones, tablets and laptops, and is made for calls, music and videos on the move."],
        [/headphone|headset/i, "Comfortable for long listening, gaming or video calls, and works with phones, laptops and consoles."],
        [/speaker|soundbar/i, "A portable way to fill a room with sound at home, at work or outdoors."],
        [/watch|band|tracker/i, "Tracks activity, notifications and health data, and pairs with your phone through its companion app."],
        [/power ?bank/i, "Keeps your phone, earbuds and other devices charged when there is no socket nearby."],
        [/charger|adapter|adaptor/i, "Check the connector and wattage against your device so you get the fastest safe charging."],
        [/cable|cord/i, "A dependable cable for charging and data transfer, suitable for daily use at home, in the office or in the car."],
        [/hub|dock|dongle|converter|otg/i, "Adds the extra ports your phone or laptop is missing, so you can connect screens, drives and accessories."],
        [/mouse|mice/i, "Comfortable and accurate for office work, study or gaming, with a plug-and-play setup."],
        [/keyboard/i, "A comfortable typing experience for office, study or gaming, with an easy plug-and-play connection."],
        [/webcam|microphone|mic\b/i, "Improves the picture or sound of video calls, online classes and streaming."],
        [/controller|gamepad|joystick/i, "Responsive controls for comfortable gaming sessions on console, PC or mobile."],
        [/backpack|bag|sleeve|case for laptop/i, "Protects your laptop and accessories from bumps and scratches while you travel or commute."],
        [/ram|ddr[345]|memory module/i, "Check that the memory type and speed match your laptop or desktop before ordering."],
        [/ssd|nvme|hard drive|hdd|flash drive|pendrive|microsd|sd card|usb drive/i, "Fast, reliable storage for documents, photos, videos and backups."],
        [/stand|cooling|arm\b|riser/i, "Improves comfort and airflow for longer, healthier work sessions."],
        [/tripod|ring light|gimbal|stabili[sz]er/i, "Helps you shoot steadier, better-lit photos and videos for social media, business or events."],
        [/router|mesh|access point|extender|repeater/i, "Delivers stable Wi-Fi coverage for homes, shops and offices."],
        [/switch|patch|rack|cable tester|crimp|keystone/i, "Reliable networking hardware for building and maintaining wired networks."],
        [/printer|scanner|copier/i, "Dependable printing, scanning and copying for the office, school or home business."],
        [/ink|toner|cartridge/i, "Genuine-fit supply for the matching printer models. Confirm the cartridge number before ordering."],
        [/monitor|display|projector/i, "A clear, comfortable picture for work, study, design, entertainment or presentations."],
        [/cctv|camera|nvr|dvr|surveillance/i, "Helps keep homes, shops and offices monitored day and night."],
        [/ups|inverter|stabili[sz]er|surge/i, "Protects computers and electronics from power cuts, surges and voltage swings."],
        [/pos|barcode|receipt|cash drawer/i, "Speeds up checkout and stock handling for shops, restaurants and small businesses."]
    ];

    function enrichDescription(name, description) {

        if (description.length >= 90) return description;

        const match = extraDetails.find(([pattern]) => pattern.test(name));

        const extra = match
            ? match[1]
            : "Message us on WhatsApp to confirm stock, warranty and delivery.";

        return description + " " + extra;

    }

    function mergeSpecs(base, extra) {

        const rows = [...base];

        (extra || []).forEach(([label, value]) => {

            const index = rows.findIndex(row => row[0] === label);

            if (index >= 0) rows[index] = [label, value];
            else rows.push([label, value]);

        });

        return rows;

    }

    function addProduct({ name, brand, category, description, cost, photo, specs }) {

        if (DESCRIPTION_OVERRIDES[name]) {
            description = DESCRIPTION_OVERRIDES[name];
        } else if (category === "accessories" || category === "ict-equipment") {
            description = enrichDescription(name, description);
        }

        // Never list the same product twice.
        const key = category + "|" + name.toLowerCase();

        if (seen.has(key)) return;

        seen.add(key);

        const slug = photo ? slugify(photo) : "";

        let rows = (specs || []).filter(row => row[1]);

        if (brand && !rows.some(row => row[0] === "Brand")) {
            rows.unshift(["Brand", brand]);
        }

        const stated = String(name).match(/(\d+)(?:st|nd|rd|th) Generation/i);

        if (stated && !rows.some(row => row[0] === "Generation")) {
            rows.push(["Generation", ordinal(Number(stated[1])) + " generation"]);
        }

        rows = mergeSpecs(rows, SPEC_OVERRIDES[photo]);
        rows = mergeSpecs(rows, SPEC_OVERRIDES[name]);

        // One short "key feature" line: the first sentence of the description.
        const firstSentence = String(description || "").split(/(?<=\.)\s/)[0];

        if (firstSentence && !rows.some(row => row[0] === "Key feature")) {
            rows.push(["Key feature", firstSentence.slice(0, 160)]);
        }

        // Keep a steady order on every card.
        const order = ["Brand", "Generation", "Processor", "Graphics", "Memory (RAM)", "Storage",
            "Screen size", "Operating system", "Battery", "Colour", "Key feature"];

        const rank = label => {
            const i = order.indexOf(label);
            return i === -1 ? order.length - 1 : i;
        };

        rows = rows.filter(row => row[1]).sort((a, b) => rank(a[0]) - rank(b[0]));

        catalogue.push({
            id: catalogue.length + 1,
            name,
            brand: brand || "",
            category,
            description,
            cost: Math.round(Number(cost)),
            price: Math.round(Number(cost) * (1 + MARKUP)),
            photo: slug,
            image: slug && AVAILABLE_PHOTOS.has(slug)
                ? `images/products/${slug}.jpg`
                : "",
            specs: rows,
            searchText: (name + " " + (brand || "") + " " + category + " " + description).toLowerCase()
        });

    }

    // Each storage / memory tier costs a little more than the last.
    const TIER = [1, 1.12, 1.3, 1.58];

    // Phone generation from the model name where it is clear.
    function phoneGeneration(brand, model) {

        let match = model.match(/^iPhone (\d+)/);
        if (brand === "Apple" && match) return ordinal(Number(match[1])) + " generation (iPhone " + match[1] + ")";

        match = model.match(/^iPhone (\w+)/);
        if (brand === "Apple" && match) return "iPhone " + match[1] + " series";

        match = model.match(/Galaxy S(\d+)/);
        if (match) return "Galaxy S" + match[1] + " series";

        match = model.match(/^Pixel (\d+)/);
        if (match) return "Pixel " + match[1] + " series";

        match = model.match(/Galaxy (\w+?)(\d+)/);
        if (match) return "Galaxy " + match[1] + match[2] + " series";

        // Other phones: the number in the model name is their series.
        match = model.match(/(\d{1,3})/);
        if (match) return "Series " + match[1] + " (" + model + ")";

        return "";

    }

    function addPhones(rows) {

        rows.forEach(([brand, model, base, tiers, description]) => {

            tiers.forEach((tier, i) => {

                addProduct({
                    name: `${brand} ${model} ${tier}`,
                    brand,
                    category: "phones",
                    description: `${description} This listing: ${tier}.`,
                    cost: base * TIER[i],
                    photo: `${brand} ${model}`,
                    specs: [
                        ["Generation", phoneGeneration(brand, model)],
                        ["Storage", tier],
                        ["Operating system", brand === "Apple" ? "iOS" : "Android"]
                    ]
                });

            });

        });

    }

    function ordinal(n) {
        const suffix = (n % 100 >= 11 && n % 100 <= 13) ? "th"
            : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
        return n + suffix;
    }

    // Works out the generation from the processor name where it is clear.
    // Anything it cannot read stays empty and can be added in SPEC_OVERRIDES.

    function cpuGeneration(cpu) {

        let match = cpu.match(/Core i\d-(\d{4,5})/);

        if (match) {
            // 4-digit models such as 1335U start with the generation (13).
            // 5-digit models such as 12450H start with it too (12).
            const digits = match[1];
            const gen = digits.length === 4 ? Number(digits.slice(0, 2)) : Number(digits.slice(0, 2));
            return ordinal(gen) + " Gen Intel Core";
        }

        match = cpu.match(/Core Ultra (\d)/);
        if (match) return "Intel Core Ultra series " + match[1];

        match = cpu.match(/^(Celeron|Pentium) (N\d{4})/);
        if (match) return "Intel " + match[1] + " " + match[2].slice(0, 1) + "-series";

        match = cpu.match(/^Core (i\d)$/);
        if (match) return "Intel " + match[1] + " family";

        match = cpu.match(/^Core i\d-N(\d)\d{2}/);
        if (match) return "Intel Core N-series (N" + match[1] + "00)";

        match = cpu.match(/^Pentium (Silver|Gold) N(\d)/);
        if (match) return "Intel Pentium " + match[1] + " N-series";

        match = cpu.match(/^Pentium (Silver|Gold)$/);
        if (match) return "Intel Pentium " + match[1] + " family";

        match = cpu.match(/Ryzen AI \d (?:HX )?(\d)\d{2}/);
        if (match) return "AMD Ryzen AI " + match[1] + "00 series";

        match = cpu.match(/^Ryzen (\d)$/);
        if (match) return "AMD Ryzen " + match[1] + " family";

        match = cpu.match(/^Snapdragon X/);
        if (match) return "Qualcomm Snapdragon X series";

        match = cpu.match(/Ryzen \d (\d)\d{3}/);
        if (match) return "AMD Ryzen " + match[1] + "000 series";

        match = cpu.match(/^(M\d(?: Pro| Max| Ultra)?)$/);
        if (match) return "Apple " + match[1] + " chip";

        return "";

    }

    // Reads a configuration such as "Core i5 / RTX 3050 / 8GB / 512GB"
    // or "M1 / 8GB / 256GB" and the screen size from the description.

    function laptopSpecs(brand, spec, description) {

        const parts = spec.split(" / ").map(part => part.trim());
        const rows = [];

        const generation = cpuGeneration(parts[0]);

        if (generation) rows.push(["Generation", generation]);

        if (parts.length === 4) {
            rows.push(["Processor", parts[0]]);
            rows.push(["Graphics", parts[1]]);
        } else {
            rows.push(["Processor", parts[0]]);
        }

        rows.push(["Memory (RAM)", parts[parts.length - 2]]);
        rows.push(["Storage", parts[parts.length - 1]]);

        const screen = description.match(/(\d{1,2}(?:\.\d)?)-inch/);

        if (screen) rows.push(["Screen size", screen[1] + " inches"]);

        const system = description.match(/Windows \d+|ChromeOS|Linux/);

        rows.push([
            "Operating system",
            brand === "Apple" ? "macOS" : (system ? system[0] : "Windows")
        ]);

        return rows;

    }

    function addComputers(rows) {

        rows.forEach(([brand, model, base, configs, description]) => {

            configs.forEach(([spec, extra]) => {

                addProduct({
                    name: `${brand} ${model} (${spec})`,
                    brand,
                    category: "computers",
                    description: `${description} This listing: ${spec}.`,
                    cost: base + extra,
                    photo: `${brand} ${model}`,
                    specs: laptopSpecs(brand, spec, description)
                });

            });

        });

    }

    function addItems(category, rows) {

        rows.forEach(([brand, name, cost, description]) => {

            addProduct({ name, brand, category, description, cost, photo: name, specs: [] });

        });

    }

    addPhones(PHONES_A);
    addPhones(PHONES_B);
    addComputers(LAPTOPS_C);
    addComputers(LAPTOPS_D);
    addItems("accessories", ACC_1);
    addItems("accessories", ACC_2);
    addItems("ict-equipment", ICT_ITEMS);

    BOOK_ITEMS.forEach(([name, cost, description]) => {
        addProduct({ name, brand: "", category: "books", description, cost, photo: name, specs: [] });
    });

    return catalogue;

})();


/* If a product photo file fails to load, fall back to the
   picture card instead of showing a broken image. */

document.addEventListener("error", function (event) {

    const image = event.target;

    if (!image || image.tagName !== "IMG") return;

    if (image.classList.contains("gallery-extra")) {

        const slide = image.closest(".gallery-slide");
        const gallery = image.closest("[data-gallery]");

        if (slide) slide.remove();

        if (gallery) {
            gallery.dispatchEvent(new Event("gallery-update", { bubbles: true }));
        }

        return;

    }

    if (!image.classList.contains("product-image")) return;

    if (image.dataset.fallbackApplied) return;

    image.dataset.fallbackApplied = "true";

    const product = products.find(p => String(p.id) === image.dataset.productId);

    if (product) image.src = placeholderImage(product);

}, true);



/* =====================================================
   3. START WEBSITE
===================================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* =================================================
       4. GENERAL HELPERS
    ================================================= */

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    const $$ = (selector, parent = document) =>
        Array.from(parent.querySelectorAll(selector));


    function formatMoney(amount) {

        return new Intl.NumberFormat("en-GH", {
            style: "currency",
            currency: TMET_CONFIG.currency
        }).format(Number(amount) || 0);

    }


    function escapeHTML(value) {

        return String(value ?? "").replace(
            /[&<>"']/g,
            character => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[character]
        );

    }


    function getProduct(productId) {

        return products.find(product =>
            String(product.id) === String(productId)
        );

    }


    /* ---- Account helpers (used across the whole site) ---- */

    const ACCOUNTS_KEY = "tmet-accounts";
    const SESSION_KEY = "tmet-session";

    function readAccounts() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(ACCOUNTS_KEY) || "{}"
            );

            return saved && typeof saved === "object" ? saved : {};

        } catch (error) {

            return {};

        }

    }

    function writeAccounts(accounts) {

        try {

            localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));

            return true;

        } catch (error) {

            return false;

        }

    }

    /* ---- Automatic sign-out when idle ---- */

    const ACTIVITY_KEY = "tmet-last-active";
    const CUSTOMER_IDLE_MS = 30 * 60 * 1000;
    const ADMIN_IDLE_MS = 15 * 60 * 1000;

    function lastActive() {

        try {

            return Number(localStorage.getItem(ACTIVITY_KEY)) || 0;

        } catch (error) {

            return 0;

        }

    }

    function touchActivity() {

        try {

            localStorage.setItem(ACTIVITY_KEY, String(Date.now()));

        } catch (error) { /* ignore */ }

    }

    function currentUser() {

        try {

            const email = localStorage.getItem(SESSION_KEY);

            if (email && Date.now() - lastActive() > CUSTOMER_IDLE_MS) {

                localStorage.removeItem(SESSION_KEY);

                return null;

            }

            const account = email ? readAccounts()[email] : null;

            return account ? { email, ...account } : null;

        } catch (error) {

            return null;

        }

    }

    function isSignedIn() {
        return currentUser() !== null;
    }

    function signOut() {

        try {
            localStorage.removeItem(SESSION_KEY);
        } catch (error) { /* ignore */ }

    }

    /* ---- Admin helpers (this browser only - see the note in section 25) ---- */

    const ADMIN_KEY = "tmet-admin";          // old single-admin key (migrated)
    const ADMINS_KEY = "tmet-admins";
    const ADMIN_SESSION_KEY = "tmet-admin-session";

    // All admins on this browser, keyed by email. The first one set up
    // is the "owner"; the owner can add and remove other admins.

    function readAdmins() {

        try {

            let admins = JSON.parse(localStorage.getItem(ADMINS_KEY) || "null");

            if (!admins || typeof admins !== "object") {

                admins = {};

                const old = JSON.parse(localStorage.getItem(ADMIN_KEY) || "null");

                if (old && old.email) {

                    admins[old.email] = {
                        name: "Owner",
                        phone: "",
                        role: "owner",
                        title: "Store owner",
                        salt: old.salt,
                        hash: old.hash,
                        kdf: old.kdf,
                        active: true,
                        mustChange: false,
                        created: old.created
                    };

                    localStorage.setItem(ADMINS_KEY, JSON.stringify(admins));
                    localStorage.removeItem(ADMIN_KEY);

                }

            }

            return admins;

        } catch (error) {

            return {};

        }

    }

    function writeAdmins(admins) {

        try {

            localStorage.setItem(ADMINS_KEY, JSON.stringify(admins));

            return true;

        } catch (error) {

            return false;

        }

    }

    function currentAdmin() {

        try {

            const email = localStorage.getItem(ADMIN_SESSION_KEY);

            if (!email) return null;

            if (Date.now() - lastActive() > ADMIN_IDLE_MS) {

                localStorage.removeItem(ADMIN_SESSION_KEY);

                return null;

            }

            const record = readAdmins()[email];

            return record && record.active ? { email, ...record } : null;

        } catch (error) {

            return null;

        }

    }

    function isAdmin() {
        return currentAdmin() !== null;
    }

    function isOwner() {

        const admin = currentAdmin();

        return Boolean(admin) && admin.role === "owner";

    }

    /* ---- Too many wrong attempts: lock for 15 minutes ---- */

    const LOCKS_KEY = "tmet-locks";

    function readLocks() {

        try {

            return JSON.parse(localStorage.getItem(LOCKS_KEY) || "{}") || {};

        } catch (error) {

            return {};

        }

    }

    function minutesLocked(key) {

        const lock = readLocks()[key];

        return lock && lock.until > Date.now()
            ? Math.ceil((lock.until - Date.now()) / 60000)
            : 0;

    }

    function recordFailure(key) {

        const locks = readLocks();
        const lock = locks[key] || { count: 0, until: 0 };

        lock.count += 1;

        if (lock.count >= 5) {
            lock.until = Date.now() + 15 * 60 * 1000;
            lock.count = 0;
        }

        locks[key] = lock;

        try {
            localStorage.setItem(LOCKS_KEY, JSON.stringify(locks));
        } catch (error) { /* ignore */ }

        return 5 - lock.count;

    }

    function clearFailures(key) {

        const locks = readLocks();

        delete locks[key];

        try {
            localStorage.setItem(LOCKS_KEY, JSON.stringify(locks));
        } catch (error) { /* ignore */ }

    }


    /* ---- Mobile Money details saved on the customer's account ---- */

    const MOMO_NETWORKS = ["MTN Mobile Money", "Telecel Cash", "AirtelTigo Money"];

    // After a Mobile Money number is saved or changed, withdrawals stay
    // paused for 24 hours (a standard protection against account theft).
    const WITHDRAW_HOLD_MS = 24 * 60 * 60 * 1000;

    function normaliseGhanaNumber(raw) {

        const digits = String(raw).replace(/[\s-]/g, "");

        const match = digits.match(/^(?:\+?233|0)(\d{9})$/);

        return match ? "0" + match[1] : "";

    }

    function maskedNumber(number) {
        return "\u2022".repeat(Math.max(number.length - 4, 0)) + number.slice(-4);
    }

    function withdrawalHoldHours(user) {

        if (!user || !user.momoChangedAt) return 0;

        const left = user.momoChangedAt + WITHDRAW_HOLD_MS - Date.now();

        return left > 0 ? Math.ceil(left / 3600000) : 0;

    }

    function describeMomo(momo) {

        return momo.network + " " + maskedNumber(momo.number) +
            (momo.name ? " (" + momo.name + ")" : "");

    }


    function requireSignIn(targetPage) {

        window.location.href =
            "account.html?next=" + encodeURIComponent(targetPage);

    }


    function showFeedback(element, message, type = "") {

        if (!element) return;

        element.textContent = message;

        element.classList.remove("success", "error");

        if (type) {
            element.classList.add(type);
        }

    }


    function getCartTotal() {

        return cart.reduce((total, item) => {

            const product = getProduct(item.id);

            return product
                ? total + product.price * item.quantity
                : total;

        }, 0);

    }


    function getCartQuantity() {

        return cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

    }


    /* =================================================
       5. COPYRIGHT YEAR
    ================================================= */

    const currentYear = $("#current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =================================================
       6. MOBILE NAVIGATION
    ================================================= */

    const menuToggle = $("#menu-toggle");
    const navigation = $("#main-navigation");

    if (menuToggle && navigation) {

        function closeNavigation() {

            navigation.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            document.body.classList.remove("menu-open");

        }


        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            document.body.classList.toggle(
                "menu-open",
                isOpen
            );

        });


        $$("a", navigation).forEach(link => {
            link.addEventListener("click", closeNavigation);
        });


        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeNavigation();
            }

        });

    }


    /* =================================================
       7. HEADER SCROLL EFFECT
    ================================================= */

    const header = $(".site-header");

    function updateHeader() {

        header?.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });


    /* =================================================
       8. BACK TO TOP
    ================================================= */

    const backToTop = $("#back-to-top");

    function updateBackToTop() {

        backToTop?.classList.toggle(
            "visible",
            window.scrollY > 450
        );

    }

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });


    backToTop?.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    /* =================================================
       9. WHATSAPP CONFIGURATION
    ================================================= */

    function isValidWhatsAppNumber() {

        return /^\+?\d[\d\s]{7,16}\d$/.test(
            TMET_CONFIG.whatsappNumber
        );

    }


    function sendWhatsAppMessage(message) {

        if (!isValidWhatsAppNumber()) {

            alert(
                "The TMET Technologies WhatsApp number has not been configured yet."
            );

            return false;

        }

        const digitsOnly = TMET_CONFIG.whatsappNumber.replace(/\D/g, "");

        const url =
            "https://wa.me/" +
            digitsOnly +
            "?text=" +
            encodeURIComponent(message);

        window.location.href = url;

        return true;

    }


    /* =================================================
       9b. FLOATING WHATSAPP BUTTON
       Added on every page by this script, so no HTML file
       needs to change. The number comes from
       TMET_CONFIG.whatsappNumber at the top of this file.
    ================================================= */

    function addWhatsAppFloat() {

        if (!isValidWhatsAppNumber()) return;

        // Replace any hand-written WhatsApp link in a page with the
        // standard button, so there is only ever one, set from TMET_CONFIG.
        $$(".whatsapp-float").forEach(existing => existing.remove());

        const digits = TMET_CONFIG.whatsappNumber.replace(/\D/g, "");

        const link = document.createElement("a");

        link.className = "whatsapp-float";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", "Chat with TMET Technologies on WhatsApp");

        link.href =
            "https://wa.me/" + digits + "?text=" +
            encodeURIComponent("Hello TMET Technologies, I would like some help.");

        link.innerHTML = `
            <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false">
                <path fill="#fff" d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.55 4.18 1.6 6L4 28l7.17-1.88a12.02 12.02 0 0 0 4.87 1.02h.01C22.68 27.14 28 21.75 28 15.12 28 8.4 22.68 3 16.04 3zm0 22.1h-.01a10 10 0 0 1-5.1-1.4l-.37-.22-4.26 1.12 1.14-4.15-.24-.38a9.97 9.97 0 0 1-1.53-5.33c0-5.5 4.48-9.98 10-9.98 5.5 0 9.98 4.48 9.98 9.98 0 5.5-4.48 9.96-9.98 9.96zm5.47-7.46c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"/>
            </svg>
        `;

        document.body.appendChild(link);

    }


    /* =================================================
       10. SEARCH BUTTON
    ================================================= */

    const searchButton = $("#search-focus-button");

    searchButton?.addEventListener("click", function () {

        if (!$("#product-search-input")) {

            window.location.href = "products.html";

            return;

        }

        const input = $("#product-search-input");

        input.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(function () { input.focus(); }, 250);

    });


    /* =================================================
       11. PRODUCT DATABASE AND CATEGORY FILTERING
    ================================================= */

    const productGrid = $("#product-grid");
    const searchInput = $("#product-search-input");
    const sortSelect = $("#product-sort");
    const resultsCount = $("#product-results-count");

    const filterButtons = $$(".filter-button");

    let activeCategory = "all";
    let searchTerm = "";
    let sortMethod = "default";


    // Read category from the page URL.

    const requestedCategory =
        new URLSearchParams(window.location.search).get("category");

    if (
        requestedCategory &&
        ["computers", "phones", "accessories", "ict-equipment", "books"]
            .includes(requestedCategory.toLowerCase())
    ) {
        activeCategory = requestedCategory.toLowerCase();
    }


    function updateFilterButtons() {

        filterButtons.forEach(button => {

            const category =
                button.dataset.category ||
                button.dataset.filter ||
                "all";

            const active = category === activeCategory;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

    }


    const PRODUCTS_PER_PAGE = 24;
    let visibleCount = PRODUCTS_PER_PAGE;
    let lastFilterKey = "";

    function renderProducts() {

        if (!productGrid) return;

        let filteredProducts = [...products];


        // Filter by category.

        if (activeCategory !== "all") {

            filteredProducts = filteredProducts.filter(product =>
                product.category === activeCategory
            );

        }


        // Search products.

        if (searchTerm) {

            filteredProducts = filteredProducts.filter(product => {

                return product.searchText.includes(searchTerm);

            });

        }


        // Sort products.

        if (sortMethod === "name-asc") {

            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));

        } else if (sortMethod === "name-desc") {

            filteredProducts.sort((a, b) => b.name.localeCompare(a.name));

        } else if (sortMethod === "price-asc") {

            filteredProducts.sort((a, b) => a.price - b.price);

        } else if (sortMethod === "price-desc") {

            filteredProducts.sort((a, b) => b.price - a.price);

        } else if (sortMethod === "brand-asc") {

            filteredProducts.sort((a, b) =>
                (a.brand || "").localeCompare(b.brand || "") ||
                a.name.localeCompare(b.name)
            );

        }


        if (resultsCount) {

            resultsCount.textContent =
                filteredProducts.length +
                (filteredProducts.length === 1
                    ? " product found"
                    : " products found") +
                (searchTerm ? ' for "' + searchTerm + '"' : "");

        }


        // Empty catalogue or no search results.

        if (filteredProducts.length === 0) {

            const noProducts = products.length === 0;

            productGrid.innerHTML = `

                <div class="empty-state">

                    <h3>
                        ${noProducts
                            ? "Our Product Catalogue Is Growing"
                            : "No Products Found"}
                    </h3>

                    <p>
                        ${noProducts
                            ? "New products will appear here as they become available."
                            : "Try another product name or category."}
                    </p>

                    <button
                        type="button"
                        class="button button-primary"
                        id="reset-product-search">

                        View All Products

                    </button>

                </div>

            `;

            $("#reset-product-search")?.addEventListener(
                "click",
                resetProductFilters
            );

            return;

        }


        // Only draw a page of products at a time (much faster
        // than drawing the whole catalogue in one go).

        const filterKey = [activeCategory, searchTerm, sortMethod].join("|");

        if (filterKey !== lastFilterKey) {
            lastFilterKey = filterKey;
            visibleCount = PRODUCTS_PER_PAGE;
        }

        const visibleProducts = filteredProducts.slice(0, visibleCount);

        // Display product cards.

        const adminView = isAdmin();

        productGrid.innerHTML = visibleProducts.map(product => {

            const name = escapeHTML(product.name);
            const description = escapeHTML(product.description);
            const category = escapeHTML(product.category);
            const id = escapeHTML(product.id);

            // Main picture plus up to three extra pictures (name-2.jpg,
            // name-3.jpg, name-4.jpg) when those files exist.

            const extras = product.image && product.photo && AVAILABLE_PHOTOS.has(product.photo)
                ? [2, 3, 4].map(n => `images/products/${product.photo}-${n}.jpg`)
                : [];

            const slideCount = 1 + extras.length;

            const image = `
                <div class="product-gallery" data-gallery>
                    <div class="gallery-track">
                        <div class="gallery-slide">
                            <img
                                class="product-image"
                                src="${escapeHTML(product.image || placeholderImage(product))}"
                                alt="${name}"
                                data-product-id="${id}"
                                width="600"
                                height="450"
                                loading="lazy"
                                decoding="async">
                        </div>
                        ${extras.map((src, i) => `
                            <div class="gallery-slide">
                                <img
                                    class="gallery-extra"
                                    src="${escapeHTML(src)}"
                                    alt="${name}, picture ${i + 2}"
                                    width="600"
                                    height="450"
                                    loading="lazy"
                                    decoding="async">
                            </div>
                        `).join("")}
                    </div>
                    ${slideCount > 1 ? `
                        <button type="button" class="gallery-nav gallery-prev" data-gallery-dir="-1" aria-label="Previous picture">‹</button>
                        <button type="button" class="gallery-nav gallery-next" data-gallery-dir="1" aria-label="Next picture">›</button>
                        <span class="gallery-count">1 / ${slideCount}</span>
                    ` : ""}
                </div>
            `;

            const specRows = (product.specs || []).map(([label, value]) => `
                <div>
                    <dt>${escapeHTML(label)}</dt>
                    <dd>${escapeHTML(value)}</dd>
                </div>
            `).join("");

            const specs = specRows
                ? `<dl class="product-specs">${specRows}</dl>`
                : "";

            return `

                <article class="product-card">

                    ${image}

                    <div class="product-card-content">

                        <span class="product-category">
                            ${category}
                        </span>

                        <h3 class="product-name">
                            ${name}
                        </h3>

                        <p class="product-description">
                            ${description}
                        </p>

                        ${specs}

                        <div class="product-price">
                            ${formatMoney(product.price)}
                        </div>

                        ${adminView ? `
                            <div class="product-admin-line">
                                Admin view: cost ${formatMoney(product.cost)}
                                &middot; profit ${formatMoney(product.price - product.cost)}
                            </div>
                        ` : ""}

                        <button
                            type="button"
                            class="button button-primary add-to-cart"
                            data-add-to-cart="${id}">

                            Add to Cart

                        </button>

                    </div>

                </article>

            `;

        }).join("") + (filteredProducts.length > visibleProducts.length
            ? `
                <div class="load-more-wrap">
                    <button type="button" class="button secondary-button" id="load-more-products">
                        Show More Products
                        (${filteredProducts.length - visibleProducts.length} remaining)
                    </button>
                </div>
              `
            : "");

        $("#load-more-products")?.addEventListener("click", function () {
            visibleCount += PRODUCTS_PER_PAGE;
            renderProducts();
        });


        $$("[data-add-to-cart]", productGrid).forEach(button => {

            button.addEventListener("click", function () {

                addToCart(button.dataset.addToCart);

            });

        });

    }


    function resetProductFilters() {

        activeCategory = "all";
        searchTerm = "";
        sortMethod = "default";

        updateSearchClear();

        if (searchInput) searchInput.value = "";

        if (sortSelect) sortSelect.value = "default";

        updateFilterButtons();

        renderProducts();

    }


    const searchForm = $("#product-search-form");
    const searchClear = $("#product-search-clear");

    function updateSearchClear() {
        if (searchClear) searchClear.hidden = !searchTerm;
    }

    // Search runs when the person presses the Search button (or Enter).

    searchForm?.addEventListener("submit", function (event) {

        event.preventDefault();

        searchTerm = searchInput.value.trim().toLowerCase().slice(0, 100);

        updateSearchClear();

        visibleCount = PRODUCTS_PER_PAGE;

        renderProducts();

        productGrid?.scrollIntoView({ behavior: "smooth", block: "start" });

    });

    searchClear?.addEventListener("click", function () {

        searchTerm = "";
        searchInput.value = "";
        updateSearchClear();
        visibleCount = PRODUCTS_PER_PAGE;
        renderProducts();
        searchInput.focus();

    });


    sortSelect?.addEventListener("change", function () {

        sortMethod = sortSelect.value;

        visibleCount = PRODUCTS_PER_PAGE;

        renderProducts();

    });


    /* ---- Picture galleries on product cards (swipe, arrows, counter) ---- */

    function updateGallery(gallery) {

        const track = gallery.querySelector(".gallery-track");
        const count = gallery.querySelector(".gallery-count");
        const prev = gallery.querySelector(".gallery-prev");
        const next = gallery.querySelector(".gallery-next");

        if (!track) return;

        const total = track.children.length;
        const width = track.clientWidth || 1;
        const index = Math.min(total - 1, Math.max(0, Math.round(track.scrollLeft / width)));

        if (count) count.textContent = (index + 1) + " / " + total;
        if (prev) prev.disabled = index === 0;
        if (next) next.disabled = index >= total - 1;

        gallery.classList.toggle("single", total <= 1);

    }

    if (productGrid) {

        productGrid.addEventListener("click", function (event) {

            const button = event.target.closest("[data-gallery-dir]");

            if (!button) return;

            const gallery = button.closest("[data-gallery]");
            const track = gallery && gallery.querySelector(".gallery-track");

            if (!track) return;

            track.scrollBy({
                left: Number(button.dataset.galleryDir) * track.clientWidth,
                behavior: "smooth"
            });

        });

        productGrid.addEventListener("gallery-update", function (event) {

            const gallery = event.target.closest && event.target.closest("[data-gallery]");

            if (gallery) updateGallery(gallery);

        });

        // Scroll events do not bubble, so listen in the capture phase.
        productGrid.addEventListener("scroll", function (event) {

            if (!event.target.classList || !event.target.classList.contains("gallery-track")) return;

            const gallery = event.target.closest("[data-gallery]");

            if (gallery) updateGallery(gallery);

        }, true);

    }


    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            activeCategory =
                button.dataset.category ||
                button.dataset.filter ||
                "all";

            visibleCount = PRODUCTS_PER_PAGE;

            updateFilterButtons();

            renderProducts();

        });

    });


    /* =================================================
       12. CART STORAGE
    ================================================= */

    function loadCart() {

        try {

            const savedCart = localStorage.getItem(
                "tmet-cart-v3"
            );

            const parsedCart = savedCart
                ? JSON.parse(savedCart)
                : [];

            if (!Array.isArray(parsedCart)) return [];

            // Only the product number and quantity are ever trusted from
            // storage; prices always come from the catalogue.

            return parsedCart
                .filter(item => {

                    return item &&
                        getProduct(item.id) &&
                        Number.isInteger(item.quantity) &&
                        item.quantity > 0;

                })
                .map(item => ({
                    id: item.id,
                    quantity: Math.min(item.quantity, 99)
                }));

        } catch (error) {

            console.warn("Could not load saved cart.", error);

            return [];

        }

    }


    let cart = loadCart();


    function saveCart() {

        try {

            localStorage.setItem(
                "tmet-cart-v3",
                JSON.stringify(cart)
            );

        } catch (error) {

            console.warn("Could not save shopping cart.", error);

        }

    }


    /* =================================================
       13. CART COUNTER
    ================================================= */

    function updateCartCounter() {

        const quantity = getCartQuantity();

        $$("#cart-count").forEach(element => {
            element.textContent = quantity;
        });

    }


    /* =================================================
       13b. REFRESH CART (FIX)
       ---------------------------------------------------
       The original file called a function named
       renderCart() from addToCart / changeQuantity /
       removeFromCart, but renderCart was never defined
       anywhere — only renderOverlayCart() and
       renderCartPage() existed. That meant clicking
       "Add to Cart" would throw an error and stop
       working. This helper replaces every renderCart()
       call and updates everything that depends on the
       cart in one place.
    ================================================= */

    function refreshCart() {

        updateCartCounter();

        renderOverlayCart();

        renderCartPage();

        renderCheckoutSummary();

        bumpedCartId = null;

    }


    /* =================================================
       14. ADD TO CART
    ================================================= */

    function addToCart(productId) {

        const product = getProduct(productId);

        if (!product) return;

        const existingItem = cart.find(item =>
            String(item.id) === String(productId)
        );

        if (existingItem) {

            existingItem.quantity += 1;

        } else {

            cart.push({
                id: product.id,
                quantity: 1
            });

        }

        saveCart();

        refreshCart();

        alert(product.name + " added to your cart.");

    }


    /* =================================================
       15. CHANGE CART QUANTITY
    ================================================= */

    function changeQuantity(productId, amount) {

        const item = cart.find(cartItem =>
            String(cartItem.id) === String(productId)
        );

        if (!item) return;

        item.quantity = Math.min(item.quantity + amount, 99);

        bumpedCartId = productId;

        if (item.quantity <= 0) {

            cart = cart.filter(cartItem =>
                String(cartItem.id) !== String(productId)
            );

        }

        saveCart();

        refreshCart();

    }


    /* =================================================
       16. REMOVE FROM CART
    ================================================= */

    function removeFromCart(productId) {

        cart = cart.filter(item =>
            String(item.id) !== String(productId)
        );

        saveCart();

        refreshCart();

    }


    /* =================================================
       17. CART ITEM HTML
    ================================================= */

    let bumpedCartId = null;     // item whose quantity just changed (for the pop animation)

    function createCartItem(item) {

        const product = getProduct(item.id);

        if (!product) return "";

        const id = escapeHTML(product.id);
        const name = escapeHTML(product.name);
        const bump = String(bumpedCartId) === String(product.id) ? " bump" : "";

        return `

            <div class="cart-item${bump}" data-cart-row="${id}">

                <img class="cart-item-image"
                     src="${escapeHTML(product.image || placeholderImage(product))}"
                     alt="${name}" width="84" height="84" loading="lazy">

                <div class="cart-item-info">

                    <h4>${name}</h4>

                    <p class="cart-item-unit">${formatMoney(product.price)} each</p>

                    <div class="cart-item-controls">

                        <div class="qty-stepper" role="group" aria-label="Quantity for ${name}">

                            <button
                                type="button"
                                class="qty-button"
                                data-quantity-minus="${id}"
                                aria-label="Decrease quantity">
                                −
                            </button>

                            <span class="qty-value" aria-live="polite">${item.quantity}</span>

                            <button
                                type="button"
                                class="qty-button"
                                data-quantity-plus="${id}"
                                aria-label="Increase quantity"
                                ${item.quantity >= 99 ? "disabled" : ""}>
                                +
                            </button>

                        </div>

                        <button
                            type="button"
                            class="cart-remove"
                            data-remove-item="${id}">
                            Remove
                        </button>

                    </div>

                </div>

                <strong class="cart-item-total">
                    ${formatMoney(product.price * item.quantity)}
                </strong>

            </div>

        `;

    }


    /* =================================================
       18. CART BUTTON INTERACTIONS
    ================================================= */

    function connectCartControls(container) {

        if (!container) return;

        $$("[data-quantity-minus]", container).forEach(button => {

            button.addEventListener("click", function () {

                changeQuantity(
                    button.dataset.quantityMinus,
                    -1
                );

            });

        });


        $$("[data-quantity-plus]", container).forEach(button => {

            button.addEventListener("click", function () {

                changeQuantity(
                    button.dataset.quantityPlus,
                    1
                );

            });

        });


        $$("[data-remove-item]", container).forEach(button => {

            button.addEventListener("click", function () {

                const row = button.closest(".cart-item");
                const id = button.dataset.removeItem;

                bumpedCartId = null;

                if (row) {
                    row.classList.add("removing");
                    setTimeout(function () { removeFromCart(id); }, 260);
                } else {
                    removeFromCart(id);
                }

            });

        });

    }


    /* =================================================
       19. SHOPPING CART OVERLAY
    ================================================= */

    const cartOverlay = $("#cart-overlay");
    const cartItemsContainer = $("#cart-items");
    const cartTotal = $("#cart-total");

    const openCartButton = $("#open-cart");
    const closeCartButton = $("#close-cart");
    const checkoutButton = $("#checkout-button");


    function renderOverlayCart() {

        if (cartItemsContainer) {

            cartItemsContainer.innerHTML = cart.length
                ? cart.map(createCartItem).join("")
                : `<p class="cart-empty">Your cart is currently empty.</p>`;

            connectCartControls(cartItemsContainer);

        }

        if (cartTotal) {
            cartTotal.textContent = formatMoney(getCartTotal());
        }

        if (checkoutButton) {
            checkoutButton.disabled = cart.length === 0;
        }

    }


    function openCart() {

        if (!cartOverlay) return;

        cartOverlay.classList.add("active");

        cartOverlay.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        closeCartButton?.focus();

    }


    function closeCart() {

        if (!cartOverlay) return;

        cartOverlay.classList.remove("active");

        cartOverlay.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        openCartButton?.focus();

    }


    openCartButton?.addEventListener("click", openCart);

    closeCartButton?.addEventListener("click", closeCart);


    cartOverlay?.addEventListener("click", function (event) {

        if (event.target === cartOverlay) {
            closeCart();
        }

    });


    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            cartOverlay?.classList.contains("active")
        ) {
            closeCart();
        }

    });


    /* =================================================
       20. FULL CART PAGE
    ================================================= */

    function renderCartPage() {

        const container = $("#cart-page-items");

        if (!container) return;

        if (cart.length === 0) {

            container.innerHTML = `

                <div class="cart-page-empty">

                    <h3>Your Cart Is Empty</h3>

                    <p>
                        You haven't added any products to your cart yet.
                    </p>

                    <a href="products.html" class="button button-primary">
                        Browse Products
                    </a>

                </div>

            `;

        } else {

            container.innerHTML = cart.map(createCartItem).join("");

            connectCartControls(container);

        }


        const subtotal = getCartTotal();

        const subtotalElement = $("#cart-page-subtotal");
        const deliveryElement = $("#cart-page-delivery");
        const totalElement = $("#cart-page-total");

        if (subtotalElement) {
            subtotalElement.textContent = formatMoney(subtotal);
        }

        if (deliveryElement) {
            deliveryElement.textContent = "To be confirmed";
        }

        if (totalElement) {

            const text = formatMoney(subtotal);

            if (totalElement.textContent !== text) {
                totalElement.classList.remove("price-pop");
                void totalElement.offsetWidth;
                totalElement.classList.add("price-pop");
            }

            totalElement.textContent = text;

        }

        const countElement = $("#cart-page-count");

        if (countElement) {
            const n = getCartQuantity();
            countElement.textContent = n + (n === 1 ? " item" : " items");
        }

        const pageCheckoutButton = $("#cart-checkout-button");

        if (pageCheckoutButton) {
            pageCheckoutButton.setAttribute(
                "aria-disabled",
                String(cart.length === 0)
            );

            pageCheckoutButton.classList.toggle(
                "disabled",
                cart.length === 0
            );
        }

    }


    /* =================================================
       21. CHECKOUT PAGE SUMMARY
    ================================================= */

    function renderCheckoutSummary() {

        const itemsContainer = $("#checkout-order-items");

        if (!itemsContainer) return;

        if (cart.length === 0) {

            itemsContainer.innerHTML = `
                <p class="cart-empty">
                    Your cart is empty. Please add products before checkout.
                </p>
            `;

        } else {

            itemsContainer.innerHTML = cart.map(item => {

                const product = getProduct(item.id);

                if (!product) return "";

                return `

                    <div class="checkout-summary-row">

                        <span>
                            ${escapeHTML(product.name)}
                            × ${item.quantity}
                        </span>

                        <strong>
                            ${formatMoney(product.price * item.quantity)}
                        </strong>

                    </div>

                `;

            }).join("");

        }


        const subtotal = getCartTotal();

        const subtotalElement = $("#checkout-subtotal");
        const deliveryElement = $("#checkout-delivery-fee");
        const totalElement = $("#checkout-total");

        if (subtotalElement) {
            subtotalElement.textContent = formatMoney(subtotal);
        }

        if (deliveryElement) {
            deliveryElement.textContent = "To be confirmed";
        }

        if (totalElement) {
            totalElement.textContent = formatMoney(subtotal);
        }

    }


    /* =================================================
       22. CHECKOUT FORM
    ================================================= */

    const checkoutForm = $("#checkout-form");

    checkoutForm?.addEventListener("submit", function (event) {

        event.preventDefault();

        alert(
            "Online ordering and payment are not connected yet. Your order has not been placed."
        );

    });


    /* =================================================
       23. CART CHECKOUT BUTTONS
       Checking out requires a signed-in account. Visitors can
       still browse and fill their cart without one.
    ================================================= */

    function goToCheckout(event) {

        if (cart.length === 0) {

            event?.preventDefault();

            return;

        }

        if (!isSignedIn()) {

            event?.preventDefault();

            requireSignIn("checkout.html");

            return;

        }

        if (!event) window.location.href = "checkout.html";

    }

    checkoutButton?.addEventListener("click", function () {
        goToCheckout();
    });

    $("#cart-checkout-button")?.addEventListener("click", goToCheckout);


    /* =================================================
       24. CONTACT FORM
    ================================================= */

    const contactForm = $("#contact-form");

    // Pre-fill from the signed-in account, if any.
    (function prefillContact() {

        const user = currentUser();

        if (!user || !contactForm) return;

        const fill = (selector, value) => {
            const field = $(selector);
            if (field && !field.value && value) field.value = value;
        };

        fill("#contact-name", user.name);
        fill("#contact-email", user.email);
        fill("#contact-phone", user.phone);

    })();

    contactForm?.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        const value = id => ($(id)?.value || "").trim().slice(0, 1000);

        const message =
            "New enquiry from the TMET Technologies website\n\n" +
            "Name: " + value("#contact-name") + "\n" +
            "Email: " + value("#contact-email") + "\n" +
            "Phone: " + (value("#contact-phone") || "Not provided") + "\n" +
            "Subject: " + value("#contact-subject") + "\n\n" +
            value("#contact-message");

        const status = $("#contact-form-status");

        if (status) {
            status.hidden = false;
            status.textContent =
                "Opening WhatsApp. Please tap Send there so your message reaches us.";
            status.classList.remove("error");
            status.classList.add("success");
        }

        sendWhatsAppMessage(message);

    });


    /* =================================================
       25. ACCOUNTS (SIGN IN / REGISTER / SIGN OUT)
       ---------------------------------------------------
       HONEST NOTE: this store is a static website with no
       server, so accounts are saved in THIS browser only
       (passwords are salted and hashed, never stored in
       plain text). That is enough to require sign-in before
       checkout, but an account created on a phone will not
       exist on a laptop, and it is not as secure as a real
       server. Before real customers rely on it, replace
       these functions with a real service (for example
       Firebase Authentication). The rest of the site only
       uses isSignedIn(), currentUser() and requireSignIn(),
       so swapping is a small change.
    ================================================= */

    const loginForm = $("#login-form");
    const registerForm = $("#register-form");


    function bytesToHex(bytes) {
        return Array.from(bytes)
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");
    }

    // Passwords and recovery answers are scrambled with PBKDF2
    // (210,000 rounds, per-account random salt), which makes
    // guessing them very slow. Older accounts used a single SHA-256
    // round; they are checked the old way once and upgraded on sign-in.

    const PBKDF2_ROUNDS = 210000;

    async function hashPassword(secret, salt) {

        const encoder = new TextEncoder();

        const key = await crypto.subtle.importKey(
            "raw",
            encoder.encode(secret),
            "PBKDF2",
            false,
            ["deriveBits"]
        );

        const bits = await crypto.subtle.deriveBits(
            {
                name: "PBKDF2",
                hash: "SHA-256",
                salt: encoder.encode(salt),
                iterations: PBKDF2_ROUNDS
            },
            key,
            256
        );

        return bytesToHex(new Uint8Array(bits));

    }

    async function legacyHash(secret, salt) {

        const data = new TextEncoder().encode(salt + ":" + secret);

        const digest = await crypto.subtle.digest("SHA-256", data);

        return bytesToHex(new Uint8Array(digest));

    }

    async function matchesSecret(secret, salt, hash, kdf) {

        const computed = kdf === "pbkdf2"
            ? await hashPassword(secret, salt)
            : await legacyHash(secret, salt);

        if (computed.length !== String(hash).length) return false;

        let difference = 0;

        for (let i = 0; i < computed.length; i++) {
            difference |= computed.charCodeAt(i) ^ String(hash).charCodeAt(i);
        }

        return difference === 0;

    }

    const COMMON_PASSWORDS = [
        "password", "password1", "password123", "12345678", "123456789",
        "qwerty123", "qwertyuiop", "11111111", "iloveyou1", "admin123",
        "welcome1", "abc12345", "ghana123", "letmein123"
    ];

    // Returns a message if the password is too weak, otherwise "".
    function passwordProblem(password) {

        if (password.length < 8) {
            return "Your password must be at least 8 characters long.";
        }

        if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
            return "Your password must contain both letters and numbers.";
        }

        if (COMMON_PASSWORDS.includes(password.toLowerCase())) {
            return "That password is too common. Please choose a harder one.";
        }

        return "";

    }

    function newSalt() {
        return bytesToHex(crypto.getRandomValues(new Uint8Array(16)));
    }

    function nextPage() {

        const next = new URLSearchParams(window.location.search).get("next");

        return /^[a-z-]+\.html$/.test(next || "") ? next : null;

    }

    function authFeedback(form, message, type) {

        let box = $(".auth-feedback", form);

        if (!box) {
            box = document.createElement("p");
            box.className = "auth-feedback";
            box.setAttribute("role", "alert");
            form.appendChild(box);
        }

        box.textContent = message;
        box.classList.remove("success", "error");
        box.classList.add(type);

    }

    function startSession(email) {

        try {
            localStorage.setItem(SESSION_KEY, email);
        } catch (error) {
            return false;
        }

        touchActivity();

        return true;

    }


    function normaliseAnswer(answer) {
        return String(answer).trim().toLowerCase().replace(/\s+/g, " ");
    }

    function lockedMessage(minutes) {
        return "Too many wrong attempts. Please try again in " +
            minutes + " minute" + (minutes === 1 ? "" : "s") + ".";
    }

    // Keep "?next=" when moving between sign in / create account.

    [["#create-account-link", "signup.html"], ["#signin-link", "account.html"]]
        .forEach(([selector, page]) => {

            const link = $(selector);

            if (link && nextPage()) {
                link.href = page + "?next=" + encodeURIComponent(nextPage());
            }

        });


    // Customers who are already signed in do not need these pages.

    if (isSignedIn() && ($("#register-form") || $("#forgot-form"))) {
        window.location.replace("account.html");
    }


    /* ---------- SIGN IN ---------- */

    loginForm?.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!loginForm.checkValidity()) {
            loginForm.reportValidity();
            return;
        }

        const email = $("#login-email").value.trim().toLowerCase();
        const password = $("#login-password").value;

        const waiting = minutesLocked("login:" + email);

        if (waiting) {
            authFeedback(loginForm, lockedMessage(waiting), "error");
            return;
        }

        const account = readAccounts()[email];

        if (!account) {

            authFeedback(
                loginForm,
                "No account was found for this email. Please create an account first, then sign in.",
                "error"
            );

            return;

        }

        try {

            const valid = await matchesSecret(
                password,
                account.salt,
                account.hash,
                account.kdf
            );

            if (!valid) {

                recordFailure("login:" + email);

                authFeedback(
                    loginForm,
                    "Incorrect password. If you cannot remember it, use \"Forgot password?\" below.",
                    "error"
                );

                return;

            }

        } catch (error) {

            authFeedback(
                loginForm,
                "Sign-in needs a secure (https) connection. Please open the live website link.",
                "error"
            );

            return;

        }

        clearFailures("login:" + email);

        // Upgrade an older account to the stronger scrambling.

        if (account.kdf !== "pbkdf2") {

            try {

                const accounts = readAccounts();

                accounts[email].salt = newSalt();
                accounts[email].hash = await hashPassword(password, accounts[email].salt);
                accounts[email].kdf = "pbkdf2";

                writeAccounts(accounts);

            } catch (error) { /* try again next sign-in */ }

        }

        startSession(email);

        window.location.href = nextPage() || "account.html";

    });


    /* ---------- CREATE ACCOUNT ---------- */

    registerForm?.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!registerForm.checkValidity()) {
            registerForm.reportValidity();
            return;
        }

        const password = $("#register-password").value;

        if (password !== $("#confirm-password").value) {

            authFeedback(registerForm, "The two passwords do not match.", "error");

            return;

        }

        const weakness = passwordProblem(password);

        if (weakness) {

            authFeedback(registerForm, weakness, "error");

            return;

        }

        const email = $("#register-email").value.trim().toLowerCase();
        const accounts = readAccounts();

        if (accounts[email]) {

            authFeedback(
                registerForm,
                "An account with this email already exists. Please sign in instead.",
                "error"
            );

            return;

        }

        try {

            const salt = newSalt();
            const answerSalt = newSalt();

            accounts[email] = {
                name: $("#register-name").value.trim(),
                phone: $("#register-phone").value.trim(),
                country: $("#register-country")?.value || "",
                salt,
                hash: await hashPassword(password, salt),
                kdf: "pbkdf2",
                answerKdf: "pbkdf2",
                question: $("#register-question").value,
                answerSalt,
                answerHash: await hashPassword(
                    normaliseAnswer($("#register-answer").value),
                    answerSalt
                ),
                created: new Date().toISOString()
            };

        } catch (error) {

            authFeedback(
                registerForm,
                "Registration needs a secure (https) connection. Please open the live website link.",
                "error"
            );

            return;

        }

        if (!writeAccounts(accounts) || !startSession(email)) {

            authFeedback(
                registerForm,
                "Your browser blocked saving the account. Please turn off private browsing and try again.",
                "error"
            );

            return;

        }

        window.location.href = nextPage() || "account.html";

    });


    /* ---------- FORGOT PASSWORD ---------- */

    const forgotForm = $("#forgot-form");
    const resetForm = $("#reset-form");
    let resetEmail = "";

    forgotForm?.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!forgotForm.checkValidity()) {
            forgotForm.reportValidity();
            return;
        }

        const email = $("#forgot-email").value.trim().toLowerCase();
        const account = readAccounts()[email];

        if (!account) {

            authFeedback(
                forgotForm,
                "No account was found for this email. Please check the spelling, or create an account.",
                "error"
            );

            return;

        }

        if (!account.question) {

            authFeedback(
                forgotForm,
                "This account was created before password recovery was added, so it has no recovery question. Please message us on WhatsApp and we will help.",
                "error"
            );

            return;

        }

        resetEmail = email;

        $("#reset-question").textContent = account.question;

        forgotForm.hidden = true;
        resetForm.hidden = false;

        $("#reset-answer").focus();

    });

    resetForm?.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!resetForm.checkValidity()) {
            resetForm.reportValidity();
            return;
        }

        const newPassword = $("#reset-password").value;

        if (newPassword !== $("#reset-confirm").value) {

            authFeedback(resetForm, "The two passwords do not match.", "error");

            return;

        }

        const resetWeakness = passwordProblem(newPassword);

        if (resetWeakness) {

            authFeedback(resetForm, resetWeakness, "error");

            return;

        }

        const lockKey = "reset:" + resetEmail;
        const waiting = minutesLocked(lockKey);

        if (waiting) {
            authFeedback(resetForm, lockedMessage(waiting), "error");
            return;
        }

        const accounts = readAccounts();
        const account = accounts[resetEmail];

        try {

            const answerOk = await matchesSecret(
                normaliseAnswer($("#reset-answer").value),
                account.answerSalt,
                account.answerHash,
                account.answerKdf
            );

            if (!answerOk) {

                const left = recordFailure(lockKey);

                authFeedback(
                    resetForm,
                    left > 0
                        ? "That answer is not correct. You have " + left + " attempt" + (left === 1 ? "" : "s") + " left."
                        : lockedMessage(15),
                    "error"
                );

                return;

            }

            account.salt = newSalt();
            account.hash = await hashPassword(newPassword, account.salt);
            account.kdf = "pbkdf2";

        } catch (error) {

            authFeedback(
                resetForm,
                "Password reset needs a secure (https) connection. Please open the live website link.",
                "error"
            );

            return;

        }

        if (!writeAccounts(accounts)) {

            authFeedback(resetForm, "Your browser blocked saving the new password.", "error");

            return;

        }

        clearFailures(lockKey);
        clearFailures("login:" + resetEmail);

        resetForm.hidden = true;
        $("#reset-done").hidden = false;

    });


    // On the sign-in page: show who is signed in, or why sign-in is needed.

    const accountLayout = $(".account-layout");

    if (accountLayout) {

        const user = currentUser();
        const bar = document.createElement("div");
        bar.className = "account-session-bar";

        if (user) {

            bar.innerHTML = `
                <p>
                    You are signed in as
                    <strong>${escapeHTML(user.name || user.email)}</strong>
                    (${escapeHTML(user.email)}).
                </p>
                <div>
                    <a href="products.html" class="button button-primary">Continue Shopping</a>
                    <button type="button" class="button secondary-button" id="sign-out-button">Sign Out</button>
                </div>
            `;

            accountLayout.parentNode.insertBefore(bar, accountLayout);

            $("#sign-out-button")?.addEventListener("click", function () {
                signOut();
                window.location.reload();
            });

            accountLayout.hidden = true;
            accountLayout.style.display = "none";

        } else if (nextPage()) {

            bar.innerHTML = `
                <p>
                    Please sign in to continue. An account is needed to
                    checkout and use your wallet.
                </p>
            `;

            accountLayout.parentNode.insertBefore(bar, accountLayout);

        }

    }


    /* =================================================
       25c. MY DETAILS + SAVED MOBILE MONEY (account.html)
       ---------------------------------------------------
       Customers save their contact and Mobile Money number
       once. Saving or changing the Mobile Money number needs
       the account password, and withdrawals are held for 24
       hours afterwards (see WITHDRAW_HOLD_MS). Saved in this
       browser only, like the rest of the accounts.
    ================================================= */

    (function profileSection() {

        const section = $("#profile-section");
        const user = currentUser();

        if (!section || !user) return;

        section.hidden = false;

        $("#profile-name").value = user.name || "";
        $("#profile-email").value = user.email;
        $("#profile-phone").value = user.phone || "";

        function showMomoStatus() {

            const fresh = currentUser();
            const status = $("#momo-status");

            if (!fresh || !fresh.momo) {
                status.textContent = "No Mobile Money number saved yet.";
                return;
            }

            const hold = withdrawalHoldHours(fresh);

            status.textContent = "Saved: " + describeMomo(fresh.momo) + "." +
                (hold ? " Withdrawals open in about " + hold + " hour" + (hold === 1 ? "" : "s") + "." : " Withdrawals are open.");

            $("#momo-network").value = fresh.momo.network;
            $("#momo-name").value = fresh.momo.name || "";

        }

        showMomoStatus();

        $("#profile-form").addEventListener("submit", function (event) {

            event.preventDefault();

            const form = event.currentTarget;
            const phone = normaliseGhanaNumber($("#profile-phone").value);
            const name = $("#profile-name").value.trim().slice(0, 80);

            if (!name) {
                authFeedback(form, "Please enter your full name.", "error");
                return;
            }

            if (!phone) {
                authFeedback(form, "Please enter a Ghana number such as 024 123 4567.", "error");
                return;
            }

            const accounts = readAccounts();

            accounts[user.email].name = name;
            accounts[user.email].phone = phone;

            authFeedback(
                form,
                writeAccounts(accounts) ? "Details saved." : "Your browser blocked saving. Turn off private browsing and try again.",
                writeAccounts(accounts) ? "success" : "error"
            );

        });

        $("#momo-form").addEventListener("submit", async function (event) {

            event.preventDefault();

            const form = event.currentTarget;

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const number = normaliseGhanaNumber($("#momo-number").value);
            const network = $("#momo-network").value;
            const name = $("#momo-name").value.trim().slice(0, 80);

            if (!number || !MOMO_NETWORKS.includes(network)) {
                authFeedback(form, "Please enter a valid Ghana Mobile Money number such as 024 123 4567.", "error");
                return;
            }

            const lockKey = "momo:" + user.email;
            const waiting = minutesLocked(lockKey);

            if (waiting) {
                authFeedback(form, lockedMessage(waiting), "error");
                return;
            }

            try {

                const ok = await matchesSecret($("#momo-password").value, user.salt, user.hash, user.kdf);

                if (!ok) {

                    const left = recordFailure(lockKey);

                    authFeedback(
                        form,
                        left > 0
                            ? "That password is not correct. You have " + left + " attempt" + (left === 1 ? "" : "s") + " left."
                            : lockedMessage(15),
                        "error"
                    );

                    return;

                }

            } catch (error) {

                authFeedback(form, "Saving needs a secure (https) connection. Please open the live website link.", "error");
                return;

            }

            clearFailures(lockKey);

            const accounts = readAccounts();
            const record = accounts[user.email];
            const changed = !record.momo || record.momo.number !== number;

            record.momo = { network, number, name };

            if (changed) record.momoChangedAt = Date.now();

            if (!writeAccounts(accounts)) {
                authFeedback(form, "Your browser blocked saving. Turn off private browsing and try again.", "error");
                return;
            }

            $("#momo-number").value = "";
            $("#momo-password").value = "";

            authFeedback(
                form,
                changed ? "Mobile Money saved. For your safety, withdrawals open after 24 hours." : "Mobile Money details updated.",
                "success"
            );

            showMomoStatus();

            const next = nextPage();

            if (next) setTimeout(function () { window.location.href = next; }, 1200);

        });

        if (window.location.hash === "#mobile-money") {
            $("#mobile-money").scrollIntoView();
        }

    })();


    // Pre-fill checkout details from the signed-in account.

    (function prefillCheckout() {

        const user = currentUser();

        if (!user || !checkoutForm) return;

        const parts = (user.name || "").split(" ");

        const fill = (selector, value) => {
            const field = $(selector);
            if (field && !field.value && value) field.value = value;
        };

        fill("#checkout-first-name", parts[0]);
        fill("#checkout-last-name", parts.slice(1).join(" "));
        fill("#checkout-email", user.email);
        fill("#checkout-phone", user.phone);

    })();


    /* =================================================
       25b. ADMIN AREA
       ---------------------------------------------------
       HONEST NOTE: with no server, "admin" exists only in
       the browser where it is set up. It is a convenience
       layout for you (price list, margins, customers who
       registered on THIS device). It is not secure against
       a determined person, and it cannot show customers or
       orders from other devices. Real admin access needs a
       backend (for example Firebase). Cost prices are also
       visible to anyone who views this site's source code.
    ================================================= */

    const adminGate = $("#admin-gate");
    const adminPanel = $("#admin-panel");

    // Admins get an extra "Admin" link in the menu on every page.

    if (isAdmin() && $("#main-navigation") && !adminGate) {

        const link = document.createElement("a");

        link.href = "admin.html";
        link.textContent = "Admin";

        $("#main-navigation").appendChild(link);

    }

    if (adminGate && adminPanel) {

        const setupBox = $("#admin-setup-box");
        const loginBox = $("#admin-login-box");
        const changeBox = $("#admin-change-box");
        const setupForm = $("#admin-setup-form");
        const adminLoginForm = $("#admin-login-form");
        const changeForm = $("#admin-change-form");

        let pendingAdmin = "";
        let adminRows = 50;

        function startAdminSession(email) {

            try {
                localStorage.setItem(ADMIN_SESSION_KEY, email);
            } catch (error) {
                return false;
            }

            touchActivity();

            return true;

        }

        function refreshAdmin() {

            const anyAdmin = Object.keys(readAdmins()).length > 0;
            const signedIn = isAdmin();

            adminGate.hidden = signedIn;
            adminPanel.hidden = !signedIn;

            setupBox.hidden = anyAdmin;
            loginBox.hidden = !anyAdmin || Boolean(pendingAdmin);
            changeBox.hidden = !pendingAdmin;

            if (signedIn) renderAdminPanel();

        }

        // ---- First-time setup creates the OWNER ----

        setupForm?.addEventListener("submit", async function (event) {

            event.preventDefault();

            if (!setupForm.checkValidity()) {
                setupForm.reportValidity();
                return;
            }

            const password = $("#admin-setup-password").value;

            if (password !== $("#admin-setup-confirm").value) {
                authFeedback(setupForm, "The two passwords do not match.", "error");
                return;
            }

            const problem = passwordProblem(password);

            if (problem) {
                authFeedback(setupForm, problem, "error");
                return;
            }

            try {

                const email = $("#admin-setup-email").value.trim().toLowerCase();
                const salt = newSalt();

                const admins = {};

                admins[email] = {
                    name: ($("#admin-setup-name")?.value || "").trim() || "Owner",
                    phone: "",
                    role: "owner",
                    title: "Store owner",
                    salt,
                    hash: await hashPassword(password, salt),
                    kdf: "pbkdf2",
                    active: true,
                    mustChange: false,
                    created: new Date().toISOString()
                };

                if (!writeAdmins(admins) || !startAdminSession(email)) {
                    throw new Error("storage");
                }

            } catch (error) {

                authFeedback(
                    setupForm,
                    "Admin setup needs a secure (https) connection and browser storage.",
                    "error"
                );

                return;

            }

            refreshAdmin();

        });

        // ---- Admin sign-in (owner or added admins) ----

        adminLoginForm?.addEventListener("submit", async function (event) {

            event.preventDefault();

            if (!adminLoginForm.checkValidity()) {
                adminLoginForm.reportValidity();
                return;
            }

            const waiting = minutesLocked("admin");

            if (waiting) {
                authFeedback(adminLoginForm, lockedMessage(waiting), "error");
                return;
            }

            const email = $("#admin-login-email").value.trim().toLowerCase();
            const record = readAdmins()[email];

            try {

                const passwordOk = record && record.active
                    ? await matchesSecret(
                        $("#admin-login-password").value,
                        record.salt,
                        record.hash,
                        record.kdf
                    )
                    : false;

                if (!passwordOk) {

                    recordFailure("admin");

                    authFeedback(adminLoginForm, "Incorrect admin email or password.", "error");

                    return;

                }

            } catch (error) {

                authFeedback(
                    adminLoginForm,
                    "Admin sign-in needs a secure (https) connection.",
                    "error"
                );

                return;

            }

            clearFailures("admin");

            // A new admin must choose their own password first.

            if (record.mustChange) {

                pendingAdmin = email;

                refreshAdmin();

                return;

            }

            startAdminSession(email);

            refreshAdmin();

        });

        changeForm?.addEventListener("submit", async function (event) {

            event.preventDefault();

            if (!changeForm.checkValidity()) {
                changeForm.reportValidity();
                return;
            }

            const password = $("#admin-new-password").value;

            if (password !== $("#admin-new-confirm").value) {
                authFeedback(changeForm, "The two passwords do not match.", "error");
                return;
            }

            const problem = passwordProblem(password);

            if (problem) {
                authFeedback(changeForm, problem, "error");
                return;
            }

            const admins = readAdmins();
            const record = admins[pendingAdmin];

            if (!record) return;

            record.salt = newSalt();
            record.hash = await hashPassword(password, record.salt);
            record.kdf = "pbkdf2";
            record.mustChange = false;

            writeAdmins(admins);

            startAdminSession(pendingAdmin);

            pendingAdmin = "";

            refreshAdmin();

        });

        $("#admin-signout")?.addEventListener("click", function () {

            try {
                localStorage.removeItem(ADMIN_SESSION_KEY);
            } catch (error) { /* ignore */ }

            window.location.reload();

        });

        $("#admin-reset")?.addEventListener("click", function () {

            if (!window.confirm(
                "Remove ALL admin accounts (including the owner) from this browser? " +
                "Customer accounts and products are not affected."
            )) return;

            try {
                localStorage.removeItem(ADMINS_KEY);
                localStorage.removeItem(ADMIN_KEY);
                localStorage.removeItem(ADMIN_SESSION_KEY);
            } catch (error) { /* ignore */ }

            window.location.reload();

        });


        // ---- Admin team (owner only) ----

        function generateTempPassword() {

            const letters = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";
            const digits = "23456789";

            const random = limit =>
                crypto.getRandomValues(new Uint32Array(1))[0] % limit;

            const chars = [];

            for (let i = 0; i < 9; i++) chars.push(letters[random(letters.length)]);
            for (let i = 0; i < 3; i++) chars.push(digits[random(digits.length)]);

            for (let i = chars.length - 1; i > 0; i--) {
                const j = random(i + 1);
                [chars[i], chars[j]] = [chars[j], chars[i]];
            }

            return chars.join("");

        }

        function showTempPassword(name, email, password) {

            const box = $("#admin-temp-box");

            box.hidden = false;

            box.innerHTML = `
                <strong>${escapeHTML(name)}</strong> can now sign in at
                <strong>admin.html</strong> with the email
                <strong>${escapeHTML(email)}</strong> and this temporary password:
                <code>${escapeHTML(password)}</code><br>
                It is shown only once. Give it to them privately (for example on WhatsApp).
                They will be asked to choose their own password the first time they sign in.
            `;

        }

        function renderAdminTeam() {

            const block = $("#admin-team-block");

            if (!block) return;

            block.hidden = !isOwner();

            if (!isOwner()) return;

            const admins = Object.entries(readAdmins());

            $("#admin-team-body").innerHTML = admins.map(([email, admin]) => {

                const isOwnerRow = admin.role === "owner";

                return `
                    <tr>
                        <td>${escapeHTML(admin.name)}</td>
                        <td>${escapeHTML(email)}</td>
                        <td>${escapeHTML(admin.phone || "")}</td>
                        <td title="${escapeHTML(admin.notes || "")}">${escapeHTML(admin.title || "Admin")}</td>
                        <td>${isOwnerRow ? "Owner" : (admin.active ? "Active" : "Deactivated")}</td>
                        <td class="admin-actions">
                            ${isOwnerRow ? "" : `
                                <button type="button" class="button secondary-button" data-admin-action="toggle" data-email="${escapeHTML(email)}">
                                    ${admin.active ? "Deactivate" : "Activate"}
                                </button>
                                <button type="button" class="button secondary-button" data-admin-action="reset" data-email="${escapeHTML(email)}">
                                    New password
                                </button>
                                <button type="button" class="button secondary-button" data-admin-action="remove" data-email="${escapeHTML(email)}">
                                    Remove
                                </button>
                            `}
                        </td>
                    </tr>
                `;

            }).join("");

        }

        $("#admin-team-body")?.addEventListener("click", async function (event) {

            const button = event.target.closest("[data-admin-action]");

            if (!button || !isOwner()) return;

            const email = button.dataset.email;
            const admins = readAdmins();
            const record = admins[email];

            if (!record || record.role === "owner") return;

            const action = button.dataset.adminAction;

            if (action === "toggle") {

                record.active = !record.active;

            } else if (action === "remove") {

                if (!window.confirm("Remove " + record.name + " as an admin?")) return;

                delete admins[email];

            } else if (action === "reset") {

                const temporary = generateTempPassword();

                record.salt = newSalt();
                record.hash = await hashPassword(temporary, record.salt);
                record.kdf = "pbkdf2";
                record.mustChange = true;

                showTempPassword(record.name, email, temporary);

            }

            writeAdmins(admins);

            renderAdminTeam();

        });

        const addAdminForm = $("#admin-add-form");

        addAdminForm?.addEventListener("submit", async function (event) {

            event.preventDefault();

            if (!isOwner()) return;

            if (!addAdminForm.checkValidity()) {
                addAdminForm.reportValidity();
                return;
            }

            const name = $("#new-admin-name").value.trim().slice(0, 80);
            const email = $("#new-admin-email").value.trim().toLowerCase();
            const phone = normaliseGhanaNumber($("#new-admin-phone").value);

            if (!phone) {
                authFeedback(addAdminForm, "Please enter a valid Ghana phone number, like 0241234567.", "error");
                return;
            }

            const admins = readAdmins();

            if (admins[email]) {
                authFeedback(addAdminForm, "This email is already an admin.", "error");
                return;
            }

            const temporary = generateTempPassword();
            const salt = newSalt();

            admins[email] = {
                name,
                phone,
                role: "admin",
                title: $("#new-admin-title").value.trim().slice(0, 60) || "Admin",
                notes: $("#new-admin-notes").value.trim().slice(0, 300),
                salt,
                hash: await hashPassword(temporary, salt),
                kdf: "pbkdf2",
                active: true,
                mustChange: true,
                created: new Date().toISOString()
            };

            writeAdmins(admins);

            addAdminForm.reset();

            authFeedback(addAdminForm, "Admin added.", "success");

            showTempPassword(name, email, temporary);

            renderAdminTeam();

        });


        // ---- Price list, customers and stats ----

        function filteredAdminProducts() {

            const term = ($("#admin-search")?.value || "").trim().toLowerCase();
            const category = $("#admin-category")?.value || "all";

            return products.filter(product =>
                (category === "all" || product.category === category) &&
                (!term || product.searchText.includes(term))
            );

        }

        function renderAdminProducts() {

            const list = filteredAdminProducts();
            const shown = list.slice(0, adminRows);

            $("#admin-products-body").innerHTML = shown.map(product => `
                <tr>
                    <td>${escapeHTML(product.name)}</td>
                    <td>${escapeHTML(product.category)}</td>
                    <td>${formatMoney(product.cost)}</td>
                    <td>${formatMoney(product.price)}</td>
                    <td>${formatMoney(product.price - product.cost)}</td>
                </tr>
            `).join("");

            $("#admin-products-note").textContent =
                "Showing " + shown.length + " of " + list.length + " products.";

            $("#admin-more").hidden = shown.length >= list.length;

        }

        function renderAdminCustomers() {

            const customers = Object.entries(readAccounts());
            const owner = isOwner();

            $("#admin-customers-body").innerHTML = customers.length
                ? customers.map(([email, account]) => `
                    <tr>
                        <td>${escapeHTML(account.name)}</td>
                        <td>${escapeHTML(email)}</td>
                        <td>${escapeHTML(account.phone)}</td>
                        <td>${account.momo
                            ? escapeHTML(account.momo.network + " " + maskedNumber(account.momo.number))
                            : "Not added"}</td>
                        <td>${escapeHTML((account.created || "").slice(0, 10))}</td>
                        <td>
                            ${owner ? `<button type="button" class="button secondary-button admin-delete"
                                data-email="${escapeHTML(email)}">Delete</button>` : ""}
                        </td>
                    </tr>
                `).join("")
                : `<tr><td colspan="6">No customers have registered on this device yet.</td></tr>`;

            $$(".admin-delete").forEach(button => {

                button.addEventListener("click", function () {

                    if (!isOwner()) return;

                    if (!window.confirm("Delete the account " + button.dataset.email + "?")) return;

                    const accounts = readAccounts();

                    delete accounts[button.dataset.email];

                    writeAccounts(accounts);

                    renderAdminCustomers();
                    renderAdminStats();

                });

            });

        }

        function renderAdminStats() {

            const count = category =>
                products.filter(product => product.category === category).length;

            const stats = [
                ["Total products", products.length],
                ["Phones", count("phones")],
                ["Computers", count("computers")],
                ["Accessories", count("accessories")],
                ["ICT equipment", count("ict-equipment")],
                ["Books", count("books")],
                ["Customers on this device", Object.keys(readAccounts()).length],
                ["Admins", Object.keys(readAdmins()).length]
            ];

            $("#admin-stats").innerHTML = stats.map(([label, value]) => `
                <div class="admin-stat">
                    <strong>${value}</strong>
                    <span>${escapeHTML(label)}</span>
                </div>
            `).join("");

        }

        function renderAdminPanel() {

            const admin = currentAdmin();

            const welcome = $("#admin-welcome");

            if (welcome && admin) {
                welcome.innerHTML =
                    "You are signed in as <strong>" + escapeHTML(admin.name) + "</strong> (" +
                    (admin.role === "owner" ? "owner" : escapeHTML(admin.title || "admin")) +
                    "). Product cards on the Products page now also show cost and profit.";
            }

            renderAdminStats();
            renderAdminTeam();
            renderAdminCustomers();
            renderAdminProducts();

        }

        $("#admin-search")?.addEventListener("input", function () {
            adminRows = 50;
            renderAdminProducts();
        });

        $("#admin-category")?.addEventListener("change", function () {
            adminRows = 50;
            renderAdminProducts();
        });

        $("#admin-more")?.addEventListener("click", function () {
            adminRows += 100;
            renderAdminProducts();
        });

        $("#admin-export")?.addEventListener("click", function () {

            const quote = value => '"' + String(value).replace(/"/g, '""') + '"';

            const lines = ["id,name,brand,category,cost,price,profit"].concat(
                products.map(product => [
                    product.id,
                    quote(product.name),
                    quote(product.brand),
                    product.category,
                    product.cost,
                    product.price,
                    product.price - product.cost
                ].join(","))
            );

            const url = URL.createObjectURL(
                new Blob([lines.join("\n")], { type: "text/csv" })
            );

            const link = document.createElement("a");

            link.href = url;
            link.download = "tmet-price-list.csv";

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(url);

        });

        refreshAdmin();

    }


    /* =================================================
       26. NEWSLETTER FORM
    ================================================= */

    const newsletterForm = $("#newsletter-form");

    newsletterForm?.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!newsletterForm.checkValidity()) {

            newsletterForm.reportValidity();

            return;

        }

        showFeedback(
            $("#newsletter-feedback"),
            "Newsletter subscriptions are not connected yet.",
            "error"
        );

    });


    /* =================================================
       27. FAQ INTERACTION
    ================================================= */

    const faqItems = $$(".faq-item");

    faqItems.forEach(item => {

        item.addEventListener("toggle", function () {

            if (!item.open) return;

            faqItems.forEach(otherItem => {

                if (otherItem !== item) {
                    otherItem.open = false;
                }

            });

        });

    });


    /* =================================================
       28. SCROLL REVEAL ANIMATIONS
    ================================================= */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion && "IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -30px 0px"
            }
        );


        $$(`
            main section,
            .category-card,
            .product-card,
            .info-card,
            .delivery-card,
            .faq-item
        `).forEach(element => {

            element.classList.add("tmet-reveal");

            revealObserver.observe(element);

        });

    }


    /* =================================================
       29. BOTTOM NAVIGATION
    ================================================= */

    // Each page already marks its active navigation item
    // in its HTML. Do not override that selection here.


    /* =================================================
       29b. WALLET DEPOSIT / WITHDRAW MODAL
       ---------------------------------------------------
       This only runs on wallet.html (every element lookup
       below uses optional chaining, so it does nothing on
       other pages).

       IMPORTANT: this is STRUCTURE ONLY. No real money
       moves yet. Submitting the form shows a clear notice
       instead of charging a card or sending a payout. Once
       a payment provider (for deposits) and a payout API
       (for withdrawals) are connected, replace the
       walletModalForm submit handler below with the real
       API calls — the form fields (amount, method,
       destination) are already set up to collect what
       those APIs will need.
    ================================================= */

    const walletModalOverlay = $("#wallet-modal-overlay");
    const walletModalTitle = $("#wallet-modal-title");
    const walletModalSubtitle = $("#wallet-modal-subtitle");
    const walletModalForm = $("#wallet-modal-form");
    const walletModalClose = $("#wallet-modal-close");
    const walletModalSubmit = $("#wallet-modal-submit");
    const walletModalWarning = $("#wallet-modal-warning");

    const walletMethodLabel = $("#wallet-method-label");
    const walletMethodSelect = $("#wallet-method");
    const walletDestinationGroup = $("#wallet-destination-group");

    const walletDepositButton = $("#wallet-deposit-button");
    const walletWithdrawButton = $("#wallet-withdraw-button");

    let walletModalAction = "deposit";

    // Show which Mobile Money number is saved, right on the wallet page.

    function renderWalletMomo() {

        const summary = $("#wallet-momo-summary");

        if (!summary) return;

        const user = currentUser();

        if (!user || !user.momo) {

            summary.innerHTML = 'No Mobile Money saved yet. <a href="account.html?next=wallet.html#mobile-money">Add it once</a> and we will not ask again.';
            return;

        }

        const hold = withdrawalHoldHours(user);

        summary.textContent = "Mobile Money on file: " + describeMomo(user.momo) + "." +
            (hold ? " Withdrawals open in about " + hold + " hour" + (hold === 1 ? "" : "s") + "." : "");

    }

    renderWalletMomo();


    function walletBlock(action, user) {

        if (!user || !user.momo) {

            return {
                html: 'Please save your Mobile Money number first. <a href="account.html?next=wallet.html#mobile-money">Add Mobile Money</a>'
            };

        }

        if (action === "withdraw") {

            const hold = withdrawalHoldHours(user);

            if (hold) {

                return {
                    text: "For your safety, withdrawals open about " + hold + " hour" + (hold === 1 ? "" : "s") +
                        " after a Mobile Money number is added or changed."
                };

            }

        }

        return null;

    }


    function openWalletModal(action) {

        if (!walletModalOverlay) return;

        walletModalAction = action;

        const user = currentUser();
        const withdraw = action === "withdraw";
        const block = walletBlock(action, user);

        walletModalTitle.textContent = withdraw ? "Withdraw Funds" : "Deposit Funds";

        walletModalSubtitle.textContent = withdraw
            ? "Your balance is sent straight to your saved Mobile Money number."
            : "Add money to your TMET wallet from your saved Mobile Money number, or by card or bank transfer.";

        walletModalSubmit.textContent = withdraw ? "Withdraw to Mobile Money" : "Continue to Payment";

        // Withdrawals go only to the saved Mobile Money number.
        walletMethodSelect.closest(".form-group").hidden = withdraw;
        walletDestinationGroup.hidden = true;

        walletModalForm.reset();

        if (user && user.momo && !withdraw) {

            const momoOption = walletMethodSelect.querySelector('option[value="momo"]');

            if (momoOption) momoOption.textContent = "Mobile Money (" + describeMomo(user.momo) + ")";

        }

        if (block) {

            if (block.html) walletModalWarning.innerHTML = block.html;
            else walletModalWarning.textContent = block.text;

            walletModalWarning.hidden = false;

        } else {

            walletModalWarning.hidden = true;
            walletModalWarning.textContent = "";

        }

        // Withdrawals stop here until Mobile Money is saved and the hold is over.
        walletModalSubmit.disabled = Boolean(withdraw && block);

        walletModalOverlay.classList.add("active");
        walletModalOverlay.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        walletModalClose?.focus();

    }


    function closeWalletModal() {

        if (!walletModalOverlay) return;

        walletModalOverlay.classList.remove("active");
        walletModalOverlay.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }


    walletDepositButton?.addEventListener("click", function () {
        openWalletModal("deposit");
    });


    walletWithdrawButton?.addEventListener("click", function () {
        openWalletModal("withdraw");
    });


    walletModalClose?.addEventListener("click", closeWalletModal);


    walletModalOverlay?.addEventListener("click", function (event) {

        if (event.target === walletModalOverlay) {
            closeWalletModal();
        }

    });


    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            walletModalOverlay?.classList.contains("active")
        ) {
            closeWalletModal();
        }

    });


    walletModalForm?.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!walletModalForm.checkValidity()) {
            walletModalForm.reportValidity();
            return;
        }

        const user = currentUser();
        const withdraw = walletModalAction === "withdraw";
        const method = withdraw ? "momo" : walletMethodSelect.value;

        if (withdraw || method === "momo") {

            const block = walletBlock(walletModalAction, user);

            if (block) {

                if (block.html) walletModalWarning.innerHTML = block.html;
                else walletModalWarning.textContent = block.text;

                walletModalWarning.hidden = false;

                return;

            }

        }

        // No real money moves yet: a payment provider and payout service
        // must be connected first. The saved number (user.momo.number) is
        // what the payout / charge request will use.

        walletModalWarning.hidden = false;

        walletModalWarning.textContent = withdraw
            ? "Your request would go to " + describeMomo(user.momo) + ". Payouts are not connected yet, so no real money has moved."
            : "Payments are not connected yet, so no real money has moved.";

    });


    /* =================================================
       30. INITIALIZE WEBSITE
    ================================================= */

    // Pages that need a signed-in customer.
    const currentPage = window.location.pathname.split("/").pop();

    if (["checkout.html", "wallet.html"].includes(currentPage) && !isSignedIn()) {
        window.location.replace("account.html?next=" + encodeURIComponent(currentPage));
        return;
    }

    // Keep a signed-in session alive while the person is active,
    // and sign out (reload) once they have been idle too long.

    let lastTouch = 0;

    ["click", "keydown", "touchstart", "scroll"].forEach(type => {

        window.addEventListener(type, function () {

            if (Date.now() - lastTouch < 15000) return;

            lastTouch = Date.now();

            try {

                if (
                    localStorage.getItem(SESSION_KEY) ||
                    localStorage.getItem(ADMIN_SESSION_KEY)
                ) touchActivity();

            } catch (error) { /* ignore */ }

        }, { passive: true });

    });

    const hadSession = isSignedIn() || isAdmin();

    setInterval(function () {

        if (hadSession && !isSignedIn() && !isAdmin()) {
            window.location.reload();
        }

    }, 60000);

    addWhatsAppFloat();

    updateFilterButtons();

    renderProducts();

    updateCartCounter();

    renderOverlayCart();

    renderCartPage();

    renderCheckoutSummary();

    updateHeader();

    updateBackToTop();


    // Support category links that use URL query parameters.

    $$(".category-card a, [data-category-link]").forEach(button => {

        button.addEventListener("click", function () {

            const category =
                button.dataset.categoryLink ||
                button.dataset.category;

            if (category) {
                sessionStorage.setItem(
                    "tmet-selected-category",
                    category
                );
            }

        });

    });


    console.log(
        "TMET Technologies Version 4.0 initialized."
    );

});
