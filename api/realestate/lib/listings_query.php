<?php
declare(strict_types=1);

/**
 * SQL filtering / sorting / pagination for listings.
 * Public mode forces status = published and ignores client status overrides.
 */

function load_features_for_ids(array $ids): array
{
    if (count($ids) === 0) {
        return [];
    }
    $placeholders = implode(',', array_fill(0, count($ids), '?'));
    $sql = "
        SELECT
            m.property_id,
            m.is_available,
            m.feature_value,
            f.slug,
            f.name,
            f.category
        FROM property_feature_map m
        INNER JOIN property_features f ON f.id = m.feature_id
        WHERE m.property_id IN ($placeholders)
        ORDER BY f.category, f.name
    ";
    $stmt = db()->prepare($sql);
    $stmt->execute(array_values($ids));
    $byProp = [];
    while ($row = $stmt->fetch()) {
        $pid = (int) $row['property_id'];
        $byProp[$pid][] = $row;
    }
    return $byProp;
}

function load_images_for_ids(array $ids): array
{
    if (count($ids) === 0) {
        return [];
    }
    $placeholders = implode(',', array_fill(0, count($ids), '?'));
    $sql = "
        SELECT id, property_id, image_path, image_alt, is_cover, sort_order
        FROM property_images
        WHERE property_id IN ($placeholders)
        ORDER BY is_cover DESC, sort_order ASC, id ASC
    ";
    $stmt = db()->prepare($sql);
    $stmt->execute(array_values($ids));
    $byProp = [];
    while ($row = $stmt->fetch()) {
        $pid = (int) $row['property_id'];
        $byProp[$pid][] = $row;
    }
    return $byProp;
}

/**
 * @param array $filters query params
 * @param bool $publicMode when true: only published; status param ignored
 * @return array{items: array, total: int, page: int, perPage: int}
 */
