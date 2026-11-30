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
   HOW THIS WORKS
   `addProduct({ name, category, description, cost, image })`
   is the only thing you ever need to call. You give it the
   COST price — what you pay — and `price` (what the customer
   sees) is always calculated automatically as cost + 10%.
   You never type a selling price yourself, so there's no
   risk of a markup mistake.

   ABOUT THE ~1,000 PRODUCTS BELOW
   These are AI-GENERATED PLACEHOLDER LISTINGS — realistic
   combinations of real brand names with invented model
   numbers, specs and cost prices — built by the generator
   functions further down, not individually hand-typed.
   They exist so your site is fully populated and browsable
   across all five categories today.

   Before you take real customer orders:
   - Replace cost prices with what you actually pay suppliers.
   - Replace or remove listings for products you don't
     actually stock.

   ABOUT THE PHOTOS
   I can't scrape or re-host exact manufacturer/retailer
   product photos here — that's copyrighted photography
   (Dell's, HP's, a retailer's, etc.), and using it without
   a license is a real legal risk for your business, not
   just a technical one. So each category below cycles
   through a small set of free-license stock photos instead
   of a unique photo per model — which is why pictures repeat
   within a category.

   TO GET REAL, NON-REPEATING PHOTOS:
   Send me image URLs or files for specific products (from
   your suppliers, or photos you take yourself) and I will
   wire each one in as that exact product's `image` — this
   scales to all 1,000 once you have them.
===================================================== */

const products = (() => {

    const catalogue = [];

    // Free-license stock photos (Unsplash), several per category
    // so repetition is less obvious. Still generic, not per-model.
    const images = {

        computers: [
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80"
        ],

        phones: [
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1529653762956-b0a27278529c?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80"
        ],

        accessories: [
            "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1600086827875-a63b01f1335c?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbd?auto=format&fit=crop&w=900&q=80"
        ],

        "ict-equipment": [
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1585362028211-dee1aba5fdd3?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80"
        ],

        books: [
            "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80"
        ]
    };


    // The markup applied to every cost price. 0.10 = 10%.
    const MARKUP = 0.10;

    const imageCounters = {};

    function addProduct({ name, category, description, cost, image }) {

        if (!imageCounters[category]) {
            imageCounters[category] = 0;
        }

        const categoryImages = images[category] || [];

        const chosenImage =
            image ||
            (categoryImages.length
                ? categoryImages[imageCounters[category] % categoryImages.length]
                : "");

        imageCounters[category] += 1;

        catalogue.push({
            id: catalogue.length + 1,
            name,
            category,
            description,
            cost: Math.round(Number(cost)),
            price: Math.round(Number(cost) * (1 + MARKUP)),
            image: chosenImage
        });

    }


    // A small deterministic "random" picker so the generated
    // catalogue looks varied instead of repeating in lockstep.
    function pick(list, seed) {
        return list[seed % list.length];
    }


    /* ---------------------------------------------------
       2a. COMPUTERS / LAPTOPS  (~200 products)
    --------------------------------------------------- */

    (function generateComputers(count) {

        const lines = [
            { brand: "Lenovo", series: ["ThinkPad E14", "ThinkPad T14", "IdeaPad 3", "IdeaPad Slim 5", "Legion 5", "ThinkBook 14"] },
            { brand: "HP", series: ["ProBook 450", "ProBook 440", "EliteBook 840", "Pavilion 15", "Pavilion x360", "ZBook Firefly"] },
            { brand: "Dell", series: ["Latitude 5420", "Latitude 3420", "Inspiron 15", "Vostro 3500", "XPS 13", "Precision 3560"] },
            { brand: "Asus", series: ["VivoBook 15", "VivoBook Flip 14", "ZenBook 14", "TUF Gaming F15", "ExpertBook B1", "ROG Strix G15"] },
            { brand: "Acer", series: ["Aspire 5", "Aspire 7", "Swift 3", "Nitro 5", "TravelMate P2", "Spin 3"] },
            { brand: "Apple", series: ["MacBook Air M1", "MacBook Air M2", "MacBook Pro 13", "MacBook Pro 14", "MacBook Pro 16"] },
            { brand: "Toshiba", series: ["Satellite Pro", "Portege", "Tecra"] },
            { brand: "MSI", series: ["Modern 14", "Prestige 14", "GF63 Gaming", "Katana GF66"] },
            { brand: "Microsoft", series: ["Surface Laptop 4", "Surface Laptop Go"] },
            { brand: "Samsung", series: ["Galaxy Book", "Galaxy Book Pro"] }
        ];

        const cpus = ["Celeron N4020", "Pentium Silver", "i3-10th Gen", "i3-11th Gen", "i3-1215U", "i5-10th Gen", "i5-11th Gen", "i5-1235U", "i5-12th Gen", "i7-10th Gen", "i7-11th Gen", "i7-1255U", "Ryzen 3 3250U", "Ryzen 5 5500U", "Ryzen 5 7530U", "Ryzen 7 5700U", "M1", "M2"];
        const rams = ["4GB", "8GB", "16GB", "32GB"];
        const storages = ["128GB SSD", "256GB SSD", "512GB SSD", "1TB SSD", "500GB HDD", "1TB HDD"];
        const brandBaseCost = { Lenovo: 2200, HP: 2300, Dell: 2200, Asus: 2300, Acer: 2000, Apple: 5200, Toshiba: 1900, MSI: 3200, Microsoft: 4200, Samsung: 3400 };
        const cpuPremium = { "Celeron N4020": 0, "Pentium Silver": 100, "i3-10th Gen": 300, "i3-11th Gen": 400, "i3-1215U": 500, "i5-10th Gen": 700, "i5-11th Gen": 900, "i5-1235U": 1000, "i5-12th Gen": 1100, "i7-10th Gen": 1500, "i7-11th Gen": 1700, "i7-1255U": 1900, "Ryzen 3 3250U": 350, "Ryzen 5 5500U": 900, "Ryzen 5 7530U": 1100, "Ryzen 7 5700U": 1600, M1: 2200, M2: 2800 };
        const ramPremium = { "4GB": 0, "8GB": 300, "16GB": 800, "32GB": 1800 };
        const storagePremium = { "128GB SSD": 100, "256GB SSD": 300, "512GB SSD": 600, "1TB SSD": 1100, "500GB HDD": 50, "1TB HDD": 150 };

        for (let i = 0; i < count; i++) {

            const line = pick(lines, i);
            const seriesName = pick(line.series, Math.floor(i / lines.length) + i);
            const cpu = pick(cpus, i * 3 + 1);
            const ram = pick(rams, i * 5 + 2);
            const storage = pick(storages, i * 7 + 3);

            const cost =
                brandBaseCost[line.brand] +
                cpuPremium[cpu] +
                ramPremium[ram] +
                storagePremium[storage];

            addProduct({
                name: `${line.brand} ${seriesName} (Variant ${i + 1})`,
                category: "computers",
                description: `${cpu} · ${ram} RAM · ${storage}`,
                cost
            });

        }

    })(200);


    /* ---------------------------------------------------
       2b. PHONES  (~200 products)
    --------------------------------------------------- */

    (function generatePhones(count) {

        const lines = [
            { brand: "Samsung", series: ["Galaxy A14", "Galaxy A25", "Galaxy A55", "Galaxy S23", "Galaxy S24", "Galaxy M14"] },
            { brand: "Tecno", series: ["Spark 10", "Spark 20", "Camon 20", "Pova 5", "Phantom X5"] },
            { brand: "Infinix", series: ["Hot 30", "Hot 40", "Note 30", "Zero 30", "Smart 8"] },
            { brand: "Itel", series: ["A60", "A70", "P40", "S23"] },
            { brand: "Xiaomi", series: ["Redmi 12", "Redmi Note 12", "Redmi Note 13", "Poco X6"] },
            { brand: "Apple", series: ["iPhone 11", "iPhone 12", "iPhone 13", "iPhone 14", "iPhone 15"] },
            { brand: "Oppo", series: ["A58", "A78", "Reno 10"] },
            { brand: "Nokia", series: ["G21", "G42", "C32"] }
        ];

        const storages = ["32GB", "64GB", "128GB", "256GB", "512GB"];
        const rams = ["2GB", "3GB", "4GB", "6GB", "8GB"];
        const brandBaseCost = { Samsung: 1200, Tecno: 700, Infinix: 750, Itel: 450, Xiaomi: 1300, Apple: 3200, Oppo: 1400, Nokia: 900 };
        const storagePremium = { "32GB": 0, "64GB": 150, "128GB": 400, "256GB": 900, "512GB": 1800 };
        const ramPremium = { "2GB": 0, "3GB": 100, "4GB": 250, "6GB": 500, "8GB": 800 };

        for (let i = 0; i < count; i++) {

            const line = pick(lines, i);
            const seriesName = pick(line.series, Math.floor(i / lines.length) + i);
            const storage = pick(storages, i * 3 + 1);
            const ram = pick(rams, i * 5 + 2);

            const cost =
                brandBaseCost[line.brand] +
                storagePremium[storage] +
                ramPremium[ram];

            addProduct({
                name: `${line.brand} ${seriesName} (Batch ${i + 1})`,
                category: "phones",
                description: `${ram} RAM · ${storage} Storage`,
                cost
            });

        }

    })(200);


    /* ---------------------------------------------------
       2c. ACCESSORIES  (~200 products)
    --------------------------------------------------- */

    (function generateAccessories(count) {

        const items = [
            { name: "Wireless Mouse", baseCost: 60 },
            { name: "Mechanical Keyboard", baseCost: 220 },
            { name: "Laptop Bag", baseCost: 150 },
            { name: "USB-C Hub (7-in-1)", baseCost: 180 },
            { name: "Bluetooth Headphones", baseCost: 250 },
            { name: "Power Bank 20000mAh", baseCost: 200 },
            { name: "Laptop Stand", baseCost: 130 },
            { name: "HDMI Cable (2m)", baseCost: 40 },
            { name: "Webcam HD 1080p", baseCost: 180 },
            { name: "External Hard Drive 1TB", baseCost: 450 },
            { name: "Flash Drive 64GB", baseCost: 70 },
            { name: "Phone Case", baseCost: 35 },
            { name: "Tempered Glass Screen Protector", baseCost: 25 },
            { name: "Wireless Charger Pad", baseCost: 120 },
            { name: "Gaming Mouse Pad (XL)", baseCost: 90 },
            { name: "Laptop Cooling Pad", baseCost: 140 },
            { name: "Portable Bluetooth Speaker", baseCost: 230 },
            { name: "Car Phone Mount", baseCost: 55 }
        ];

        const brands = ["Anker", "Logitech", "HP", "Dell", "Generic", "Baseus", "JBL", "Hama", "Promate", "Havit"];

        for (let i = 0; i < count; i++) {

            const item = pick(items, i);
            const brand = pick(brands, i * 3 + 1);
            const variantCost = item.baseCost + ((i * 7) % 40) - 15;

            addProduct({
                name: `${brand} ${item.name}`,
                category: "accessories",
                description: `Compatible with most laptops and phones (Ref #${i + 1})`,
                cost: Math.max(15, variantCost)
            });

        }

    })(200);


    /* ---------------------------------------------------
       2d. ICT EQUIPMENT  (~200 products)
    --------------------------------------------------- */

    (function generateIctEquipment(count) {

        const items = [
            { name: "Network Switch 24-Port", baseCost: 900 },
            { name: "WiFi Router Dual Band", baseCost: 350 },
            { name: "UPS 650VA", baseCost: 450 },
            { name: "UPS 1500VA", baseCost: 1600 },
            { name: "HD Projector", baseCost: 2800 },
            { name: "LaserJet Printer", baseCost: 1500 },
            { name: "All-in-One Printer (Print/Scan/Copy)", baseCost: 1900 },
            { name: "CCTV Camera Kit (4 Channel)", baseCost: 2200 },
            { name: "Server Rack 12U", baseCost: 3500 },
            { name: "Network Cable Cat6 (305m Box)", baseCost: 1100 },
            { name: "Barcode Scanner", baseCost: 400 },
            { name: "POS Terminal Machine", baseCost: 2600 },
            { name: "Biometric Time Attendance Device", baseCost: 900 },
            { name: "WiFi Access Point", baseCost: 650 }
        ];

        const brands = ["TP-Link", "D-Link", "HP", "Canon", "Epson", "APC", "Cisco", "Generic", "Huawei", "Ubiquiti"];

        for (let i = 0; i < count; i++) {

            const item = pick(items, i);
            const brand = pick(brands, i * 3 + 1);
            const variantCost = item.baseCost + ((i * 13) % 300) - 100;

            addProduct({
                name: `${brand} ${item.name}`,
                category: "ict-equipment",
                description: `Office / business grade (Ref #${i + 1})`,
                cost: Math.max(150, variantCost)
            });

        }

    })(200);


    /* ---------------------------------------------------
       2e. BOOKS  (~200 products)
    --------------------------------------------------- */

    (function generateBooks(count) {

        const subjects = [
            "Introduction to Computer Science",
            "Web Development Fundamentals",
            "Data Structures and Algorithms",
            "Networking Essentials",
            "Cybersecurity Basics",
            "Database Management Systems",
            "Digital Marketing Guide",
            "Business Management",
            "Accounting Principles",
            "English Language Skills",
            "Mathematics for ICT Students",
            "Entrepreneurship in Practice",
            "Office Software Essentials",
            "Graphic Design Foundations",
            "Mobile App Development"
        ];

        const editionCosts = { 1: 35, 2: 40, 3: 45, 4: 50 };

        for (let i = 0; i < count; i++) {

            const subject = pick(subjects, i);
            const edition = (i % 4) + 1;
            const cost = (editionCosts[edition] || 40) + ((i * 2) % 30);

            addProduct({
                name: `${subject} (${edition}${edition === 1 ? "st" : edition === 2 ? "nd" : edition === 3 ? "rd" : "th"} Edition)`,
                category: "books",
                description: `Paperback · Study guide (Copy #${i + 1})`,
                cost
            });

        }

    })(200);


    return catalogue;

})();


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


        // Display product cards.

        productGrid.innerHTML = filteredProducts.map(product => {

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
                        loading="lazy">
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
                            class="add-to-cart"
                            data-add-to-cart="${id}">

                            Add to Cart

                        </button>

                    </div>

                </article>

            `;

        }).join("");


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
       23. CART CHECKOUT BUTTON
    ================================================= */

    checkoutButton?.addEventListener("click", function () {

        if (cart.length === 0) return;

        window.location.href = "checkout.html";

    });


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
       25. ACCOUNT FORMS
    ================================================= */

    const loginForm = $("#login-form");
    const registerForm = $("#register-form");


    loginForm?.addEventListener("submit", function (event) {

        event.preventDefault();

        alert(
            "Customer sign-in is not available yet. Secure account services will be connected later."
        );

    });


    registerForm?.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!registerForm.checkValidity()) {

            registerForm.reportValidity();

            return;

        }

        alert(
            "Customer registration is not available yet. Secure account services will be connected later."
        );

    });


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
    const walletModal = $(".wallet-modal", walletModalOverlay);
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
