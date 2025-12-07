// assets/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const page = body.getAttribute('data-page') || 'home';

    initLanguage();
    initCartCount();
    setupLangButtons();

    if (page === 'home') {
        loadHomeProducts();
        setupChipsFilter();
        setupSearchFilter();
    } else if (page === 'product') {
        loadProductDetail();
    } else if (page === 'cart') {
        renderCart();
    } else if (page === 'checkout') {
        renderCheckoutSummary();
        setupCheckoutForm();
    }
});

/* =======================
   i18n
   ======================= */

const translations = {
    ar: {
        nav_home: "الرئيسية",
        nav_top_sellers: "الأكثر مبيعاً",
        nav_latest: "الأحدث",
        nav_cart: "السلة",
        nav_login: "تسجيل الدخول",
        hero_tag: "كل متاجر الأثاث المفضّلة لديك في منصة واحدة",
        hero_title: "اكتشف أثاث منزلك القادم مع روّاق",
        hero_subtitle: "تصفّح تشكيلات متنوعة من أفضل متاجر الأثاث في السعودية، وقارن بين الأسعار والأنماط، واطلب مباشرة إلى باب منزلك.",
        hero_cta_primary: "تصفّح الأكثر مبيعاً",
        hero_cta_secondary: "استكشف الأحدث",
        hero_stat_stores: "متجر أثاث",
        hero_stat_products: "منتج متنوع",
        hero_stat_cities: "مدينة داخل المملكة",
        hero_card_living: "غرف معيشة أنيقة",
        hero_card_living_text: "تشكيلات كنب وطاولات تناسب كل الأذواق.",
        hero_card_bedroom: "غرف نوم مريحة",
        hero_card_bedroom_text: "أسرّة وخزائن بتصاميم عصرية.",
        search_placeholder: "ابحث عن منتج أو فئة...",
        chip_all: "الكل",
        chip_furniture: "أثاث",
        chip_decor: "ديكور منزلي",
        chip_chairs: "كراسي",
        chip_tables: "طاولات",
        section_top_sellers: "الأكثر مبيعاً",
        section_top_sellers_sub: "منتجات شائعة تم اختيارها من عدة متاجر إلكترونية شريكة.",
        section_latest: "أحدث الإضافات",
        section_latest_sub: "اطّلع على آخر القطع المضافة من مختلف المتاجر.",
        loading_products: "يتم تحميل المنتجات...",
        error_products: "حدث خطأ أثناء تحميل المنتجات. حاول مرة أخرى لاحقاً.",
        footer_about_title: "عن روّاق",
        footer_about_text: "روّاق للمفروشات منصّة إلكترونية تجمع أفضل متاجر الأثاث التي تشحن إلى جميع مناطق المملكة العربية السعودية في مكان واحد.",
        footer_links_title: "روابط سريعة",
        footer_account: "حسابي",
        footer_support_title: "خدمة العملاء",
        footer_support_shipping: "الشحن إلى جميع مدن المملكة",
        footer_support_returns: "سياسة إرجاع خلال 14 يوم",
        footer_support_contact: "تواصل معنا عبر البريد أو الواتساب",
        footer_bottom: "جميع الحقوق محفوظة - روّاق للمفروشات",
        btn_details: "عرض التفاصيل",
        btn_add_to_cart: "أضف إلى السلة",
        from_store: "من متجر",
        loading_product: "يتم تحميل تفاصيل المنتج...",
        error_product: "لم يتم العثور على المنتج.",
        breadcrumb_home: "الرئيسية",
        breadcrumb_products: "المنتجات",
        breadcrumb_product_detail: "تفاصيل المنتج",
        cart_title: "سلة التسوق",
        cart_product: "المنتج",
        cart_price: "السعر",
        cart_quantity: "الكمية",
        cart_total: "الإجمالي",
        cart_summary_title: "ملخص الطلب",
        cart_items_count: "عدد العناصر",
        cart_grand_total: "الإجمالي الكلي",
        cart_checkout_btn: "إتمام الشراء",
        cart_continue_btn: "متابعة التسوق",
        cart_empty: "سلة التسوق فارغة حالياً.",
        checkout_title: "إتمام الدفع",
        checkout_shipping_title: "بيانات التوصيل",
        checkout_full_name: "الاسم الكامل",
        checkout_phone: "رقم الجوال",
        checkout_address: "العنوان الكامل",
        checkout_payment_title: "بيانات الدفع",
        checkout_card_number: "رقم البطاقة",
        checkout_expiry: "تاريخ الانتهاء",
        checkout_cvv: "CVV",
        checkout_pay_btn: "الدفع الآن",
        checkout_note: "نموذج تجريبي فقط، لن يتم خصم أي مبلغ فعليًا.",
        checkout_summary_title: "ملخص الطلب",
        checkout_total: "الإجمالي:",
        login_title: "تسجيل الدخول إلى روّاق",
        login_subtitle: "سجّل الدخول للوصول إلى سلة التسوق والمفضّلة وتتبع طلباتك.",
        login_email: "البريد الإلكتروني",
        login_password: "كلمة المرور",
        login_btn: "تسجيل الدخول",
        login_note: "هذه صفحة تجريبية وغير مرتبطة بنظام حسابات حقيقي.",
        success_order: "تم استلام طلبك بنجاح (تجريبي). شكراً لثقتك في روّاق!"
    },
    en: {
        nav_home: "Home",
        nav_top_sellers: "Top Sellers",
        nav_latest: "Latest",
        nav_cart: "Cart",
        nav_login: "Login",
        hero_tag: "All your favorite furniture stores in one platform",
        hero_title: "Discover your next home look with Ruwwaq",
        hero_subtitle: "Browse diverse collections from top furniture stores that ship across Saudi Arabia, compare styles and prices, and order to your doorstep.",
        hero_cta_primary: "Browse Top Sellers",
        hero_cta_secondary: "Explore Latest",
        hero_stat_stores: "Furniture Stores",
        hero_stat_products: "Products",
        hero_stat_cities: "Cities in KSA",
        hero_card_living: "Elegant living rooms",
        hero_card_living_text: "Curated sofas and tables for every style.",
        hero_card_bedroom: "Cozy bedrooms",
        hero_card_bedroom_text: "Beds and wardrobes with modern designs.",
        search_placeholder: "Search for a product or category...",
        chip_all: "All",
        chip_furniture: "Furniture",
        chip_decor: "Home decor",
        chip_chairs: "Chairs",
        chip_tables: "Tables",
        section_top_sellers: "Top Sellers",
        section_top_sellers_sub: "Popular products from multiple partner stores.",
        section_latest: "Latest Arrivals",
        section_latest_sub: "See the newest pieces added from different stores.",
        loading_products: "Loading products...",
        error_products: "Error loading products. Please try again later.",
        footer_about_title: "About Ruwwaq",
        footer_about_text: "Ruwwaq Furniture is an online platform that unifies top furniture stores that ship to all regions of Saudi Arabia.",
        footer_links_title: "Quick Links",
        footer_account: "My Account",
        footer_support_title: "Customer Care",
        footer_support_shipping: "Shipping across all Saudi cities",
        footer_support_returns: "14-day return policy",
        footer_support_contact: "Contact us via email or WhatsApp",
        footer_bottom: "All rights reserved - Ruwwaq Furniture",
        btn_details: "View Details",
        btn_add_to_cart: "Add to Cart",
        from_store: "From",
        loading_product: "Loading product details...",
        error_product: "Product not found.",
        breadcrumb_home: "Home",
        breadcrumb_products: "Products",
        breadcrumb_product_detail: "Product Details",
        cart_title: "Shopping Cart",
        cart_product: "Product",
        cart_price: "Price",
        cart_quantity: "Qty",
        cart_total: "Total",
        cart_summary_title: "Order Summary",
        cart_items_count: "Items count",
        cart_grand_total: "Grand total",
        cart_checkout_btn: "Proceed to Checkout",
        cart_continue_btn: "Continue Shopping",
        cart_empty: "Your cart is currently empty.",
        checkout_title: "Checkout",
        checkout_shipping_title: "Shipping details",
        checkout_full_name: "Full name",
        checkout_phone: "Mobile number",
        checkout_address: "Full address",
        checkout_payment_title: "Payment details",
        checkout_card_number: "Card number",
        checkout_expiry: "Expiry date",
        checkout_cvv: "CVV",
        checkout_pay_btn: "Pay now",
        checkout_note: "Demo only, no real payment will be processed.",
        checkout_summary_title: "Order summary",
        checkout_total: "Total:",
        login_title: "Login to Ruwwaq",
        login_subtitle: "Sign in to access your cart, favorites and order tracking.",
        login_email: "Email address",
        login_password: "Password",
        login_btn: "Login",
        login_note: "This is a demo page and is not connected to a real account system.",
        success_order: "Your order has been received successfully (demo). Thank you for choosing Ruwwaq!"
    }
};

