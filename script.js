/* =====================================================
   TMET TECHNOLOGIES
   MULTI-PAGE ONLINE STORE
   Version 2.0
===================================================== */


/* =====================================================
   1. BUSINESS CONFIGURATION
===================================================== */

const TMET_CONFIG = {
    whatsappNumber: "+233 598 623 394",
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
   The model names are real, current products. The COST
   PRICES (in Ghana cedis) are rough AI estimates of market
   prices so the store looks complete today. Before you take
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

const AVAILABLE_PHOTOS = new Set([
    // "iphone-17-pro-max",
    // "hp-pavilion-15",
]);

const products = (() => {

    const catalogue = [];

    // The markup applied to every cost price. 0.10 = 10%.
    const MARKUP = 0.10;

    function slugify(text) {
        return String(text)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
    }

    const placeholderColours = {
        phones: ["#0B3A78", "#1D6FD6"],
        computers: ["#071B3A", "#2A4F8F"],
        accessories: ["#4A1D6B", "#8A4FD0"],
        "ict-equipment": ["#0F4D4A", "#1F9A8F"],
        books: ["#6B3B12", "#C9822B"]
    };

    // A neat on-brand card used when no real photo exists yet.
    function placeholderImage(name, category, brand) {

        const colours = placeholderColours[category] || placeholderColours.computers;

        const words = String(name).split(" ");
        const lines = [];
        let line = "";

        words.forEach(word => {
            if ((line + " " + word).trim().length > 22) {
                lines.push(line.trim());
                line = word;
            } else {
                line = (line + " " + word).trim();
            }
        });

        if (line) lines.push(line);

        const shown = lines.slice(0, 4);
        const esc = s => String(s)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        const text = shown.map((l, i) =>
            `<text x="300" y="${250 + i * 46}" text-anchor="middle" ` +
            `font-family="Arial,sans-serif" font-size="36" font-weight="700" ` +
            `fill="#fff">${esc(l)}</text>`
        ).join("");

        const svg =
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">` +
            `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
            `<stop offset="0" stop-color="${colours[0]}"/>` +
            `<stop offset="1" stop-color="${colours[1]}"/></linearGradient></defs>` +
            `<rect width="600" height="450" fill="url(#g)"/>` +
            `<text x="300" y="130" text-anchor="middle" font-family="Arial,sans-serif" ` +
            `font-size="26" letter-spacing="6" fill="#ffffffb0">${esc((brand || "TMET").toUpperCase())}</text>` +
            text +
            `<text x="300" y="418" text-anchor="middle" font-family="Arial,sans-serif" ` +
            `font-size="18" fill="#ffffff90">TMET Technologies</text></svg>`;

        return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);

    }

    function addProduct({ name, brand, category, description, cost, photo }) {

        const slug = photo ? slugify(photo) : "";
        const placeholder = placeholderImage(name, category, brand);

        catalogue.push({
            id: catalogue.length + 1,
            name,
            brand: brand || "",
            category,
            description,
            cost: Math.round(Number(cost)),
            price: Math.round(Number(cost) * (1 + MARKUP)),
            photo: slug,
            placeholder,
            image: slug && AVAILABLE_PHOTOS.has(slug)
                ? `images/products/${slug}.jpg`
                : placeholder
        });

    }

    // Each storage / memory tier costs a little more than the last.
    const TIER = [1, 1.12, 1.3, 1.58];

    function phone(brand, model, base, tiers, description) {
        tiers.forEach((tier, i) => {
            addProduct({
                name: `${brand} ${model} ${tier}`,
                brand,
                category: "phones",
                description: `${description} This listing: ${tier}.`,
                cost: base * TIER[i],
                photo: `${brand} ${model}`
            });
        });
    }

    function computer(brand, model, base, configs, description) {
        configs.forEach(([spec, extra]) => {
            addProduct({
                name: `${brand} ${model} (${spec})`,
                brand,
                category: "computers",
                description: `${description} This listing: ${spec}.`,
                cost: base + extra,
                photo: `${brand} ${model}`
            });
        });
    }

    function single(category, brand, name, cost, description) {
        addProduct({
            name,
            brand,
            category,
            description,
            cost,
            photo: name
        });
    }


    /* ---------------------------------------------------
       2a. PHONES - Apple
    --------------------------------------------------- */

    const S3 = ["256GB", "512GB", "1TB"];
    const S3s = ["128GB", "256GB", "512GB"];
    const S4 = ["128GB", "256GB", "512GB", "1TB"];

    phone("Apple", "iPhone 18 Pro Max", 25500, S3,
        "Apple's newest and largest Pro iPhone, launched in 2026. Built for people who want the top of the range: the biggest screen, the strongest cameras and the longest battery life in the line-up. Ideal for photography, video and heavy daily use.");
    phone("Apple", "iPhone 18 Pro", 22500, S3,
        "The 2026 Pro iPhone in the more compact size. Offers Apple's latest Pro-level performance and camera system in a body that is easier to carry and use with one hand.");
    phone("Apple", "iPhone Air", 17500, S3,
        "Apple's ultra-thin iPhone with a large 6.5-inch display and a very light titanium frame. A good pick if you want a big screen without the bulk of a Pro model.");
    phone("Apple", "iPhone 17 Pro Max", 23000, [...S3, "2TB"],
        "2025 flagship with the A19 Pro chip, a 6.9-inch ProMotion display, a triple rear camera system with 8x optical-quality zoom and class-leading battery life. A top choice for creators and power users.");
    phone("Apple", "iPhone 17 Pro", 20500, S3,
        "6.3-inch Pro iPhone with the A19 Pro chip, a durable aluminium unibody design with improved cooling, and a three-camera system with 48MP sensors. Fast, capable and easy to hold.");
    phone("Apple", "iPhone 17", 15000, ["256GB", "512GB"],
        "The standard 2025 iPhone with a bright 6.3-inch 120Hz display, A19 chip, a 48MP dual camera system and a 18MP front camera. Starts at 256GB so there is plenty of room for photos and apps.");
    phone("Apple", "iPhone 16e", 9500, S3s,
        "Apple's value-focused iPhone with the A18 chip, a 6.1-inch OLED display, USB-C and Apple Intelligence support. Great battery life at a lower price.");
    phone("Apple", "iPhone 16 Pro Max", 19500, S3,
        "6.9-inch Pro display, A18 Pro chip, a 48MP camera system with 5x telephoto and the Camera Control button. Excellent for video and long battery days.");
    phone("Apple", "iPhone 16 Pro", 16500, S4,
        "6.3-inch titanium Pro iPhone with the A18 Pro chip, 4K 120fps video recording and a 5x telephoto camera. Powerful and compact.");
    phone("Apple", "iPhone 16 Plus", 12800, S3s,
        "Large 6.7-inch screen with the A18 chip and an all-day battery. A good fit if you watch a lot of video or play games.");
    phone("Apple", "iPhone 16", 11500, S3s,
        "A18 chip, 6.1-inch Super Retina XDR display, a 48MP Fusion camera and the new Camera Control button. A well-rounded everyday iPhone.");
    phone("Apple", "iPhone 15 Pro Max", 15500, S3,
        "Titanium design, A17 Pro chip, 6.7-inch display and a 5x telephoto camera - still a very capable flagship with USB-C.");
    phone("Apple", "iPhone 15 Pro", 12500, S4,
        "Lightweight titanium frame, A17 Pro chip and a 48MP main camera. A strong performer for both work and gaming.");
    phone("Apple", "iPhone 15 Plus", 9800, S3s,
        "6.7-inch display, A16 Bionic chip, Dynamic Island and USB-C. Excellent battery life at a more affordable price.");
    phone("Apple", "iPhone 15", 8800, S3s,
        "A16 Bionic chip, Dynamic Island, a 48MP main camera and USB-C charging. A popular and dependable all-rounder.");
    phone("Apple", "iPhone 14 Pro Max", 10500, S4,
        "6.7-inch ProMotion display with Always-On, A16 Bionic chip and a 48MP camera. A premium experience at a reduced price.");
    phone("Apple", "iPhone 14 Pro", 9200, S4,
        "6.1-inch Pro display, Dynamic Island and a 48MP main camera with excellent low-light photos.");
    phone("Apple", "iPhone 14 Plus", 7200, S3s,
        "Big 6.7-inch screen and a very long battery life with the A15 Bionic chip.");
    phone("Apple", "iPhone 14", 6200, S3s,
        "A15 Bionic chip, a great dual camera with Photonic Engine and crash detection. Smooth and reliable for everyday use.");
    phone("Apple", "iPhone 13 Pro Max", 7800, S4,
        "6.7-inch ProMotion 120Hz display, A15 Bionic chip and a triple camera with macro mode. Still an excellent flagship.");
    phone("Apple", "iPhone 13 Pro", 6800, S4,
        "6.1-inch ProMotion display, stainless steel frame and a triple camera system.");
    phone("Apple", "iPhone 13", 4900, S3s,
        "A15 Bionic chip, a bright OLED display and a strong dual camera. One of the best-value iPhones available.");
    phone("Apple", "iPhone 13 mini", 4000, S3s,
        "A compact 5.4-inch iPhone with the same A15 Bionic chip as the iPhone 13. Perfect for people who prefer a small phone.");
    phone("Apple", "iPhone 12 Pro Max", 5800, ["128GB", "256GB", "512GB"],
        "6.7-inch OLED display, 5G, a triple camera and LiDAR scanner for better low-light focus.");
    phone("Apple", "iPhone 12 Pro", 4900, ["128GB", "256GB", "512GB"],
        "Stainless steel design, A14 Bionic chip, 5G and a triple camera system with LiDAR.");
    phone("Apple", "iPhone 12", 3600, ["64GB", "128GB", "256GB"],
        "A14 Bionic chip, OLED display and 5G in a slim design. A solid budget way into modern iPhone features.");
    phone("Apple", "iPhone 11 Pro Max", 3900, ["64GB", "256GB", "512GB"],
        "6.5-inch OLED display, triple camera and very long battery life. A premium classic at a friendly price.");
    phone("Apple", "iPhone 11 Pro", 3400, ["64GB", "256GB", "512GB"],
        "5.8-inch OLED display with a triple camera system and the A13 Bionic chip.");
    phone("Apple", "iPhone 11", 2700, ["64GB", "128GB", "256GB"],
        "6.1-inch Liquid Retina display, dual camera with Night mode and the A13 Bionic chip. A reliable entry-level iPhone.");
    phone("Apple", "iPhone XS Max", 2600, ["64GB", "256GB", "512GB"],
        "Large 6.5-inch OLED display, dual camera and Face ID. A budget-friendly option for a big-screen iPhone.");
    phone("Apple", "iPhone XS", 2200, ["64GB", "256GB", "512GB"],
        "5.8-inch OLED display, A12 Bionic chip and dual cameras in a compact body.");
    phone("Apple", "iPhone XR", 1800, ["64GB", "128GB", "256GB"],
        "6.1-inch Liquid Retina display, A12 Bionic chip and Face ID with a long-lasting battery. The most affordable way to own a Face ID iPhone.");
    phone("Apple", "iPhone SE (3rd Gen)", 2800, ["64GB", "128GB", "256GB"],
        "Compact 4.7-inch iPhone with Touch ID and the A15 Bionic chip. Small, fast and affordable.");


    /* ---------------------------------------------------
       2b. PHONES - Samsung, Google and others
    --------------------------------------------------- */

    phone("Samsung", "Galaxy S25 Ultra", 19000, S3,
        "Samsung's 2025 flagship with a 6.9-inch AMOLED display, built-in S Pen, a 200MP main camera and Galaxy AI features. Powered by the Snapdragon 8 Elite for Galaxy.");
    phone("Samsung", "Galaxy S25+", 14000, ["256GB", "512GB"],
        "6.7-inch Dynamic AMOLED 2X display with Galaxy AI, a powerful triple camera and fast charging.");
    phone("Samsung", "Galaxy S25", 11500, ["128GB", "256GB", "512GB"],
        "Compact 6.2-inch flagship with Galaxy AI, a bright 120Hz display and a strong triple camera.");
    phone("Samsung", "Galaxy S24 Ultra", 15500, S3,
        "Titanium frame, 6.8-inch display, S Pen and a 200MP camera with 100x Space Zoom. A premium Android phone for productivity and photography.");
    phone("Samsung", "Galaxy S24+", 11500, ["256GB", "512GB"],
        "6.7-inch QHD+ display and Galaxy AI features with an excellent camera.");
    phone("Samsung", "Galaxy S24", 9000, ["128GB", "256GB", "512GB"],
        "Compact flagship with a 6.2-inch 120Hz display, Galaxy AI and a versatile triple camera.");
    phone("Samsung", "Galaxy S24 FE", 7500, ["128GB", "256GB"],
        "Flagship features at a lower price: 6.7-inch AMOLED display, triple camera and Galaxy AI.");
    phone("Samsung", "Galaxy S23 Ultra", 10500, ["256GB", "512GB"],
        "6.8-inch display, S Pen and a 200MP camera - still a top-tier performer.");
    phone("Samsung", "Galaxy S23", 6500, ["128GB", "256GB"],
        "A compact, fast flagship with a great camera and a bright AMOLED display.");
    phone("Samsung", "Galaxy Z Fold7", 28000, ["256GB", "512GB", "1TB"],
        "Samsung's thin, light foldable with a large inner screen for multitasking, a 200MP main camera and Galaxy AI. Opens like a small tablet.");
    phone("Samsung", "Galaxy Z Flip7", 14500, ["256GB", "512GB"],
        "Pocket-sized foldable with a bigger cover screen so you can reply, navigate and take selfies without unfolding.");
    phone("Samsung", "Galaxy Z Fold6", 20500, ["256GB", "512GB", "1TB"],
        "Foldable with a 7.6-inch inner display, strong multitasking and a durable build.");
    phone("Samsung", "Galaxy Z Flip6", 10500, ["256GB", "512GB"],
        "Fashionable clamshell foldable with a useful cover screen and Galaxy AI features.");
    phone("Samsung", "Galaxy A56", 5200, ["8GB RAM / 128GB", "8GB RAM / 256GB", "12GB RAM / 256GB"],
        "Mid-range Galaxy with a 6.7-inch Super AMOLED 120Hz display, a 50MP camera and long software support.");
    phone("Samsung", "Galaxy A36", 4200, ["8GB RAM / 128GB", "8GB RAM / 256GB"],
        "5G Galaxy A-series with a bright AMOLED display, 50MP camera and fast charging.");
    phone("Samsung", "Galaxy A26", 3200, ["6GB RAM / 128GB", "8GB RAM / 256GB"],
        "Affordable 5G Galaxy with a 6.7-inch AMOLED display and a 50MP main camera.");
    phone("Samsung", "Galaxy A16", 2200, ["4GB RAM / 128GB", "6GB RAM / 128GB", "8GB RAM / 256GB"],
        "Value Galaxy with a 6.7-inch Super AMOLED display, large battery and 6 years of software updates.");
    phone("Samsung", "Galaxy A06", 1250, ["4GB RAM / 64GB", "4GB RAM / 128GB", "6GB RAM / 128GB"],
        "Entry-level Galaxy with a big battery and a large display for everyday calls, WhatsApp and video.");
    phone("Samsung", "Galaxy A55", 4600, ["8GB RAM / 128GB", "8GB RAM / 256GB", "12GB RAM / 256GB"],
        "Metal-frame mid-ranger with a 6.6-inch AMOLED display and a stabilised 50MP camera.");
    phone("Samsung", "Galaxy A35", 3500, ["6GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"],
        "Reliable 5G mid-range Galaxy with a vibrant AMOLED screen and a 50MP camera.");
    phone("Samsung", "Galaxy A15", 1900, ["4GB RAM / 128GB", "6GB RAM / 128GB", "8GB RAM / 256GB"],
        "Budget Galaxy with a 6.5-inch AMOLED display and a 50MP main camera.");
    phone("Google", "Pixel 10 Pro", 17500, ["256GB", "512GB", "1TB"],
        "Google's 2025 Pro phone with the Tensor G5 chip, a superb camera and the best of Google AI features.");
    phone("Google", "Pixel 10", 12500, ["128GB", "256GB"],
        "The core 2025 Pixel with a refined camera system, clean Android and seven years of updates.");
    phone("Google", "Pixel 9 Pro", 12500, ["128GB", "256GB", "512GB"],
        "Pro camera system with a high-quality display and Gemini AI features built in.");
    phone("Google", "Pixel 9", 9000, ["128GB", "256GB"],
        "Slim flagship with excellent photos, a smooth display and clean Android.");
    phone("Google", "Pixel 8a", 5200, ["128GB", "256GB"],
        "Affordable Pixel with a great camera and seven years of software updates.");
    phone("Xiaomi", "15 Ultra", 14500, ["12GB RAM / 256GB", "16GB RAM / 512GB"],
        "Camera-focused flagship co-engineered with Leica, with a quad rear camera and a premium build.");
    phone("Xiaomi", "15", 8500, ["12GB RAM / 256GB", "12GB RAM / 512GB"],
        "Compact flagship with a Leica camera, a bright display and ultra-fast charging.");
    phone("Xiaomi", "Redmi Note 14 Pro", 3300, ["8GB RAM / 256GB", "12GB RAM / 512GB"],
        "A popular mid-range phone with a 6.67-inch AMOLED display, a 200MP camera and fast charging.");
    phone("Xiaomi", "Redmi 14C", 1250, ["4GB RAM / 128GB", "6GB RAM / 128GB", "8GB RAM / 256GB"],
        "Budget phone with a large 6.88-inch screen and a long-lasting 5160mAh battery.");
    phone("Xiaomi", "Poco X7 Pro", 3500, ["8GB RAM / 256GB", "12GB RAM / 512GB"],
        "Performance-focused phone with a bright AMOLED display and fast charging for gaming.");
    phone("Tecno", "Camon 40 Pro", 3000, ["8GB RAM / 256GB", "12GB RAM / 512GB"],
        "Camera-focused phone with a curved AMOLED display and a strong selfie camera.");
    phone("Tecno", "Spark 40 Pro", 1900, ["8GB RAM / 128GB", "8GB RAM / 256GB"],
        "Stylish phone with a large display, big battery and plenty of storage for everyday use.");
    phone("Tecno", "Spark 30", 1400, ["4GB RAM / 128GB", "8GB RAM / 128GB", "8GB RAM / 256GB"],
        "Affordable phone with a smooth display and good battery life.");
    phone("Tecno", "Pova 7", 2300, ["8GB RAM / 128GB", "8GB RAM / 256GB"],
        "Gaming-friendly phone with a big battery and a lighted back design.");
    phone("Infinix", "Note 50", 2400, ["8GB RAM / 128GB", "8GB RAM / 256GB"],
        "Large-display phone with a long-lasting battery and fast charging.");
    phone("Infinix", "Hot 50 Pro", 1700, ["8GB RAM / 128GB", "8GB RAM / 256GB"],
        "Slim phone with a smooth display and good performance at a low price.");
    phone("Infinix", "Zero 40", 3300, ["8GB RAM / 256GB", "12GB RAM / 256GB"],
        "Camera-focused phone with a curved AMOLED display and 4K video recording.");
    phone("Infinix", "Smart 9", 950, ["3GB RAM / 64GB", "4GB RAM / 128GB"],
        "Entry-level phone with a large screen and big battery for everyday calls and social apps.");
    phone("Oppo", "Reno 13", 4500, ["12GB RAM / 256GB", "12GB RAM / 512GB"],
        "Portrait-focused phone with a vibrant AMOLED display and fast charging.");
    phone("Oppo", "A5 Pro", 2300, ["6GB RAM / 128GB", "8GB RAM / 256GB"],
        "Rugged and water-resistant mid-range phone with a large battery.");
    phone("OnePlus", "13", 10500, ["12GB RAM / 256GB", "16GB RAM / 512GB"],
        "Flagship with a high-end display, strong battery life and very fast charging.");
    phone("Nothing", "Phone (3a)", 4200, ["8GB RAM / 128GB", "12GB RAM / 256GB"],
        "Distinctive design with the Glyph interface, a clean software experience and a triple camera.");
    phone("Itel", "A80", 900, ["4GB RAM / 128GB", "6GB RAM / 256GB"],
        "Affordable phone with a large display and plenty of storage for everyday use.");
    phone("Itel", "P55", 1100, ["6GB RAM / 128GB", "8GB RAM / 256GB"],
        "Reliable budget phone with a large battery and a smooth display.");


    /* ---------------------------------------------------
       2c. COMPUTERS - Apple
    --------------------------------------------------- */

    computer("Apple", "MacBook Air 13 M4", 12500, [
        ["M4 / 16GB / 256GB", 0], ["M4 / 16GB / 512GB", 1800], ["M4 / 24GB / 512GB", 3400]
    ], "Apple's 2025 thin-and-light laptop with the M4 chip, a 13.6-inch Liquid Retina display, a 12MP Center Stage camera and up to 18 hours of battery life. Silent fanless design.");
    computer("Apple", "MacBook Air 15 M4", 15500, [
        ["M4 / 16GB / 256GB", 0], ["M4 / 16GB / 512GB", 1800], ["M4 / 24GB / 512GB", 3400]
    ], "The larger 15.3-inch MacBook Air with the M4 chip, great speakers and an all-day battery. More screen for multitasking, still very light.");
    computer("Apple", "MacBook Air 13 M3", 10500, [
        ["M3 / 8GB / 256GB", 0], ["M3 / 16GB / 512GB", 2800]
    ], "The M3 MacBook Air is fast, quiet and lasts all day. A great student and office laptop.");
    computer("Apple", "MacBook Air 13 M2", 8800, [
        ["M2 / 8GB / 256GB", 0], ["M2 / 8GB / 512GB", 1500], ["M2 / 16GB / 512GB", 2800]
    ], "Redesigned MacBook Air with the M2 chip, a bright 13.6-inch display and MagSafe charging.");
    computer("Apple", "MacBook Air 13 M1", 6500, [
        ["M1 / 8GB / 256GB", 0], ["M1 / 8GB / 512GB", 1300]
    ], "The classic M1 MacBook Air: very efficient, silent and still fast for everyday work and study.");
    computer("Apple", "MacBook Pro 14 M5", 19500, [
        ["M5 / 16GB / 512GB", 0], ["M5 / 24GB / 1TB", 4200]
    ], "The 14-inch MacBook Pro with Apple's M5 chip: a brilliant Liquid Retina XDR display, strong speakers and long battery life for demanding work.");
    computer("Apple", "MacBook Pro 14 M4 Pro", 24500, [
        ["M4 Pro / 24GB / 512GB", 0], ["M4 Pro / 24GB / 1TB", 2600], ["M4 Pro / 48GB / 1TB", 7200]
    ], "Pro-level performance for developers, editors and designers with a Liquid Retina XDR display and many ports including HDMI and an SD card slot.");
    computer("Apple", "MacBook Pro 16 M4 Pro", 29500, [
        ["M4 Pro / 24GB / 512GB", 0], ["M4 Pro / 48GB / 1TB", 7800]
    ], "The 16-inch MacBook Pro with a large XDR display, long battery life and desktop-class performance for video editing and software development.");
    computer("Apple", "MacBook Pro 16 M4 Max", 40500, [
        ["M4 Max / 48GB / 1TB", 0], ["M4 Max / 64GB / 2TB", 6800]
    ], "Apple's most powerful laptop for 3D, video and machine-learning work.");
    computer("Apple", "iMac 24 M4", 15500, [
        ["M4 / 16GB / 256GB", 0], ["M4 / 16GB / 512GB", 2400]
    ], "All-in-one desktop with a 24-inch 4.5K Retina display, a 12MP Center Stage camera and a studio-quality speaker system.");
    computer("Apple", "Mac mini M4", 8800, [
        ["M4 / 16GB / 256GB", 0], ["M4 / 16GB / 512GB", 1800], ["M4 Pro / 24GB / 512GB", 6200]
    ], "A tiny, powerful desktop. Just add your own monitor, keyboard and mouse.");


    /* ---------------------------------------------------
       2d. COMPUTERS - HP
    --------------------------------------------------- */

    computer("HP", "Pavilion 15", 4600, [
        ["Core i5 / 8GB / 512GB SSD", 0], ["Core i5 / 16GB / 512GB SSD", 700], ["Core i7 / 16GB / 1TB SSD", 2200]
    ], "Everyday laptop with a 15.6-inch Full HD display, a comfortable keyboard and strong performance for work, school and streaming.");
    computer("HP", "Pavilion Aero 13", 6200, [
        ["Ryzen 5 / 16GB / 512GB SSD", 0], ["Ryzen 7 / 16GB / 1TB SSD", 1800]
    ], "A very light 13.3-inch laptop under 1kg with a 16:10 display, perfect for people on the move.");
    computer("HP", "Envy x360 14", 7800, [
        ["Core Ultra 5 / 16GB / 512GB SSD", 0], ["Core Ultra 7 / 16GB / 1TB SSD", 2400]
    ], "A 2-in-1 convertible with a touchscreen, a premium metal build and long battery life. Use it as a laptop, tablet or presentation stand.");
    computer("HP", "Spectre x360 14", 12500, [
        ["Core Ultra 7 / 16GB / 1TB SSD", 0], ["Core Ultra 7 / 32GB / 2TB SSD", 3600]
    ], "HP's premium convertible with a 3K OLED touchscreen and a gem-cut aluminium chassis.");
    computer("HP", "EliteBook 840 G11", 9200, [
        ["Core Ultra 5 / 16GB / 512GB SSD", 0], ["Core Ultra 7 / 32GB / 1TB SSD", 3600]
    ], "Business-class laptop with strong security features, a durable build and a great keyboard for all-day work.");
    computer("HP", "ProBook 450 G10", 5200, [
        ["Core i5 / 8GB / 256GB SSD", 0], ["Core i5 / 16GB / 512GB SSD", 900], ["Core i7 / 16GB / 1TB SSD", 2200]
    ], "Reliable business laptop for offices and schools with a full-size keyboard and numeric keypad.");
    computer("HP", "15s Laptop", 3200, [
        ["Core i3 / 8GB / 256GB SSD", 0], ["Ryzen 5 / 8GB / 512GB SSD", 700], ["Core i5 / 16GB / 512GB SSD", 1200]
    ], "Affordable 15.6-inch laptop for browsing, Office work, online classes and entertainment.");
    computer("HP", "Victus 16", 7600, [
        ["Ryzen 5 / RTX 4050 / 16GB / 512GB", 0], ["Core i7 / RTX 4060 / 16GB / 1TB", 3400]
    ], "Gaming laptop with a dedicated NVIDIA graphics card, a 16.1-inch display and strong cooling for smooth gaming and creative work.");
    computer("HP", "OMEN 16", 11500, [
        ["Core i7 / RTX 4060 / 16GB / 1TB", 0], ["Core i9 / RTX 4070 / 32GB / 1TB", 5500]
    ], "A powerful gaming laptop with a high-refresh display and advanced cooling for high frame rates.");
    computer("HP", "OMEN Transcend 14", 15500, [
        ["Core Ultra 9 / RTX 4060 / 32GB / 1TB", 0]
    ], "A slim, portable gaming laptop with an OLED display.");
    computer("HP", "ZBook Firefly 14 G11", 12500, [
        ["Core Ultra 7 / 32GB / 1TB SSD", 0]
    ], "Mobile workstation for engineers and designers who need certified professional performance.");
    computer("HP", "Dragonfly G4", 14500, [
        ["Core i7 / 16GB / 512GB SSD", 0], ["Core i7 / 32GB / 1TB SSD", 3200]
    ], "Premium ultra-light business laptop with excellent audio and a bright 3:2 display.");


    /* ---------------------------------------------------
       2e. COMPUTERS - Dell
    --------------------------------------------------- */

    computer("Dell", "XPS 13", 12500, [
        ["Core Ultra 7 / 16GB / 512GB", 0], ["Core Ultra 7 / 32GB / 1TB", 4200]
    ], "Premium ultra-portable laptop with an edge-to-edge display, a CNC-machined aluminium body and a refined keyboard.");
    computer("Dell", "XPS 15", 17500, [
        ["Core i7 / 16GB / 512GB", 0], ["Core i9 / 32GB / 1TB", 5200]
    ], "Creator laptop with a 15.6-inch display and a dedicated graphics card for photo, video and design work.");
    computer("Dell", "Inspiron 15 3530", 4500, [
        ["Core i5 / 8GB / 512GB SSD", 0], ["Core i7 / 16GB / 1TB SSD", 2200]
    ], "Dependable everyday laptop for school, work and entertainment.");
    computer("Dell", "Inspiron 14 Plus", 7200, [
        ["Core Ultra 7 / 16GB / 512GB", 0], ["Core Ultra 7 / 32GB / 1TB", 3000]
    ], "Modern 14-inch laptop with a 2.2K display and strong performance for students and professionals.");
    computer("Dell", "Latitude 5540", 6200, [
        ["Core i5 / 16GB / 512GB SSD", 0], ["Core i7 / 16GB / 1TB SSD", 2200]
    ], "Business laptop with excellent build quality, security options and a comfortable keyboard.");
    computer("Dell", "Latitude 7440", 9800, [
        ["Core i7 / 16GB / 512GB SSD", 0], ["Core i7 / 32GB / 1TB SSD", 3200]
    ], "Premium business ultrabook that is thin, light and robust.");
    computer("Dell", "Vostro 3520", 4100, [
        ["Core i3 / 8GB / 256GB SSD", 0], ["Core i5 / 8GB / 512GB SSD", 900], ["Core i5 / 16GB / 1TB SSD", 1800]
    ], "Value business laptop for small offices and students.");
    computer("Dell", "G15 Gaming", 7800, [
        ["Ryzen 7 / RTX 4050 / 16GB / 512GB", 0], ["Ryzen 7 / RTX 4060 / 16GB / 1TB", 2600]
    ], "Affordable gaming laptop with a 15.6-inch 120Hz display and strong cooling.");
    computer("Dell", "Alienware m16 R2", 22500, [
        ["Core Ultra 7 / RTX 4070 / 16GB / 1TB", 0], ["Core Ultra 9 / RTX 4080 / 32GB / 2TB", 9500]
    ], "High-performance gaming laptop with a 16-inch QHD+ 240Hz display and advanced cooling.");
    computer("Dell", "Precision 5680", 24500, [
        ["Core i7 / RTX 2000 Ada / 32GB / 1TB", 0]
    ], "Mobile workstation for CAD, 3D and engineering workloads.");


    /* ---------------------------------------------------
       2f. COMPUTERS - Lenovo
    --------------------------------------------------- */

    computer("Lenovo", "ThinkPad X1 Carbon Gen 12", 15500, [
        ["Core Ultra 7 / 16GB / 512GB", 0], ["Core Ultra 7 / 32GB / 1TB", 3800]
    ], "The legendary ultralight business laptop, weighing about 1.1kg with a world-class keyboard and military-grade durability.");
    computer("Lenovo", "ThinkPad T14 Gen 5", 8200, [
        ["Core Ultra 5 / 16GB / 512GB", 0], ["Core Ultra 7 / 32GB / 1TB", 3200]
    ], "Dependable business workhorse with a great keyboard, strong security and excellent ports.");
    computer("Lenovo", "ThinkPad E14", 4800, [
        ["Core i5 / 8GB / 256GB SSD", 0], ["Core i5 / 16GB / 512GB SSD", 900], ["Core i7 / 16GB / 1TB SSD", 2300]
    ], "Affordable ThinkPad with the classic keyboard and a durable build.");
    computer("Lenovo", "ThinkPad L14", 5400, [
        ["Core i5 / 16GB / 512GB SSD", 0]
    ], "Solid business laptop built for the office and everyday work.");
    computer("Lenovo", "IdeaPad Slim 3", 3300, [
        ["Core i3 / 8GB / 256GB SSD", 0], ["Ryzen 5 / 8GB / 512GB SSD", 800], ["Core i5 / 16GB / 512GB SSD", 1300]
    ], "Slim, affordable laptop for students and home users.");
    computer("Lenovo", "IdeaPad Slim 5", 5600, [
        ["Ryzen 5 / 16GB / 512GB", 0], ["Core Ultra 7 / 16GB / 1TB", 2200]
    ], "Premium-feeling thin laptop with a bright OLED display and a long battery life.");
    computer("Lenovo", "Yoga Slim 7", 9500, [
        ["Core Ultra 7 / 16GB / 1TB", 0]
    ], "Elegant thin-and-light laptop with a great display and powerful performance.");
    computer("Lenovo", "Yoga 9i 2-in-1", 14500, [
        ["Core Ultra 7 / 16GB / 1TB", 0]
    ], "Premium 2-in-1 with a rotating soundbar hinge and an OLED touchscreen.");
    computer("Lenovo", "Legion 5i", 9800, [
        ["Core i7 / RTX 4060 / 16GB / 512GB", 0], ["Core i7 / RTX 4070 / 32GB / 1TB", 4200]
    ], "Gaming laptop with a 16-inch 165Hz display and excellent thermal performance.");
    computer("Lenovo", "Legion Pro 7i", 19500, [
        ["Core i9 / RTX 4080 / 32GB / 1TB", 0], ["Core i9 / RTX 4090 / 32GB / 2TB", 8500]
    ], "A flagship gaming laptop with top-tier performance and cooling.");
    computer("Lenovo", "LOQ 15", 6800, [
        ["Core i5 / RTX 3050 / 12GB / 512GB", 0], ["Core i7 / RTX 4050 / 16GB / 1TB", 2400]
    ], "Entry-level gaming laptop to start gaming without breaking the bank.");
    computer("Lenovo", "ThinkBook 14", 4600, [
        ["Core i5 / 16GB / 512GB", 0]
    ], "Modern business laptop with a clean look and strong everyday performance.");


    /* ---------------------------------------------------
       2g. COMPUTERS - Asus, Acer, MSI, Microsoft, Samsung
    --------------------------------------------------- */

    computer("Asus", "Zenbook 14 OLED", 8800, [
        ["Core Ultra 7 / 16GB / 1TB", 0]
    ], "A slim laptop with a beautiful 14-inch OLED display, very light at around 1.2kg.");
    computer("Asus", "Zenbook S 14", 13500, [
        ["Core Ultra 7 / 32GB / 1TB", 0]
    ], "Premium ultrabook with a 3K OLED display and a ceraluminum body.");
    computer("Asus", "Vivobook 15", 3700, [
        ["Core i3 / 8GB / 256GB SSD", 0], ["Core i5 / 8GB / 512GB SSD", 900], ["Core i7 / 16GB / 1TB SSD", 2500]
    ], "Affordable everyday laptop with a 15.6-inch display for students and the office.");
    computer("Asus", "Vivobook S 15 OLED", 7200, [
        ["Core Ultra 7 / 16GB / 1TB", 0]
    ], "Stylish laptop with a vivid OLED display and strong performance.");
    computer("Asus", "ROG Strix G16", 13500, [
        ["Core i7 / RTX 4060 / 16GB / 1TB", 0], ["Core i9 / RTX 4070 / 32GB / 1TB", 5200]
    ], "Gaming laptop with a 16-inch 240Hz display and advanced cooling.");
    computer("Asus", "ROG Zephyrus G14", 18500, [
        ["Ryzen 9 / RTX 4060 / 16GB / 1TB", 0], ["Ryzen 9 / RTX 4070 / 32GB / 1TB", 4500]
    ], "Compact and powerful gaming laptop with a gorgeous OLED display.");
    computer("Asus", "ROG Flow Z13", 21500, [
        ["Ryzen AI Max+ / 32GB / 1TB", 0]
    ], "A detachable gaming tablet with powerful integrated graphics, for gaming on the go.");
    computer("Asus", "TUF Gaming A15", 6800, [
        ["Ryzen 5 / RTX 3050 / 16GB / 512GB", 0], ["Ryzen 7 / RTX 4060 / 16GB / 1TB", 3200]
    ], "Durable gaming laptop with a military-grade build and a 144Hz display.");
    computer("Acer", "Aspire 3", 3000, [
        ["Core i3 / 8GB / 256GB SSD", 0], ["Core i5 / 8GB / 512GB SSD", 800]
    ], "Value laptop for web browsing, school and Office work.");
    computer("Acer", "Aspire 5", 4200, [
        ["Core i5 / 8GB / 512GB SSD", 0], ["Core i7 / 16GB / 1TB SSD", 2400]
    ], "Popular all-rounder with a Full HD display and a great keyboard.");
    computer("Acer", "Swift Go 14", 6800, [
        ["Core Ultra 5 / 16GB / 512GB", 0], ["Core Ultra 7 / 16GB / 1TB", 2100]
    ], "Thin and light laptop with a 2.8K OLED display.");
    computer("Acer", "Nitro V 16", 7200, [
        ["Ryzen 7 / RTX 4050 / 16GB / 512GB", 0], ["Ryzen 7 / RTX 4060 / 16GB / 1TB", 2600]
    ], "Great-value gaming laptop with a 165Hz display.");
    computer("Acer", "Predator Helios Neo 16", 12500, [
        ["Core i7 / RTX 4060 / 16GB / 1TB", 0], ["Core i7 / RTX 4070 / 32GB / 1TB", 4800]
    ], "Performance gaming laptop with advanced thermals.");
    computer("Acer", "TravelMate P4", 5400, [
        ["Core i5 / 16GB / 512GB SSD", 0]
    ], "Business laptop with a durable design and solid security.");
    computer("MSI", "Katana 15", 7800, [
        ["Core i7 / RTX 4060 / 16GB / 1TB", 0], ["Core i7 / RTX 4070 / 32GB / 1TB", 4200]
    ], "Gaming laptop with a 144Hz display and a strong cooling system.");
    computer("MSI", "Cyborg 15", 6200, [
        ["Core i5 / RTX 4050 / 16GB / 512GB", 0], ["Core i7 / RTX 4060 / 16GB / 1TB", 2400]
    ], "Lightweight gaming laptop with a translucent design.");
    computer("MSI", "Modern 14", 3600, [
        ["Core i5 / 16GB / 512GB", 0]
    ], "Clean, professional laptop for work and study.");
    computer("MSI", "Stealth 16 AI Studio", 22500, [
        ["Core Ultra 9 / RTX 4070 / 32GB / 2TB", 0]
    ], "A thin creator and gaming laptop with a QHD+ 240Hz OLED display.");
    computer("Microsoft", "Surface Laptop 7", 11500, [
        ["Snapdragon X Plus / 16GB / 256GB", 0], ["Snapdragon X Elite / 32GB / 1TB", 5200]
    ], "Premium Windows laptop with a sharp touchscreen, long battery life and an excellent keyboard.");
    computer("Microsoft", "Surface Pro 11", 12500, [
        ["Snapdragon X Plus / 16GB / 256GB", 0], ["Snapdragon X Elite / 32GB / 512GB", 4200]
    ], "A powerful 2-in-1 tablet and laptop with a 13-inch OLED display.");
    computer("Samsung", "Galaxy Book4 Pro", 13500, [
        ["Core Ultra 7 / 16GB / 512GB", 0], ["Core Ultra 7 / 32GB / 1TB", 3600]
    ], "Slim laptop with a vivid AMOLED touchscreen and seamless Galaxy phone integration.");


    /* ---------------------------------------------------
       2h. GAMING & DESKTOP PCs
    --------------------------------------------------- */

    computer("TMET", "Gaming PC Starter", 6500, [
        ["Ryzen 5 5600 / RTX 3050 / 16GB / 512GB", 0]
    ], "A custom-built entry-level gaming PC that plays popular esports titles smoothly at 1080p. Parts and specs can be tailored on request.");
    computer("TMET", "Gaming PC Performance", 11500, [
        ["Ryzen 5 7600 / RTX 4060 / 16GB / 1TB", 0], ["Core i5-14400F / RTX 4060 Ti / 32GB / 1TB", 2800]
    ], "A custom-built gaming PC for high-frame-rate 1080p and smooth 1440p gaming.");
    computer("TMET", "Gaming PC Ultra", 21500, [
        ["Ryzen 7 7800X3D / RTX 4070 Super / 32GB / 2TB", 0], ["Core i9-14900K / RTX 4080 Super / 64GB / 2TB", 11000]
    ], "A custom-built high-end gaming and streaming PC with liquid cooling.");
    computer("Alienware", "Aurora R16", 24500, [
        ["Core i7 / RTX 4070 / 32GB / 1TB", 0]
    ], "Premium prebuilt gaming desktop with a striking case and excellent cooling.");
    computer("HP", "OMEN 45L", 26500, [
        ["Core i9 / RTX 4080 / 32GB / 2TB", 0]
    ], "High-performance gaming tower with a cooling system designed for long sessions.");
    computer("Lenovo", "Legion Tower 5i", 12500, [
        ["Core i7 / RTX 4060 Ti / 16GB / 1TB", 0]
    ], "Balanced gaming desktop with an easy-to-upgrade chassis.");
    computer("HP", "Pro Tower 280", 4200, [
        ["Core i5 / 8GB / 512GB", 0], ["Core i5 / 16GB / 1TB", 1100]
    ], "Reliable office desktop for business and school computer labs.");
    computer("Dell", "OptiPlex 3000", 4500, [
        ["Core i5 / 8GB / 256GB", 0], ["Core i7 / 16GB / 512GB", 1800]
    ], "Compact business desktop with strong security features.");
    computer("Lenovo", "ThinkCentre M70s", 4300, [
        ["Core i5 / 8GB / 256GB", 0], ["Core i5 / 16GB / 512GB", 1000]
    ], "Small form factor desktop that is quiet, durable and easy to maintain.");


    /* ---------------------------------------------------
       2i. ACCESSORIES  (each item listed ONCE)
    --------------------------------------------------- */

    const accessories = [
        ["Apple", "Apple AirPods Pro 2 (USB-C)", 2500, "Wireless earbuds with active noise cancellation, Adaptive Audio and up to 6 hours of listening time."],
        ["Apple", "Apple AirPods 4", 1650, "Comfortable open-fit earbuds with clear sound and a USB-C charging case."],
        ["Apple", "Apple AirPods Max", 4600, "Over-ear headphones with high-fidelity audio, active noise cancellation and a premium build."],
        ["Apple", "Apple Watch Series 10", 4300, "A large, bright always-on display with fitness, sleep and health tracking."],
        ["Apple", "Apple Pencil Pro", 1700, "Pressure-sensitive stylus with squeeze and barrel-roll gestures for iPad."],
        ["Apple", "Apple MagSafe Charger", 450, "Magnetic wireless charger that snaps onto your iPhone for fast, neat charging."],
        ["Apple", "Apple 20W USB-C Power Adapter", 220, "Compact fast charger for iPhone and iPad."],
        ["Apple", "Apple Magic Keyboard", 1500, "Slim wireless keyboard with a comfortable typing feel for Mac and iPad."],
        ["Samsung", "Samsung Galaxy Buds3 Pro", 1900, "Earbuds with intelligent noise cancellation and a refined fit."],
        ["Samsung", "Samsung Galaxy Watch7", 2600, "A Wear OS smartwatch with advanced health tracking and a bright display."],
        ["Samsung", "Samsung 25W Super Fast Charger", 180, "Official fast charger for Galaxy phones."],
        ["Anker", "Anker Nano 30W USB-C Charger", 160, "Tiny GaN charger that fast-charges phones and tablets."],
        ["Anker", "Anker PowerCore 20000 Power Bank", 420, "High-capacity power bank that charges most phones four to five times."],
        ["Anker", "Anker 737 Power Bank 24000mAh", 1100, "A 140W portable power bank that can even charge a laptop."],
        ["Baseus", "Baseus 65W GaN Fast Charger", 250, "A multi-port charger that powers a laptop and phone together."],
        ["Baseus", "Baseus USB-C to Lightning Cable 2m", 80, "A durable braided fast-charging cable."],
        ["Ugreen", "Ugreen 7-in-1 USB-C Hub", 320, "Adds HDMI, USB-A, SD card and power delivery ports to any laptop."],
        ["Logitech", "Logitech MX Master 3S Mouse", 950, "Premium wireless productivity mouse with a quiet click and a precise scroll wheel."],
        ["Logitech", "Logitech MX Keys S Keyboard", 900, "Low-profile wireless keyboard with smart backlighting."],
        ["Logitech", "Logitech M185 Wireless Mouse", 85, "Simple, reliable wireless mouse for everyday use."],
        ["Logitech", "Logitech C920 HD Webcam", 520, "Full HD webcam for video calls and online classes."],
        ["Logitech", "Logitech G502 Hero Gaming Mouse", 480, "Gaming mouse with a high-precision sensor and adjustable weights."],
        ["Razer", "Razer DeathAdder V3 Mouse", 750, "A lightweight ergonomic esports mouse."],
        ["Razer", "Razer BlackShark V2 Headset", 900, "Esports gaming headset with clear sound and a detachable microphone."],
        ["HyperX", "HyperX Cloud II Gaming Headset", 650, "A comfortable gaming headset with 7.1 surround sound."],
        ["Corsair", "Corsair K70 Mechanical Keyboard", 1100, "Mechanical gaming keyboard with an aluminium frame and per-key lighting."],
        ["Redragon", "Redragon K552 Mechanical Keyboard", 320, "Compact mechanical keyboard that is durable and affordable."],
        ["Sony", "Sony WH-1000XM5 Headphones", 3100, "Industry-leading noise-cancelling wireless headphones with long battery life."],
        ["Sony", "Sony WF-1000XM5 Earbuds", 2400, "Premium noise-cancelling earbuds with rich sound."],
        ["Sony", "Sony DualSense PS5 Controller", 780, "Wireless controller for the PlayStation 5 with adaptive triggers and haptic feedback."],
        ["Microsoft", "Xbox Wireless Controller", 650, "Comfortable controller for Xbox, PC and mobile."],
        ["JBL", "JBL Flip 6 Bluetooth Speaker", 900, "A waterproof portable speaker with powerful sound."],
        ["JBL", "JBL Charge 5 Bluetooth Speaker", 1300, "A rugged speaker with long battery life that can charge your phone."],
        ["JBL", "JBL Tune 520BT Headphones", 320, "Lightweight wireless headphones with strong bass."],
        ["Bose", "Bose QuietComfort Ultra Headphones", 4300, "Top-tier noise cancelling and immersive audio."],
        ["SanDisk", "SanDisk Ultra Flair 128GB USB 3.0 Flash Drive", 130, "A fast and durable flash drive for documents and media."],
        ["SanDisk", "SanDisk Extreme 256GB microSD Card", 310, "A high-speed microSD card for phones, drones and action cameras."],
        ["Targus", "Targus 15.6-inch Laptop Backpack", 420, "A padded laptop backpack with plenty of storage."],
        ["Generic", "Laptop Sleeve 15.6-inch", 110, "A padded protective sleeve that fits most 15.6-inch laptops."],
        ["Generic", "Laptop Cooling Pad", 180, "A pad with fans to keep your laptop cool during long sessions."],
        ["Generic", "Adjustable Aluminium Laptop Stand", 190, "A foldable stand that improves posture and airflow."],
        ["Spigen", "Spigen Tough Armor Phone Case", 160, "A rugged protective case with a built-in kickstand."],
        ["Generic", "Tempered Glass Screen Protector", 45, "A 9H hardness glass protector to guard against scratches."],
        ["Generic", "Ring Light with Tripod Stand 10-inch", 260, "A ring light for video calls, TikTok and photography."],
        ["Generic", "HDMI 2.1 Cable 2m", 95, "A 4K / 8K-ready HDMI cable for TVs, consoles and monitors."],
        ["Generic", "XL Gaming Mouse Pad", 120, "A large, smooth mouse pad with a non-slip base."],
        ["Generic", "6-Way Surge Protector Extension", 160, "A surge-protected power strip for computers and electronics."]
    ];

    accessories.forEach(([brand, name, cost, description]) => single("accessories", brand, name, cost, description));


    /* ---------------------------------------------------
       2j. ICT EQUIPMENT  (each item listed ONCE)
    --------------------------------------------------- */

    const ict = [
        ["TP-Link", "TP-Link Archer AX55 Wi-Fi 6 Router", 650, "Dual-band Wi-Fi 6 router with speeds up to AX3000 for homes and small offices."],
        ["TP-Link", "TP-Link Archer C6 Wi-Fi Router", 280, "A dual-band AC1200 router for reliable home internet."],
        ["TP-Link", "TP-Link Deco XE75 Mesh Wi-Fi 6E (2-Pack)", 2200, "A whole-home mesh Wi-Fi system covering up to 5,500 sq ft."],
        ["TP-Link", "TP-Link 8-Port Gigabit Switch", 160, "An unmanaged switch for expanding your wired network."],
        ["TP-Link", "TP-Link 24-Port Gigabit Rackmount Switch", 950, "A rack-mountable switch for offices and small businesses."],
        ["Huawei", "Huawei 4G LTE Router B311", 320, "A plug-and-play SIM router that shares a mobile data connection over Wi-Fi."],
        ["Ubiquiti", "Ubiquiti UniFi U6 Lite Access Point", 1050, "A professional Wi-Fi 6 access point that is easy to manage."],
        ["MikroTik", "MikroTik hAP ax3 Router", 1100, "A powerful Wi-Fi 6 router for advanced network setups."],
        ["Generic", "Cat6 Network Cable 305m Box", 780, "A full box of Cat6 UTP cable for office and building wiring."],
        ["Generic", "RJ45 Crimping and Network Tester Kit", 180, "Tools for crimping connectors and testing network cables."],
        ["Generic", "24-Port Cat6 Patch Panel", 260, "A neat way to terminate network cables in a rack."],
        ["Generic", "6U Wall-Mount Network Cabinet", 1250, "A lockable cabinet for switches and patch panels."],
        ["APC", "APC Back-UPS 650VA", 520, "A UPS that keeps a computer running through short power cuts."],
        ["APC", "APC Back-UPS Pro 1500VA", 2200, "A larger UPS for workstations and network equipment."],
        ["HP", "HP LaserJet Pro M404dn Printer", 2700, "A fast, reliable monochrome laser printer with automatic double-sided printing."],
        ["HP", "HP LaserJet M141w Printer", 1250, "A compact wireless mono laser printer."],
        ["Canon", "Canon PIXMA G3430 Ink Tank Printer", 1500, "A wireless all-in-one ink tank printer with a very low cost per page."],
        ["Canon", "Canon imageCLASS MF3010 Printer", 1550, "A compact all-in-one laser printer, scanner and copier."],
        ["Epson", "Epson EcoTank L3250 Printer", 1650, "A wireless all-in-one ink tank printer with high page yields."],
        ["Epson", "Epson L805 Photo Printer", 2500, "A six-colour photo printer for high-quality prints."],
        ["Brother", "Brother HL-L2350DW Laser Printer", 1400, "A compact wireless monochrome laser printer."],
        ["Samsung", "Samsung T7 Portable SSD 1TB", 1100, "Fast, pocket-sized external storage."],
        ["Western Digital", "WD My Passport 2TB Portable Hard Drive", 750, "A portable external hard drive with automatic backup."],
        ["Seagate", "Seagate Expansion 4TB Hard Drive", 1350, "A large-capacity desktop external hard drive."],
        ["Synology", "Synology DiskStation DS224+ NAS", 4800, "A 2-bay network storage server for files, backups and media."],
        ["Western Digital", "WD Red Plus 4TB NAS Hard Drive", 1250, "A hard drive designed for NAS systems that run all day."],
        ["Crucial", "Crucial P3 1TB NVMe SSD", 480, "A fast internal NVMe SSD to speed up any compatible laptop or PC."],
        ["Kingston", "Kingston NV2 500GB NVMe SSD", 300, "An affordable NVMe SSD upgrade."],
        ["Dell", "Dell P2425H 24-inch Monitor", 1400, "A 24-inch Full HD IPS monitor with a height-adjustable stand."],
        ["LG", "LG UltraGear 27-inch 165Hz Gaming Monitor", 2400, "A QHD gaming monitor with a fast response time."],
        ["Samsung", "Samsung Odyssey G5 27-inch Curved Monitor", 2300, "A QHD 144Hz curved gaming monitor."],
        ["Epson", "Epson EB-X06 Projector", 3800, "A bright XGA projector for classrooms and presentations."],
        ["Hikvision", "Hikvision 4MP Bullet IP Camera", 480, "A weatherproof security camera with night vision."],
        ["Hikvision", "Hikvision 8-Channel CCTV Kit with 4 Cameras", 2400, "A complete CCTV system with a recorder and four cameras."],
        ["Zebra", "Zebra Barcode Scanner", 650, "A fast barcode scanner for shops and warehouses."],
        ["Xprinter", "Xprinter 80mm Thermal Receipt Printer", 780, "A reliable receipt printer for point-of-sale systems."]
    ];

    ict.forEach(([brand, name, cost, description]) => single("ict-equipment", brand, name, cost, description));


    /* ---------------------------------------------------
       2k. BOOKS
    --------------------------------------------------- */

    const books = [
        ["The Pragmatic Programmer", 330, "A classic guide for software developers about practical habits, craftsmanship and staying adaptable throughout a career."],
        ["Clean Code", 320, "Robert C. Martin's well-known book on writing readable, maintainable code."],
        ["Introduction to Algorithms (CLRS)", 650, "The standard university textbook covering algorithms and data structures in depth."],
        ["Designing Data-Intensive Applications", 520, "Martin Kleppmann's guide to the ideas behind reliable, scalable data systems."],
        ["Python Crash Course", 330, "A hands-on introduction to Python programming with projects."],
        ["Eloquent JavaScript", 310, "A modern introduction to JavaScript and programming in general."],
        ["Automate the Boring Stuff with Python", 340, "Practical Python for automating everyday computer tasks."],
        ["Head First Design Patterns", 390, "A visual, beginner-friendly guide to software design patterns."],
        ["Code: The Hidden Language of Computer Hardware and Software", 330, "Charles Petzold explains how computers work from the ground up."],
        ["Don't Make Me Think", 300, "Steve Krug's short guide to intuitive web and app usability."],
        ["CompTIA A+ Complete Study Guide", 450, "A comprehensive study guide for the CompTIA A+ certification."],
        ["CompTIA Network+ Study Guide", 450, "Preparation material for the CompTIA Network+ exam."],
        ["CompTIA Security+ Study Guide", 450, "A complete guide to prepare for the CompTIA Security+ exam."],
        ["CCNA 200-301 Official Cert Guide", 620, "Cisco's official guide for the CCNA networking certification."],
        ["Computer Networking: A Top-Down Approach", 560, "A widely used university textbook on networking."],
        ["Operating System Concepts", 580, "A classic textbook covering how operating systems work."],
        ["Atomic Habits", 280, "James Clear's practical framework for building good habits and breaking bad ones."],
        ["Rich Dad Poor Dad", 220, "Robert Kiyosaki's personal finance book on assets, liabilities and financial education."],
        ["The Lean Startup", 290, "Eric Ries explains how to build a business through rapid testing and learning."],
        ["Zero to One", 270, "Peter Thiel's notes on building companies that create something new."],
        ["Deep Work", 270, "Cal Newport on focusing without distraction in a noisy world."],
        ["Think and Grow Rich", 210, "Napoleon Hill's classic on success principles and mindset."],
        ["The Psychology of Money", 260, "Morgan Housel's short stories about how people think about money."],
        ["Thinking, Fast and Slow", 330, "Daniel Kahneman on the two systems that drive how we think and decide."],
        ["Sapiens: A Brief History of Humankind", 310, "Yuval Noah Harari's sweeping history of the human species."],
        ["Algorithms to Live By", 310, "How computer science ideas can help with everyday decisions."],
        ["Excel 2021 Bible", 480, "A complete reference for Microsoft Excel from basics to advanced features."],
        ["The Art of Public Speaking", 380, "A practical guide to planning and delivering effective speeches."],
        ["Business Statistics for Contemporary Decision Making", 520, "A college textbook introducing statistics for business decisions."],
        ["Principles of Marketing", 560, "A widely used textbook introducing core marketing concepts."]
    ];

    books.forEach(([name, cost, description]) => single("books", "", name, cost, description));


    return catalogue;

})();


/* =====================================================
   TMET: product photo helper
   If a product photo file fails to load, show the
   on-brand placeholder card instead of a broken image.
===================================================== */

document.addEventListener("error", function (event) {

    const image = event.target;

    if (!image || image.tagName !== "IMG") return;

    if (!image.classList.contains("product-image")) return;

    if (image.dataset.fallbackApplied) return;

    image.dataset.fallbackApplied = "true";

    const product = products.find(p => String(p.id) === image.dataset.productId);

    if (product) {
        image.src = product.placeholder;
    }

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

    function currentUser() {

        try {

            const email = localStorage.getItem(SESSION_KEY);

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

        if ($(".whatsapp-float") || !isValidWhatsAppNumber()) return;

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

        $("#product-search-input").focus();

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
        /^[a-z0-9-]+$/i.test(requestedCategory)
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

                const searchableText = [
                    product.name,
                    product.category,
                    product.description
                ].join(" ").toLowerCase();

                return searchableText.includes(searchTerm);

            });

        }


        // Sort products.

        if (sortMethod === "price-low") {

            filteredProducts.sort(
                (a, b) => a.price - b.price
            );

        } else if (sortMethod === "price-high") {

            filteredProducts.sort(
                (a, b) => b.price - a.price
            );

        } else if (sortMethod === "name") {

            filteredProducts.sort(
                (a, b) => a.name.localeCompare(b.name)
            );

        }


        if (resultsCount) {

            resultsCount.textContent =
                filteredProducts.length +
                (filteredProducts.length === 1
                    ? " product found"
                    : " products found");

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

        productGrid.innerHTML = visibleProducts.map(product => {

            const name = escapeHTML(product.name);
            const description = escapeHTML(product.description);
            const category = escapeHTML(product.category);
            const id = escapeHTML(product.id);

            const image = product.image
                ? `
                    <img
                        class="product-image"
                        src="${escapeHTML(product.image)}"
                        alt="${name}"
                        data-product-id="${id}"
                        width="600"
                        height="450"
                        loading="lazy"
                        decoding="async">
                  `
                : `
                    <div class="product-image" role="img" aria-label="${name}">
                        ${name}
                    </div>
                  `;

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

                        <div class="product-price">
                            ${formatMoney(product.price)}
                        </div>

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

        if (searchInput) searchInput.value = "";

        if (sortSelect) sortSelect.value = "default";

        updateFilterButtons();

        renderProducts();

    }


    searchInput?.addEventListener("input", function () {

        searchTerm = searchInput.value.trim().toLowerCase();

        renderProducts();

    });


    sortSelect?.addEventListener("change", function () {

        sortMethod = sortSelect.value;

        renderProducts();

    });


    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            activeCategory =
                button.dataset.category ||
                button.dataset.filter ||
                "all";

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
                "tmet-shopping-cart"
            );

            const parsedCart = savedCart
                ? JSON.parse(savedCart)
                : [];

            if (!Array.isArray(parsedCart)) return [];

            return parsedCart.filter(item => {

                return item &&
                    getProduct(item.id) &&
                    Number.isInteger(item.quantity) &&
                    item.quantity > 0;

            });

        } catch (error) {

            console.warn("Could not load saved cart.", error);

            return [];

        }

    }


    let cart = loadCart();


    function saveCart() {

        try {

            localStorage.setItem(
                "tmet-shopping-cart",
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

        item.quantity += amount;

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

    function createCartItem(item) {

        const product = getProduct(item.id);

        if (!product) return "";

        const id = escapeHTML(product.id);

        return `

            <div class="cart-item">

                <div>

                    <h4>${escapeHTML(product.name)}</h4>

                    <p>${formatMoney(product.price)}</p>

                    <div class="cart-item-controls">

                        <button
                            type="button"
                            data-quantity-minus="${id}"
                            aria-label="Decrease quantity">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            type="button"
                            data-quantity-plus="${id}"
                            aria-label="Increase quantity">
                            +
                        </button>

                        <button
                            type="button"
                            data-remove-item="${id}">
                            Remove
                        </button>

                    </div>

                </div>

                <strong>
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

                removeFromCart(button.dataset.removeItem);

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
            totalElement.textContent = formatMoney(subtotal);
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

    contactForm?.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        showFeedback(
            $("#contact-feedback"),
            "Your message form is ready, but message submission has not been connected yet.",
            "error"
        );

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

    async function hashPassword(password, salt) {

        const data = new TextEncoder().encode(salt + ":" + password);

        const digest = await crypto.subtle.digest("SHA-256", data);

        return bytesToHex(new Uint8Array(digest));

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

        return true;

    }


    loginForm?.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!loginForm.checkValidity()) {
            loginForm.reportValidity();
            return;
        }

        const email = $("#login-email").value.trim().toLowerCase();
        const password = $("#login-password").value;

        const account = readAccounts()[email];

        try {

            const hash = account
                ? await hashPassword(password, account.salt)
                : "";

            if (!account || hash !== account.hash) {

                authFeedback(
                    loginForm,
                    "Incorrect email or password. If you are new, please create an account first.",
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

        startSession(email);

        window.location.href = nextPage() || "account.html";

    });


    registerForm?.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!registerForm.checkValidity()) {
            registerForm.reportValidity();
            return;
        }

        const password = $("#register-password").value;

        if (password !== $("#confirm-password").value) {

            authFeedback(
                registerForm,
                "The two passwords do not match.",
                "error"
            );

            return;

        }

        const email = $("#register-email").value.trim().toLowerCase();
        const accounts = readAccounts();

        if (accounts[email]) {

            authFeedback(
                registerForm,
                "An account with this email already exists on this device. Please sign in instead.",
                "error"
            );

            return;

        }

        try {

            const salt = newSalt();

            accounts[email] = {
                name: $("#register-name").value.trim(),
                phone: $("#register-phone").value.trim(),
                country: $("#register-country")?.value || "",
                salt,
                hash: await hashPassword(password, salt),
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


    // On the account page: explain why sign-in is needed, or show who is signed in.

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

            // Signed in: the sign-in / register forms are not needed.
            accountLayout.hidden = true;

        } else if (nextPage()) {

            bar.innerHTML = `
                <p>
                    Please sign in, or create an account, to continue.
                    An account is needed to checkout and use your wallet.
                </p>
            `;

            accountLayout.parentNode.insertBefore(bar, accountLayout);

        }

    }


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
    const walletModal = walletModalOverlay
        ? $(".wallet-modal", walletModalOverlay)
        : null;
    const walletModalTitle = $("#wallet-modal-title");
    const walletModalSubtitle = $("#wallet-modal-subtitle");
    const walletModalForm = $("#wallet-modal-form");
    const walletModalClose = $("#wallet-modal-close");
    const walletModalSubmit = $("#wallet-modal-submit");

    const walletMethodLabel = $("#wallet-method-label");
    const walletMethodSelect = $("#wallet-method");
    const walletDestinationGroup = $("#wallet-destination-group");
    const walletDestinationLabel = $("#wallet-destination-label");
    const walletDestinationInput = $("#wallet-destination");

    const walletDepositButton = $("#wallet-deposit-button");
    const walletWithdrawButton = $("#wallet-withdraw-button");

    let walletModalAction = "deposit";

    const walletModalCopy = {

        deposit: {
            title: "Deposit Funds",
            subtitle: "Add money to your TMET wallet using Mobile Money, card or bank transfer.",
            methodLabel: "Payment Method",
            submitLabel: "Continue to Payment",
            showDestination: false,
            destinationLabel: "Mobile Money Number"
        },

        withdraw: {
            title: "Withdraw Funds",
            subtitle: "Send your available wallet balance to your Mobile Money or bank account.",
            methodLabel: "Withdraw To",
            submitLabel: "Request Withdrawal",
            showDestination: true,
            destinationLabel: "Mobile Money Number or Bank Account"
        }

    };


    function openWalletModal(action) {

        if (!walletModalOverlay) return;

        walletModalAction = action;

        const copy = walletModalCopy[action];

        if (walletModalTitle) walletModalTitle.textContent = copy.title;
        if (walletModalSubtitle) walletModalSubtitle.textContent = copy.subtitle;
        if (walletMethodLabel) walletMethodLabel.textContent = copy.methodLabel;
        if (walletModalSubmit) walletModalSubmit.textContent = copy.submitLabel;
        if (walletDestinationLabel) walletDestinationLabel.textContent = copy.destinationLabel;

        if (walletDestinationGroup) {
            walletDestinationGroup.hidden = !copy.showDestination;
        }

        walletModalForm?.reset();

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

        const actionLabel = walletModalAction === "withdraw"
            ? "Withdrawals"
            : "Deposits";

        alert(
            actionLabel +
            " are not yet connected to a payment provider. " +
            "No real funds have moved. This form is ready to " +
            "connect to Mobile Money, card and bank transfer once that is set up."
        );

        closeWalletModal();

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
