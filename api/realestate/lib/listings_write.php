<?php
declare(strict_types=1);

require_once __DIR__ . '/listings_write_helpers.php';

function create_listing(array $body): array
{
    $norm = normalize_listing_payload($body, true);
    if (!$norm['ok']) {
        return $norm;
    }
    $d = $norm['data'];

    $hasFeatured = column_exists('properties', 'is_featured');
    $cols = [
        'property_type_id', 'mobile', 'title', 'description', 'listing_type',
        'price', 'price_per_meter', 'mortgage_amount', 'rent_amount',
        'loan_available', 'loan_amount', 'area', 'building_area',
        'latitude', 'longitude', 'status',
        'province_id', 'city_id', 'district_id', 'neighborhood_id', 'address',
    ];
    $params = [
        'property_type_id' => $d['property_type_id'],
        'mobile' => $d['mobile'],
        'title' => $d['title'],
        'description' => $d['description'],
        'listing_type' => $d['listing_type'] ?? 'sale',
        'price' => $d['price'],
        'price_per_meter' => $d['price_per_meter'],
        'mortgage_amount' => $d['mortgage_amount'],
        'rent_amount' => $d['rent_amount'],
        'loan_available' => $d['loan_available'],
        'loan_amount' => $d['loan_amount'],
        'area' => $d['area'],
        'building_area' => $d['building_area'],
        'latitude' => $d['latitude'],
        'longitude' => $d['longitude'],
        'status' => $d['status'] ?? 'draft',
        'province_id' => $d['province_id'],
        'city_id' => $d['city_id'],
        'district_id' => $d['district_id'],
        'neighborhood_id' => $d['neighborhood_id'],
        'address' => $d['address'],
    ];

    if ($hasFeatured) {
        $cols[] = 'is_featured';
        $params['is_featured'] = $d['is_featured'] ?? 0;
        if (column_exists('properties', 'featured_sort')) {
            $cols[] = 'featured_sort';
            $params['featured_sort'] = $d['featured_sort'] ?? 0;
        }
    }

    if (($params['status'] ?? '') === 'published') {
        $cols[] = 'published_at';
        $params['published_at'] = date('Y-m-d H:i:s');
    }

    $ph = array_map(fn ($c) => ':' . $c, $cols);
    $sql = 'INSERT INTO properties (' . implode(',', $cols) . ') VALUES (' . implode(',', $ph) . ')';
    db()->prepare($sql)->execute($params);
    $id = (int) db()->lastInsertId();

    upsert_property_details($id, $d['details']);
    upsert_commercial_details($id, $d['commercial']);
    if ($d['features']) {
        sync_features($id, $d['features']);
    }
    if (is_array($d['images'])) {
        sync_images($id, $d['images']);
    }

    $item = fetch_listing_by_id($id, false);
    return ['ok' => true, 'data' => $item];
}

function update_listing_full(int $id, array $body): array
{
    $existing = fetch_listing_by_id($id, false);
    if (!$existing) {
        return ['ok' => false, 'error' => 'آگهی یافت نشد.'];
    }

    $norm = normalize_listing_payload($body, false);
    if (!$norm['ok']) {
        return $norm;
    }
    $d = $norm['data'];

    $sets = [];
    $params = ['id' => $id];

    $provided = function (string ...$keys) use ($body): bool {
        foreach ($keys as $k) {
            if (array_key_exists($k, $body)) {
                return true;
            }
        }
        return false;
    };

    if ($provided('type') && $d['property_type_id']) {
        $sets[] = 'property_type_id = :property_type_id';
        $params['property_type_id'] = $d['property_type_id'];
    }
    if ($provided('title') && $d['title'] !== null) {
        $sets[] = 'title = :title';
        $params['title'] = $d['title'];
    }
    if ($provided('mobile') && $d['mobile'] !== null) {
        $sets[] = 'mobile = :mobile';
        $params['mobile'] = $d['mobile'];
    }
    if ($provided('description')) {
        $sets[] = 'description = :description';
        $params['description'] = $d['description'];
    }
    if ($provided('listingType', 'listing_type') && $d['listing_type']) {
        $sets[] = 'listing_type = :listing_type';
        $params['listing_type'] = $d['listing_type'];
    }
    if ($provided('status') && $d['status']) {
        $sets[] = 'status = :status';
        $params['status'] = $d['status'];
        if ($d['status'] === 'published') {
            $sets[] = 'published_at = COALESCE(published_at, NOW())';
        }
    }
    foreach (['price', 'price_per_meter', 'mortgage_amount', 'rent_amount', 'loan_amount', 'area', 'building_area', 'latitude', 'longitude', 'address'] as $col) {
        $camel = lcfirst(str_replace(' ', '', ucwords(str_replace('_', ' ', $col))));
        if ($provided($col, $camel)) {
            $sets[] = "$col = :$col";
            $params[$col] = $d[$col];
        }
    }
    if ($provided('loanAvailable', 'loan_available')) {
        $sets[] = 'loan_available = :loan_available';
        $params['loan_available'] = $d['loan_available'];
    }
    if ($provided('province', 'city', 'district', 'neighborhood', 'address')) {
        $sets[] = 'province_id = :province_id';
        $sets[] = 'city_id = :city_id';
        $sets[] = 'district_id = :district_id';
        $sets[] = 'neighborhood_id = :neighborhood_id';
        $params['province_id'] = $d['province_id'];
        $params['city_id'] = $d['city_id'];
        $params['district_id'] = $d['district_id'];
        $params['neighborhood_id'] = $d['neighborhood_id'];
    }
    if ($provided('isFeatured', 'is_featured') && column_exists('properties', 'is_featured')) {
        $sets[] = 'is_featured = :is_featured';
        $params['is_featured'] = $d['is_featured'] ?? 0;
    }
    if ($provided('featuredSort', 'featured_sort') && column_exists('properties', 'featured_sort')) {
        $sets[] = 'featured_sort = :featured_sort';
        $params['featured_sort'] = $d['featured_sort'] ?? 0;
    }

    if ($sets) {
        $sql = 'UPDATE properties SET ' . implode(', ', $sets) . ' WHERE id = :id';
        db()->prepare($sql)->execute($params);
    }

    upsert_property_details($id, $d['details']);
    upsert_commercial_details($id, $d['commercial']);

    if ($provided('features')) {
        sync_features($id, $d['features']);
    }
    if ($provided('images')) {
        sync_images($id, is_array($d['images']) ? $d['images'] : []);
    }

    $item = fetch_listing_by_id($id, false);
    return ['ok' => true, 'data' => $item];
}

function delete_listing(int $id): array
{
    $stmt = db()->prepare('SELECT id FROM properties WHERE id = :id');
    $stmt->execute(['id' => $id]);
    if (!$stmt->fetchColumn()) {
        return ['ok' => false, 'error' => 'آگهی یافت نشد.'];
    }
    db()->prepare('DELETE FROM properties WHERE id = :id')->execute(['id' => $id]);
    return ['ok' => true];
}