function initLanguage() {
    let lang = localStorage.getItem('lang');
    if (!lang) {
        lang = document.body.getAttribute('data-lang') || 'ar';
    }
    setLanguage(lang);
}

function setLanguage(lang) {
    if (!translations[lang]) lang = 'ar';
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    document.body.setAttribute('data-lang', lang);
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.setAttribute('placeholder', translations[lang][key]);
        }
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.langSwitch === lang);
    });

    formatAllPrices();
}

function setupLangButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang-switch');
            setLanguage(lang);
        });
    });
}

/* =======================
   Prices (SAR)
   ======================= */

function formatPriceSAR(value) {
    const lang = document.body.getAttribute('data-lang') || 'ar';
    const formatted = new Intl.NumberFormat(lang === 'ar' ? 'ar-SA' : 'en-SA', {
        style: 'currency',
        currency: 'SAR'
    }).format(value);
    return formatted;
}

function formatAllPrices() {
    document.querySelectorAll('[data-price-value]').forEach(el => {
        const val = parseFloat(el.getAttribute('data-price-value')) || 0;
        el.textContent = formatPriceSAR(val);
    });
}

/* =======================
   Fetch products
   ======================= */

async function fetchAllProducts() {
    const res = await fetch('api/all-products.php');
    if (!res.ok) throw new Error('Failed to fetch');
    const data = await res.json();
    return data;
}

