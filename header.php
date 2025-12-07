<?php
// header.php
$lang = isset($_GET['lang']) ? $_GET['lang'] : 'ar';
if (!in_array($lang, ['ar', 'en'])) {
    $lang = 'ar';
}
$page = $page ?? 'home';
?>
<!DOCTYPE html>
<html lang="<?php echo $lang; ?>">
<head>
    <meta charset="UTF-8">
    <title><?php echo $lang === 'ar' ? 'روّاق للمفروشات' : 'Ruwwaq Furniture'; ?></title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="assets/css/styles.css">
</head>
<body data-lang="<?php echo $lang; ?>" data-page="<?php echo htmlspecialchars($page); ?>">
<header class="main-header">
    <div class="header-left">
        <a href="index.php?lang=<?php echo $lang; ?>" class="logo">
<div class="logo-icon">
    <img src="assets/img/logo-ruwwaq.png" alt="Ruwwaq Furniture Logo" class="logo-img">
</div>
            <div class="logo-text">
                <span class="logo-main"><?php echo $lang === 'ar' ? 'روّاق للمفروشات' : 'Ruwwaq Furniture'; ?></span>
                <span class="logo-sub"><?php echo $lang === 'ar' ? 'منصّة تجمع أفضل متاجر الأثاث في مكان واحد' : 'A platform that unifies top furniture stores in one place'; ?></span>
            </div>
        </a>
    </div>

    <nav class="main-nav">
        <a href="index.php?lang=<?php echo $lang; ?>" data-i18n="nav_home">الرئيسية</a>
        <a href="index.php?lang=<?php echo $lang; ?>#top-sellers" data-i18n="nav_top_sellers">الأكثر مبيعاً</a>
        <a href="index.php?lang=<?php echo $lang; ?>#latest-products" data-i18n="nav_latest">الأحدث</a>
        <a href="cart.php?lang=<?php echo $lang; ?>" data-i18n="nav_cart">السلة</a>
        <a href="login.php?lang=<?php echo $lang; ?>" data-i18n="nav_login">تسجيل الدخول</a>
    </nav>

    <div class="header-right">
        <div class="lang-switch">
            <button class="lang-btn" data-lang-switch="ar">عربي</button>
            <button class="lang-btn" data-lang-switch="en">EN</button>
        </div>
        <a href="cart.php?lang=<?php echo $lang; ?>" class="cart-pill">
            <span class="cart-icon">🛒</span>
            <span data-i18n="nav_cart">السلة</span>
            <span id="cart-count" class="cart-count">0</span>
        </a>
    </div>
</header>

<main class="page-content">
