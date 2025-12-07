<?php
// api/all-products.php
header('Content-Type: application/json; charset=utf-8');

function fetch_json($url) {
    $context = stream_context_create([
        'http' => [
            'timeout' => 8,
        ],
        'ssl' => [
            'verify_peer'      => false,
            'verify_peer_name' => false,
        ],
    ]);

    $json = @file_get_contents($url, false, $context);
    if ($json === false) {
        return null;
    }

    $data = json_decode($json, true);
    return $data;
}


function guess_arabic_fields($titleEn, $category) {
    $lower = strtolower($titleEn . ' ' . $category);

    $name_ar = 'قطعة أثاث عصرية';
    $desc_ar = 'قطعة أثاث عصرية مناسبة لمختلف ديكورات المنزل.';

    if (strpos($lower, 'chair') !== false) {
        $name_ar = 'كرسي أنيق';
        $desc_ar = 'كرسي مريح بتصميم عصري يناسب غرف الجلوس أو طاولة الطعام.';
    } elseif (strpos($lower, 'sofa') !== false || strpos($lower, 'couch') !== false) {
        $name_ar = 'كنبة عصرية';
        $desc_ar = 'كنبة مريحة بتصميم حديث تضيف لمسة فاخرة لغرفة المعيشة.';
    } elseif (strpos($lower, 'table') !== false || strpos($lower, 'desk') !== false) {
        $name_ar = 'طاولة أنيقة';
        $desc_ar = 'طاولة عملية بتصميم بسيط تناسب الاستخدام اليومي.';
    } elseif (strpos($lower, 'lamp') !== false || strpos($lower, 'light') !== false) {
        $name_ar = 'مصباح ديكوري';
        $desc_ar = 'مصباح إضاءة لطيف يضفي أجواء دافئة على المكان.';
    } elseif (strpos($lower, 'bed') !== false) {
        $name_ar = 'سرير مريح';
        $desc_ar = 'سرير مريح بتصميم أنيق يوفّر تجربة نوم هانئة.';
    }

    return [$name_ar, $desc_ar];
}


function map_dummy_products($data, $storeName) {
    if (!is_array($data)) return [];

    $list   = isset($data['products']) ? $data['products'] : $data;
    $result = [];

    foreach ($list as $p) {
        if (!is_array($p)) continue;

        $price    = isset($p['price']) ? (float)$p['price'] : 0;
        $priceSar = round($price * 3.75);

        $image = $p['thumbnail'] ?? null;
        if (!$image && isset($p['images'][0])) {
            $image = $p['images'][0];
        }
        if (!$image) {
            // relative to site root (works from PHP + browser)
            $image = 'assets/img/placeholder-furniture.jpg';
        }

        $category = isset($p['category']) ? $p['category'] : '';
        $idPart   = isset($p['id']) ? $p['id'] : uniqid();

        [$name_ar, $desc_ar] = guess_arabic_fields($p['title'] ?? '', $category);

        $result[] = [
            'id'             => $storeName . '-' . $idPart,
            'store'          => $storeName,
            'name_en'        => $p['title'] ?? '',
            'name_ar'        => $name_ar,
            'price_sar'      => $priceSar,
            'image'          => $image,
            'category'       => $category,
            'description_en' => $p['description'] ?? '',
            'description_ar' => $desc_ar,
        ];
    }

    return $result;
}



// Store 1: DummyJSON furniture
$dataFurniture = fetch_json('https://dummyjson.com/products/category/furniture?limit=100');
$store1        = map_dummy_products($dataFurniture, 'Global Furniture Store');

// Store 2: DummyJSON home decoration
$dataDecor = fetch_json('https://dummyjson.com/products/category/home-decoration?limit=100');
$store2    = map_dummy_products($dataDecor, 'Home Decor Hub');

// Base list: all real furniture/home products from APIs
$baseProducts = array_merge($store1, $store2);

// If APIs failed completely, return fallback now
if (empty($baseProducts)) {
    $fallback = [
        [
            'id'             => 'local-1',
            'store'          => 'روّاق للمفروشات',
            'name_en'        => 'Modern Sofa',
            'name_ar'        => 'كنبة عصرية',
            'price_sar'      => 1899,
            'image'          => 'assets/img/placeholder-furniture.jpg',
            'category'       => 'furniture',
            'description_en' => 'A modern sofa piece.',
            'description_ar' => 'كنبة مريحة بتصميم حديث تضيف لمسة فاخرة لغرفة المعيشة.',
        ],
    ];
    echo json_encode($fallback, JSON_UNESCAPED_UNICODE);
    exit;
}


$all = $baseProducts;

// Target: minimum number of products you want to show
$targetCount = 120;

// Extra store names to simulate multiple suppliers
$extraStoreNames = [
    'معرض الرياض للأثاث',
    'روّاق بلس',
    'غرفة الأحلام',
    'لمسات الديكور',
    'بيوت مودرن',
];

// If not enough real products, create variations
if (count($all) < $targetCount) {
    $variants   = [];
    $baseCount  = count($baseProducts);
    $storeCount = count($extraStoreNames);

    $i = 0;
    while (count($all) + count($variants) < $targetCount) {
        $src = $baseProducts[$i % $baseCount];

        // Choose a virtual store name
        $storeName = $extraStoreNames[$i % $storeCount];

        // Slightly modify the price (± up to ~20%) to look different
        $factor        = 0.85 + (($i % 7) * 0.05); // 0.85 .. 1.15
        $variantPrice  = max(100, round($src['price_sar'] * $factor));

        $variants[] = [
            'id'             => $src['id'] . '-v' . $i,
            'store'          => $storeName,
            'name_en'        => $src['name_en'],
            'name_ar'        => $src['name_ar'],
            'price_sar'      => $variantPrice,
            'image'          => $src['image'],
            'category'       => $src['category'],
            'description_en' => $src['description_en'],
            'description_ar' => $src['description_ar'],
        ];

        $i++;
    }

    $all = array_merge($all, $variants);
}

// Output JSON
echo json_encode($all, JSON_UNESCAPED_UNICODE);