/* =======================
   Home page
   ======================= */

async function loadHomeProducts() {
    const topGrid = document.getElementById('top-sellers-grid');
    const latestGrid = document.getElementById('latest-products-grid');
    const loadingEl = document.getElementById('top-sellers-loading');
    const errorEl = document.getElementById('top-sellers-error');

    if (!topGrid || !latestGrid) return;

    loadingEl.style.display = 'block';
    errorEl.style.display = 'none';
    topGrid.innerHTML = '';
    latestGrid.innerHTML = '';

    try {
        const products = await fetchAllProducts();
        window._allProducts = products;

        // simple: top sellers = first 8, latest = rest
        const top = products.slice(0, 8);
        const latest = products.slice(8, 8 + 20);

        renderProductGrid(topGrid, top);
        renderProductGrid(latestGrid, latest);

        loadingEl.style.display = 'none';
        formatAllPrices();
    } catch (e) {
        console.error(e);
        loadingEl.style.display = 'none';
        errorEl.style.display = 'block';
    }
}

function renderProductGrid(container, products) {
    const lang = document.body.getAttribute('data-lang') || 'ar';
    container.innerHTML = '';

    products.forEach(p => {
        const title = lang === 'ar' ? (p.name_ar || p.name_en) : (p.name_en || p.name_ar);
        const categoryText = p.category || '';
        const card = document.createElement('div');
        card.className = 'product-card card';

        const safeImage = p.image && p.image.startsWith('http')
            ? p.image
            : p.image || 'assets/img/placeholder-furniture.jpg';

        card.innerHTML = `
            <div class="product-image-wrapper">
                <img src="${safeImage}" alt="${title}" class="product-image">
            </div>
            <div class="product-meta-top">
                <div class="product-title">${title}</div>
                <div class="product-category-pill">${categoryText}</div>
            </div>
            <div class="product-meta-bottom">
                <div class="product-price" data-price-value="${p.price_sar}"></div>
                <div class="product-store">
                    <span data-i18n="from_store"></span> ${p.store}
                </div>
            </div>
            <div class="product-actions">
                <a href="product.php?id=${encodeURIComponent(p.id)}" class="btn-secondary" data-i18n="btn_details"></a>
                <button class="btn-primary btn-add" data-id="${p.id}">
                    <span data-i18n="btn_add_to_cart"></span>
                </button>
            </div>
        `;

        container.appendChild(card);
    });

    // Re-apply translations for new elements
    const langCurrent = document.body.getAttribute('data-lang') || 'ar';
    setLanguage(langCurrent);

    container.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const product = window._allProducts?.find(p => p.id === id);
            if (product) {
                addToCart(product);
            }
        });
    });
}

