<?php
$page = 'checkout';
include 'header.php';
?>
<section class="checkout-page">
    <h2 data-i18n="checkout_title">إتمام الدفع</h2>

    <div class="checkout-layout">
        <form class="card form-card" id="checkout-form">
            <h3 data-i18n="checkout_shipping_title">بيانات التوصيل</h3>
            <label>
                <span data-i18n="checkout_full_name">الاسم الكامل</span>
                <input type="text" name="full_name" required>
            </label>
            <label>
                <span data-i18n="checkout_phone">رقم الجوال</span>
                <input type="tel" name="phone" required>
            </label>
            <label>
                <span data-i18n="checkout_address">العنوان الكامل</span>
                <textarea name="address" required></textarea>
            </label>

            <h3 data-i18n="checkout_payment_title">بيانات الدفع</h3>
            <label>
                <span data-i18n="checkout_card_number">رقم البطاقة</span>
                <input type="text" name="card_number" required>
            </label>
            <div class="form-row">
                <label>
                    <span data-i18n="checkout_expiry">تاريخ الانتهاء</span>
                    <input type="text" name="expiry" placeholder="MM/YY" required>
                </label>
                <label>
                    <span data-i18n="checkout_cvv">CVV</span>
                    <input type="text" name="cvv" required>
                </label>
            </div>

            <button type="submit" class="btn-primary" data-i18n="checkout_pay_btn">الدفع الآن</button>
            <p class="form-note" data-i18n="checkout_note">
                نموذج تجريبي فقط، لن يتم خصم أي مبلغ فعليًا.
            </p>
        </form>

        <aside class="card checkout-summary-card">
            <h3 data-i18n="checkout_summary_title">ملخص الطلب</h3>
            <ul id="checkout-items">
                <!-- JS -->
            </ul>
            <p class="summary-total">
                <span data-i18n="checkout_total">الإجمالي:</span>
                <span id="checkout-total" data-price-value="0"></span>
            </p>
        </aside>
    </div>
</section>
<?php
include 'footer.php';
?>