function query_listings(array $filters, bool $publicMode = true): array
{
    $hasFeatured = column_exists('properties', 'is_featured');

    $where = [];
    $params = [];

    if ($publicMode) {
        $where[] = "p.status = 'published'";
    } else {
        $status = $filters['status'] ?? null;
        if ($status && $status !== 'all') {
            $allowed = ['draft', 'published', 'inactive', 'sold', 'rented'];
            if (in_array($status, $allowed, true)) {
                $where[] = 'p.status = :status';
                $params['status'] = $status;
            }
        }
    }

    if (!empty($filters['type']) && $filters['type'] !== 'all') {
        $where[] = 'pt.slug = :type';
        $params['type'] = $filters['type'];
    }

    if (!empty($filters['listingType']) && $filters['listingType'] !== 'all') {
        $allowedLt = ['sale', 'rent', 'mortgage', 'mortgage_rent'];
        if (in_array($filters['listingType'], $allowedLt, true)) {
            $where[] = 'p.listing_type = :listingType';
            $params['listingType'] = $filters['listingType'];
        }
    }

    if (!empty($filters['district'])) {
        $where[] = '(d.name LIKE :district OR n.name LIKE :district2 OR p.address LIKE :district3)';
        $like = '%' . $filters['district'] . '%';
        $params['district'] = $like;
        $params['district2'] = $like;
        $params['district3'] = $like;
    }
    if (!empty($filters['neighborhood'])) {
        $where[] = '(n.name LIKE :neighborhood OR p.address LIKE :neighborhood2)';
        $like = '%' . $filters['neighborhood'] . '%';
        $params['neighborhood'] = $like;
        $params['neighborhood2'] = $like;
    }

    if (!empty($filters['q'])) {
        $where[] = '(p.title LIKE :q OR p.description LIKE :q2 OR p.address LIKE :q3 OR n.name LIKE :q4 OR d.name LIKE :q5)';
        $like = '%' . $filters['q'] . '%';
        $params['q'] = $like;
        $params['q2'] = $like;
        $params['q3'] = $like;
        $params['q4'] = $like;
        $params['q5'] = $like;
    }

    $priceExpr = "CASE p.listing_type
        WHEN 'sale' THEN p.price
        WHEN 'rent' THEN p.rent_amount
        WHEN 'mortgage' THEN p.mortgage_amount
        WHEN 'mortgage_rent' THEN COALESCE(p.mortgage_amount, p.rent_amount)
        ELSE p.price
    END";

    if (isset($filters['minPrice']) && $filters['minPrice'] !== '' && is_numeric($filters['minPrice'])) {
        $where[] = "($priceExpr) >= :minPrice";
        $params['minPrice'] = (int) $filters['minPrice'];
    }
    if (isset($filters['maxPrice']) && $filters['maxPrice'] !== '' && is_numeric($filters['maxPrice'])) {
        $where[] = "($priceExpr) <= :maxPrice";
        $params['maxPrice'] = (int) $filters['maxPrice'];
    }

    if (isset($filters['minArea']) && $filters['minArea'] !== '' && is_numeric($filters['minArea'])) {
        $where[] = 'p.area >= :minArea';
        $params['minArea'] = (float) $filters['minArea'];
    }
    if (isset($filters['maxArea']) && $filters['maxArea'] !== '' && is_numeric($filters['maxArea'])) {
        $where[] = 'p.area <= :maxArea';
        $params['maxArea'] = (float) $filters['maxArea'];
    }

    if (isset($filters['bedrooms']) && $filters['bedrooms'] !== '' && is_numeric($filters['bedrooms'])) {
        $where[] = 'pd.bedrooms >= :bedrooms';
        $params['bedrooms'] = (int) $filters['bedrooms'];
    }

    if (!empty($filters['featured']) || !empty($filters['isFeatured'])) {
        if ($hasFeatured) {
            $where[] = 'p.is_featured = 1';
        }
    }

    $whereSql = count($where) ? ('WHERE ' . implode(' AND ', $where)) : '';

    $sort = $filters['sort'] ?? ?? 'newest';
    $orderBy = match ($sort) {
        'price_asc' => "($priceExpr) ASC",
        'price_desc' => "($priceExpr) DESC",
        'area_asc' => 'p.area ASC',
        'area_desc' => 'p.area DESC',
        'featured' => $hasFeatured
            ? 'p.is_featured DESC, p.featured_sort ASC, p.published_at DESC'
            : 'p.published_at DESC',
        default => 'p.published_at DESC, p.id DESC',
    };

    $page = max(1, (int) ($filters['page'] ?? 1));
    $perPage = (int) ($filters['perPage'] ?? $filters['limit'] ?? 12);
    $perPage = max(1, min(50, $perPage));
    $offset = ($page - 1) * $perPage;

    $countSql = "
        SELECT COUNT(*)
        FROM properties p
        INNER JOIN property_types pt ON pt.id = p.property_type_id
        LEFT JOIN districts d ON d.id = p.district_id
        LEFT JOIN neighborhoods n ON n.id = p.neighborhood_id
        LEFT JOIN property_details pd ON pd.property_id = p.id
        $whereSql
    ";
    $stmt = db()->prepare($countSql);
    $stmt->execute($params);
    $total = (int) $stmt->fetchColumn();

    $base = listings_base_select_sql($hasFeatured);
    $sql = "$base $whereSql ORDER BY $orderBy LIMIT $perPage OFFSET $offset";
    $stmt = db()->prepare($sql);
    $stmt->execute($params);
    $rows = $stmt->fetchAll();

    $ids = array_map(fn ($r) => (int) $r['id'], $rows);
    $featuresBy = load_features_for_ids($ids);
    $imagesBy = load_images_for_ids($ids);

    $items = [];
    foreach ($rows as $row) {
        $id = (int) $row['id'];
        $items[] = map_property_listing(
            $row,
            $featuresBy[$id] ?? [],
            $imagesBy[$id] ?? []
        );
    }

    return [
        'items' => $items,
        'total' => $total,
        'page' => $page,
        'perPage' => $perPage,
    ];
}

function fetch_listing_by_id(int $id, bool $publicMode = true): ?array
{
    $hasFeatured = column_exists('properties', 'is_featured');
    $base = listings_base_select_sql($hasFeatured);
    $sql = "$base WHERE p.id = :id";
    if ($publicMode) {
        $sql .= " AND p.status = 'published'";
    }
    $stmt = db()->prepare($sql);
    $stmt->execute(['id' => $id]);
    $row = $stmt->fetch();
    if (!$row) {
        return null;
    }
    $features = load_features_for_ids([$id]);
    $images = load_images_for_ids([$id]);
    return map_property_listing($row, $features[$id] ?? [], $images[$id] ?? []);
}