function setupChipsFilter() {
    const chips = document.querySelectorAll('.chip');
    if (!chips.length) return;

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            applyFilters();
        });
    });
}

function setupSearchFilter() {
    const input = document.getElementById('search-input');
    if (!input) return;
    input.addEventListener('input', () => applyFilters());
}

function applyFilters() {
    if (!window._allProducts) return;

    const chips = document.querySelectorAll('.chip');
    let selectedCategory = '';
    chips.forEach(chip => {
        if (chip.classList.contains('active')) {
            selectedCategory = chip.getAttribute('data-category') || '';
        }
    });

    const searchInput = document.getElementById('search-input');
    const q = searchInput ? searchInput.value.trim().toLowerCase() : '';

    let filtered = window._allProducts.slice();

    if (selectedCategory) {
        filtered = filtered.filter(p =>
            p.category &&
            p.category.toLowerCase().includes(selectedCategory.toLowerCase())
        );
    }

    if (q) {
        filtered = filtered.filter(p => {
            const ar = (p.name_ar || '').toLowerCase();
            const en = (p.name_en || '').toLowerCase();
            const cat = (p.category || '').toLowerCase();
            return ar.includes(q) || en.includes(q) || cat.includes(q);
        });
    }

    const topGrid = document.getElementById('top-sellers-grid');
    const latestGrid = document.getElementById('latest-products-grid');
    if (!topGrid || !latestGrid) return;

    const top = filtered.slice(0, 8);
    const latest = filtered.slice(8, 8 + 20);

    renderProductGrid(topGrid, top);
    renderProductGrid(latestGrid, latest);
}

/* =======================
   Product detail
   ======================= */

async function loadProductDetail() {
    const detailEl = document.getElementById('product-detail');
    const loadingEl = document.getElementById('product-detail-loading');
    const errorEl = document.getElementById('product-detail-error');
    if (!detailEl) return;

    const id = detailEl.getAttribute('data-product-id');
    loadingEl.style.display = 'block';
    errorEl.style.display = 'none';
    detailEl.style.display = 'none';

    try {
        if (!window._allProducts) {
            window._allProducts = await fetchAllProducts();
        }
        const product = window._allProducts.find(p => p.id === id);
        if (!product) throw new Error('Not found');

        const lang = document.body.getAttribute('data-lang') || 'ar';
        const title = lang === 'ar' ? (product.name_ar || product.name_en) : (product.name_en || product.name_ar);
        const safeImage = product.image && product.image.startsWith('http')
            ? product.image
            : product.image || 'assets/img/placeholder-furniture.jpg';

        detailEl.innerHTML = `
            <div class="product-detail-main">
                <img src="${safeImage}" alt="${title}">
            </div>
            <div class="product-detail-meta">
                <h2>${title}</h2>
                <p>${product.description_en || ''}</p>
                <p class="product-store">
                    <span data-i18n="from_store"></span> ${product.store}
                </p>
                <p class="product-price" data-price-value="${product.price_sar}"></p>
                <div class="product-actions">
                    <button class="btn-primary btn-add-detail">
                        <span data-i18n="btn_add_to_cart"></span>
                    </button>
                </div>
            </div>
        `;

        loadingEl.style.display = 'none';
        detailEl.style.display = 'grid';

        const langCurrent = document.body.getAttribute('data-lang') || 'ar';
        setLanguage(langCurrent);

        detailEl.querySelector('.btn-add-detail').addEventListener('click', () => {
            addToCart(product);
        });

    } catch (e) {
        console.error(e);
        loadingEl.style.display = 'none';
        errorEl.style.display = 'block';
    }
}

/* =======================
   Cart (localStorage)
   ======================= */

