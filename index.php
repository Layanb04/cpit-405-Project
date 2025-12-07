<?php
$page = 'home';
include 'header.php';
?>
<section class="hero">
    <div class="hero-text">
        <div class="hero-tag" data-i18n="hero_tag">كل متاجر الأثاث المفضّلة لديك في منصة واحدة</div>
        <h1 data-i18n="hero_title">اكتشف أثاث منزلك القادم مع روّاق</h1>
        <p class="hero-subtitle" data-i18n="hero_subtitle">
            تصفّح تشكيلات متنوعة من أفضل متاجر الأثاث في السعودية، وقارن بين الأسعار والأنماط، واطلب مباشرة إلى باب منزلك.
        </p>
        <div class="hero-actions">
            <a href="#top-sellers" class="btn-primary" data-i18n="hero_cta_primary">تصفّح الأكثر مبيعاً</a>
            <a href="#latest-products" class="btn-secondary" data-i18n="hero_cta_secondary">استكشف الأحدث</a>
        </div>
        <div class="hero-stats">
            <div class="stat">
                <span class="stat-number">+20</span>
                <span class="stat-label" data-i18n="hero_stat_stores">متجر أثاث</span>
            </div>
            <div class="stat">
                <span class="stat-number">+500</span>
                <span class="stat-label" data-i18n="hero_stat_products">منتج متنوع</span>
            </div>
            <div class="stat">
                <span class="stat-number">+30</span>
                <span class="stat-label" data-i18n="hero_stat_cities">مدينة داخل المملكة</span>
            </div>
        </div>
    </div>
    <div class="hero-visual">
        <div class="hero-main-card">
            <img src="assets/img/placeholder-furniture.jpg" alt="غرفة معيشة عصرية" class="hero-main-image">
            <div class="hero-floating-card hero-floating-top">
                <div class="hero-floating-title" data-i18n="hero_card_living">غرف معيشة أنيقة</div>
                <div class="hero-floating-text" data-i18n="hero_card_living_text">
                    تشكيلات كنب وطاولات تناسب كل الأذواق.
                </div>
            </div>
            <div class="hero-floating-card hero-floating-bottom">
                <div class="hero-floating-title" data-i18n="hero_card_bedroom">غرف نوم مريحة</div>
                <div class="hero-floating-text" data-i18n="hero_card_bedroom_text">
                    أسرّة، خزائن، وتسريحات من متاجر مختلفة.
                </div>
            </div>
        </div>
    </div>
</section>

<section class="filters-section">
    <div class="filters-inner">
        <input type="text" id="search-input" class="search-input" data-i18n-placeholder="search_placeholder" placeholder="ابحث عن منتج أو فئة...">
        <div class="categories-chips">
            <button class="chip active" data-category="" data-i18n="chip_all">الكل</button>
            <button class="chip" data-category="furniture" data-i18n="chip_furniture">أثاث</button>
            <button class="chip" data-category="home-decoration" data-i18n="chip_decor">ديكور منزلي</button>
            <button class="chip" data-category="chairs" data-i18n="chip_chairs">كراسي</button>
            <button class="chip" data-category="tables" data-i18n="chip_tables">طاولات</button>
        </div>
    </div>
</section>

<section class="products-section" id="top-sellers">
    <div class="section-header">
        <h2 data-i18n="section_top_sellers">الأكثر مبيعاً</h2>
        <p data-i18n="section_top_sellers_sub">
            منتجات شائعة تم اختيارها من عدة متاجر إلكترونية شريكة.
        </p>
    </div>
    <div id="top-sellers-grid" class="product-grid">
        <!-- Filled by JS -->
    </div>
    <div class="loading" id="top-sellers-loading" data-i18n="loading_products">
        يتم تحميل المنتجات...
    </div>
    <div class="error-message" id="top-sellers-error" style="display:none;" data-i18n="error_products">
        حدث خطأ أثناء تحميل المنتجات. حاول مرة أخرى لاحقاً.
    </div>
</section>

<section class="products-section" id="latest-products">
    <div class="section-header">
        <h2 data-i18n="section_latest">أحدث الإضافات</h2>
        <p data-i18n="section_latest_sub">
            اطّلع على آخر القطع المضافة من مختلف المتاجر.
        </p>
    </div>
    <div id="latest-products-grid" class="product-grid">
        <!-- Filled by JS -->
    </div>
</section>
<?php
include 'footer.php';
?>
