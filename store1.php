<?php
header('Content-Type: application/json; charset=utf-8');

$products = [
    [
        "id" => "s1-1",
        "store" => "Store 1",
        "name_ar" => "كنبة حديثة ثلاثية",
        "name_en" => "Modern 3-Seater Sofa",
        "price_sar" => 1899,
        "image" => "assets/img/placeholder-furniture.jpg",
        "category" => "sofa"
    ],
    [
        "id" => "s1-2",
        "store" => "Store 1",
        "name_ar" => "سرير ملكي مع تخزين",
        "name_en" => "King Bed with Storage",
        "price_sar" => 2999,
        "image" => "assets/img/placeholder-furniture.jpg",
        "category" => "bed"
    ]
];

echo json_encode($products, JSON_UNESCAPED_UNICODE);