function getCart() {
    try {
        const json = localStorage.getItem('cart');
        return json ? JSON.parse(json) : [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount(cart);
}

function addToCart(product) {
    const cart = getCart();
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: product.id,
            name_ar: product.name_ar,
            name_en: product.name_en,
            price_sar: product.price_sar,
            image: product.image,
            store: product.store,
            qty: 1
        });
    }
    saveCart(cart);

    const lang = document.body.getAttribute('data-lang') || 'ar';
    const title = lang === 'ar' ? (product.name_ar || product.name_en) : (product.name_en || product.name_ar);
    const msg = lang === 'ar'
        ? `تمت إضافة "${title}" إلى السلة.`
        : `"${title}" has been added to your cart.`;
    alert(msg);
}

function updateCartCount(cart = null) {
    if (!cart) cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const el = document.getElementById('cart-count');
    if (el) el.textContent = count;
}

function initCartCount() {
    updateCartCount();
}

function renderCart() {
    const cart = getCart();
    const tbody = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-grand-total');
    const countEl = document.getElementById('cart-items-count');
    const emptyEl = document.getElementById('cart-empty');
    if (!tbody || !totalEl || !countEl) return;

    tbody.innerHTML = '';

    if (cart.length === 0) {
        emptyEl.style.display = 'block';
        countEl.textContent = '0';
        totalEl.setAttribute('data-price-value', '0');
        formatAllPrices();
        return;
    }

    emptyEl.style.display = 'none';

    let grandTotal = 0;
    let itemCount = 0;

    cart.forEach(item => {
        const lang = document.body.getAttribute('data-lang') || 'ar';
        const title = lang === 'ar' ? (item.name_ar || item.name_en) : (item.name_en || item.name_ar);
        const rowTotal = item.price_sar * item.qty;
        grandTotal += rowTotal;
        itemCount += item.qty;

        const safeImage = item.image && item.image.startsWith('http')
            ? item.image
            : item.image || 'assets/img/placeholder-furniture.jpg';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div style="display:flex;align-items:center;gap:8px;">
                    <img src="${safeImage}" alt="${title}" style="width:48px;height:48px;border-radius:10px;object-fit:cover;">
                    <div>
                        <div>${title}</div>
                        <div class="product-store">${item.store}</div>
                    </div>
                </div>
            </td>
            <td data-price-value="${item.price_sar}"></td>
            <td>
                <input type="number" min="1" value="${item.qty}" class="cart-qty-input" data-id="${item.id}" style="width:60px;">
            </td>
            <td class="cart-row-total" data-price-value="${rowTotal}"></td>
            <td>
                <button class="btn-secondary btn-remove" data-id="${item.id}">✕</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    countEl.textContent = itemCount.toString();
    totalEl.setAttribute('data-price-value', grandTotal);
    formatAllPrices();

    tbody.querySelectorAll('.cart-qty-input').forEach(input => {
        input.addEventListener('change', () => {
            const id = input.getAttribute('data-id');
            let qty = parseInt(input.value, 10);
            if (isNaN(qty) || qty < 1) qty = 1;
            const cart = getCart();
            const item = cart.find(i => i.id === id);
            if (item) {
                item.qty = qty;
            }
            saveCart(cart);
            renderCart();
        });
    });

    tbody.querySelectorAll('.btn-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            let cart = getCart();
            cart = cart.filter(i => i.id !== id);
            saveCart(cart);
            renderCart();
        });
    });
}

/* =======================
   Checkout
   ======================= */

function renderCheckoutSummary() {
    const listEl = document.getElementById('checkout-items');
    const totalEl = document.getElementById('checkout-total');
    if (!listEl || !totalEl) return;

    const cart = getCart();
    listEl.innerHTML = '';

    let total = 0;

    cart.forEach(item => {
        const lang = document.body.getAttribute('data-lang') || 'ar';
        const title = lang === 'ar' ? (item.name_ar || item.name_en) : (item.name_en || item.name_ar);
        const rowTotal = item.price_sar * item.qty;
        total += rowTotal;

        const li = document.createElement('li');
        li.textContent = `${title} × ${item.qty}`;
        listEl.appendChild(li);
    });

    totalEl.setAttribute('data-price-value', total);
    formatAllPrices();
}

function setupCheckoutForm() {
    const form = document.getElementById('checkout-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const lang = document.body.getAttribute('data-lang') || 'ar';
        const msg = translations[lang].success_order;
        alert(msg);
        saveCart([]);
        window.location.href = 'index.php';
    });
}
