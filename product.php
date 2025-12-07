<?php
$page = 'product';
include 'header.php';
$id = isset($_GET['id']) ? $_GET['id'] : '';
?>
<section class="product-detail-wrapper">
    <div class="breadcrumb">
        <a href="index.php" data-i18n="breadcrumb_home">الرئيسية</a>
        <span>›</span>
        <a href="index.php#latest-products" data-i18n="breadcrumb_products">المنتجات</a>
        <span>›</span>
        <span data-i18n="breadcrumb_product_detail">تفاصيل المنتج</span>
    </div>

    <div id="product-detail" class="product-detail card" data-product-id="<?php echo htmlspecialchars($id); ?>">
        <!-- Filled by JS -->
    </div>
    <div id="product-detail-loading" class="loading" data-i18n="loading_product">
        يتم تحميل تفاصيل المنتج...
    </div>
    <div id="product-detail-error" class="error-message" style="display:none;" data-i18n="error_product">
        لم يتم العثور على المنتج.
    </div>
</section>
<?php
include 'footer.php';
?>
