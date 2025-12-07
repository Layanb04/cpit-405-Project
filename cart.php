<?php
$page = 'cart';
include 'header.php';
?>
<section class="cart-page">
    <h2 data-i18n="cart_title">سلة التسوق</h2>

    <div class="cart-layout">
        <div class="card cart-items-card">
            <table class="cart-table">
                <thead>
                    <tr>
                        <th data-i18n="cart_product">المنتج</th>
                        <th data-i18n="cart_price">السعر</th>
                        <th data-i18n="cart_quantity">الكمية</th>
                        <th data-i18n="cart_total">الإجمالي</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody id="cart-items">
                    <!-- JS -->
                </tbody>
            </table>
            <p id="cart-empty" class="empty-message" style="display:none;" data-i18n="cart_empty">
                سلة التسوق فارغة حالياً.
            </p>
        </div>

        <aside class="card cart-summary-card">
            <h3 data-i18n="cart_summary_title">ملخص الطلب</h3>
            <div class="cart-summary-row">
                <span data-i18n="cart_items_count">عدد العناصر</span>
                <span id="cart-items-count">0</span>
            </div>
            <div class="cart-summary-row">
                <span data-i18n="cart_grand_total">الإجمالي الكلي</span>
                <span id="cart-grand-total" data-price-value="0"></span>
            </div>
            <button class="btn-primary cart-checkout-btn" onclick="window.location.href='checkout.php'" data-i18n="cart_checkout_btn">
                إتمام الشراء
            </button>
            <button class="btn-secondary cart-continue-btn" onclick="window.location.href='index.php'" data-i18n="cart_continue_btn">
                متابعة التسوق
            </button>
        </aside>
    </div>
</section>
<?php
include 'footer.php';
?>
