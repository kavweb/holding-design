<?php
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
steel_cors();

try {
    $pdo = steel_pdo();
    $type = $_GET['type'] ?? 'market';
    if (!in_array($type, ['market', 'exchange', 'giig'], true)) {
        $type = 'market';
    }
    $category = trim((string)($_GET['category'] ?? ''));
    $q = trim((string)($_GET['q'] ?? ''));

    $sql = 'SELECT * FROM v_steel_price_board WHERE price_type = :ptype';
    $params = [':ptype' => $type];
    if ($category !== '') {
        $sql .= ' AND category_slug = :cslug';
        $params[':cslug'] = $category;
    }
    if ($q !== '') {
        $sql .= " AND (product_name LIKE :q OR size_label LIKE :q OR IFNULL(grade,'') LIKE :q OR IFNULL(mill_name,'') LIKE :q)";
        $params[':q'] = '%' . $q . '%';
    }
    $sql .= ' ORDER BY category_slug, size_value, product_name';

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $rows = $stmt->fetchAll();

    $items = [];
    $maxUpdated = null;
    foreach ($rows as $r) {
        $updated = $r['updated_at'] ?? $r['effective_at'] ?? null;
        if ($updated && ($maxUpdated === null || $updated > $maxUpdated)) {
            $maxUpdated = $updated;
        }
        $items[] = [
            'productId' => (int)$r['product_id'],
            'categoryId' => (int)$r['category_id'],
            'categoryName' => $r['category_name'],
            'categorySlug' => $r['category_slug'],
            'categoryImage' => steel_media_url($r['category_image'] ?? null),
            'productName' => $r['product_name'],
            'grade' => $r['grade'],
            'sizeLabel' => $r['size_label'],
            'sizeValue' => $r['size_value'] !== null ? (float)$r['size_value'] : null,
            'lengthM' => $r['length_m'] !== null ? (float)$r['length_m'] : null,
            'unit' => $r['unit'],
            'weightPerBranchKg' => $r['weight_per_branch_kg'] !== null ? (float)$r['weight_per_branch_kg'] : null,
            'standardCode' => $r['standard_code'],
            'productImage' => steel_media_url($r['product_image'] ?? null),
            'millId' => $r['mill_id'] !== null ? (int)$r['mill_id'] : null,
            'millName' => $r['mill_name'],
            'priceType' => $r['price_type'],
            'pricePerKg' => $r['price_per_kg'] !== null ? (int)$r['price_per_kg'] : null,
            'pricePerBranch' => $r['price_per_branch'] !== null ? (int)$r['price_per_branch'] : null,
            'pricePerTon' => $r['price_per_ton'] !== null ? (int)$r['price_per_ton'] : null,
            'changePercent' => $r['change_percent'] !== null ? (float)$r['change_percent'] : null,
            'sourceLabel' => $r['source_label'],
            'isStale' => (bool)(int)$r['is_stale'],
            'effectiveAt' => $r['effective_at'],
            'updatedAt' => $r['updated_at'],
        ];
    }

    $cats = $pdo->query(
        'SELECT id, name, name_en AS nameEn, slug, description, image_path, sort_order AS sortOrder FROM steel_categories WHERE is_active = 1 ORDER BY sort_order, id'
    )->fetchAll();
    $categories = array_map(static function ($c) {
        return [
            'id' => (int)$c['id'],
            'name' => $c['name'],
            'nameEn' => $c['nameEn'],
            'slug' => $c['slug'],
            'description' => $c['description'],
            'imageUrl' => steel_media_url($c['image_path'] ?? null),
            'sortOrder' => (int)$c['sortOrder'],
        ];
    }, $cats);

    steel_json([
        'ok' => true,
        'updatedAt' => $maxUpdated,
        'categories' => $categories,
        'items' => $items,
    ]);
} catch (Throwable $e) {
    steel_json(['ok' => false, 'error' => $e->getMessage(), 'items' => [], 'categories' => []], 500);
}
