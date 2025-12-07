<?php
header('Content-Type: application/json; charset=utf-8');

$products = [
    [
        "id" => "s2-1",
        "store" => "Store 2",
        "name_ar" => "طاولة قهوة رخامية",
        "name_en" => "Marble Coffee Table",
        "price_sar" => 799,
        "image" => "assets/img/placeholder-furniture.jpg",
        "category" => "table"
    ],
    [
        "id" => "s2-2",
        "store" => "Store 2",
        "name_ar" => "كرسي استرخاء مريح",
        "name_en" => "Comfort Lounge Chair",
        "price_sar" => 999,
        "image" => "assets/img/placeholder-furniture.jpg",
        "category" => "chair"
    ]
];

echo json_encode($products, JSON_UNESCAPED_UNICODE);
