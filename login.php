<?php
$page = 'login';
include 'header.php';
?>
<section class="auth-page">
    <div class="card auth-card">
        <h2 data-i18n="login_title">تسجيل الدخول إلى روّاق</h2>
        <p class="auth-subtitle" data-i18n="login_subtitle">
            سجّل الدخول للوصول إلى سلة التسوق والمفضّلة وتتبع طلباتك.
        </p>

        <form method="post" action="#" class="form-card">
            <label>
                <span data-i18n="login_email">البريد الإلكتروني</span>
                <input type="email" name="email" required>
            </label>
            <label>
                <span data-i18n="login_password">كلمة المرور</span>
                <input type="password" name="password" required>
            </label>
            <button type="submit" class="btn-primary" data-i18n="login_btn">تسجيل الدخول</button>
            <p class="form-note" data-i18n="login_note">
                هذه صفحة تجريبية وغير مرتبطة بنظام حسابات حقيقي.
            </p>
        </form>
    </div>
</section>
<?php
include 'footer.php';
?>

