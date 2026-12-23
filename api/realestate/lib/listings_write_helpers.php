<?php
declare(strict_types=1);

function resolve_property_type_id(string $slug): ?int
{
    $stmt = db()->prepare('SELECT id FROM property_types WHERE slug = :slug LIMIT 1');
    $stmt->execute(['slug' => $slug]);
    $id = $stmt->fetchColumn();
    return $id !== false ? (int) $id : null;
}

function resolve_location_ids(array $input): array
{
    $out = ['province_id' => null, 'city_id' => null, 'district_id' => null, 'neighborhood_id' => null];
    $provinceName = trim((string) ($input['province'] ?? ''));
    $cityName = trim((string) ($input['city'] ?? ''));
    $districtName = trim((string) ($input['district'] ?? ''));
    $neighborhoodName = trim((string) ($input['neighborhood'] ?? ''));

    if ($provinceName !== '') {
        $stmt = db()->prepare('SELECT id FROM provinces WHERE name = :n LIMIT 1');
        $stmt->execute(['n' => $provinceName]);
        $pid = $stmt->fetchColumn();
        if ($pid === false) {
            db()->prepare('INSERT INTO provinces (name) VALUES (:n)')->execute(['n' => $provinceName]);
            $pid = (int) db()->lastInsertId();
        }
        $out['province_id'] = (int) $pid;
    }
    if ($cityName !== '' && $out['province_id']) {
        $stmt = db()->prepare('SELECT id FROM cities WHERE province_id = :p AND name = :n LIMIT 1');
        $stmt->execute(['p' => $out['province_id'], 'n' => $cityName]);
        $cid = $stmt->fetchColumn();
        if ($cid === false) {
            db()->prepare('INSERT INTO cities (province_id, name) VALUES (:p, :n)')->execute(['p' => $out['province_id'], 'n' => $cityName]);
            $cid = (int) db()->lastInsertId();
        }
        $out['city_id'] = (int) $cid;
    }
    if ($districtName !== '' && $out['city_id']) {
        $stmt = db()->prepare('SELECT id FROM districts WHERE city_id = :c AND name = :n LIMIT 1');
        $stmt->execute(['c' => $out['city_id'], 'n' => $districtName]);
        $did = $stmt->fetchColumn();
        if ($did === false) {
            db()->prepare('INSERT INTO districts (city_id, name) VALUES (:c, :n)')->execute(['c' => $out['city_id'], 'n' => $districtName]);
            $did = (int) db()->lastInsertId();
        }
        $out['district_id'] = (int) $did;
    }
    if ($neighborhoodName !== '' && $out['district_id']) {
        $stmt = db()->prepare('SELECT id FROM neighborhoods WHERE district_id = :d AND name = :n LIMIT 1');
        $stmt->execute(['d' => $out['district_id'], 'n' => $neighborhoodName]);
        $nid = $stmt->fetchColumn();
        if ($nid === false) {
            db()->prepare('INSERT INTO neighborhoods (district_id, name) VALUES (:d, :n)')->execute(['d' => $out['district_id'], 'n' => $neighborhoodName]);
            $nid = (int) db()->lastInsertId();
        }
        $out['neighborhood_id'] = (int) $nid;
    }
    return $out;
}

function nullable_int($v): ?int
{
    if ($v === null || $v === '') return null;
    return (int) $v;
}
function nullable_float($v): ?float
{
    if ($v === null || $v === '') return null;
    return (float) $v;
}
function nullable_bool($v): ?int
{
    if ($v === null || $v === '') return null;
    return $v ? 1 : 0;
}

function normalize_listing_payload(array $body, bool $isCreate): array
{
    $title = trim((string) ($body['title'] ?? ''));
    $mobile = trim((string) ($body['mobile'] ?? ''));
    $typeSlug = trim((string) ($body['type'] ?? ''));
    $listingType = trim((string) ($body['listingType'] ?? $body['listing_type'] ?? 'sale'));
    $status = trim((string) ($body['status'] ?? ($isCreate ? 'draft' : '')));

    if ($isCreate && ($title === '' || $mobile === '' || $typeSlug === '')) {
        return ['ok' => false, 'error' => 'عنوان، موبایل و نوع ملک الزامی است.'];
    }
    $allowedListing = ['sale', 'rent', 'mortgage', 'mortgage_rent'];
    if ($listingType !== '' && !in_array($listingType, $allowedListing, true)) {
        return ['ok' => false, 'error' => 'نوع واگذاری نامعتبر است.'];
    }
    $allowedStatus = ['draft', 'published', 'inactive', 'sold', 'rented'];
    if ($status !== '' && !in_array($status, $allowedStatus, true)) {
        return ['ok' => false, 'error' => 'وضعیت نامعتبر است.'];
    }
    $typeId = null;
    if ($typeSlug !== '') {
        $typeId = resolve_property_type_id($typeSlug);
        if ($typeId === null) {
            return ['ok' => false, 'error' => 'نوع ملک در دیتابیس یافت نشد: ' . $typeSlug];
        }
    }
    $loc = resolve_location_ids($body);
    $data = [
        'property_type_id' => $typeId,
        'title' => $title !== '' ? $title : null,
        'mobile' => $mobile !== '' ? $mobile : null,
        'description' => $body['description'] ?? null,
        'listing_type' => $listingType !== '' ? $listingType : null,
        'status' => $status !== '' ? $status : null,
        'address' => $body['address'] ?? null,
        'province_id' => $loc['province_id'],
        'city_id' => $loc['city_id'],
        'district_id' => $loc['district_id'],
        'neighborhood_id' => $loc['neighborhood_id'],
        'latitude' => nullable_float($body['latitude'] ?? null),
        'longitude' => nullable_float($body['longitude'] ?? null),
        'price' => nullable_int($body['price'] ?? null),
        'price_per_meter' => nullable_int($body['pricePerMeter'] ?? $body['price_per_meter'] ?? null),
        'mortgage_amount' => nullable_int($body['mortgageAmount'] ?? $body['mortgage_amount'] ?? null),
        'rent_amount' => nullable_int($body['rentAmount'] ?? $body['rent_amount'] ?? null),
        'loan_available' => nullable_bool($body['loanAvailable'] ?? $body['loan_available'] ?? null),
        'loan_amount' => nullable_int($body['loanAmount'] ?? $body['loan_amount'] ?? null),
        'area' => nullable_float($body['area'] ?? null),
        'building_area' => nullable_float($body['buildingArea'] ?? $body['building_area'] ?? null),
        'is_featured' => (array_key_exists('isFeatured', $body) || array_key_exists('is_featured', $body))
            ? (int) (($body['isFeatured'] ?? $body['is_featured']) ? 1 : 0) : null,
        'featured_sort' => nullable_int($body['featuredSort'] ?? $body['featured_sort'] ?? null),
        'details' => [
            'total_floors' => nullable_int($body['totalFloors'] ?? null),
            'floor_number' => nullable_int($body['floorNumber'] ?? null),
            'total_units' => nullable_int($body['totalUnits'] ?? null),
            'bedrooms' => nullable_int($body['bedrooms'] ?? null),
            'building_age' => nullable_int($body['buildingAge'] ?? null),
            'building_condition' => $body['buildingCondition'] ?? null,
            'facade' => $body['facade'] ?? null,
            'document_type' => $body['documentType'] ?? null,
            'wall_type' => $body['wallType'] ?? null,
            'flooring' => $body['flooring'] ?? null,
            'cabinet' => $body['cabinet'] ?? null,
            'bathroom_type' => $body['bathroomType'] ?? null,
            'water' => nullable_bool($body['water'] ?? null),
            'electricity' => nullable_bool($body['electricity'] ?? null),
            'gas' => nullable_bool($body['gas'] ?? null),
            'telephone' => nullable_bool($body['telephone'] ?? null),
            'cooler_type' => $body['coolerType'] ?? null,
            'radiator' => nullable_bool($body['radiator'] ?? null),
            'fireplace' => nullable_bool($body['fireplace'] ?? null),
            'package_heating' => nullable_bool($body['packageHeating'] ?? null),
            'central_heating' => nullable_bool($body['centralHeating'] ?? null),
            'air_conditioning' => nullable_bool($body['airConditioning'] ?? null),
            'underfloor_heating' => nullable_bool($body['underfloorHeating'] ?? null),
        ],
        'commercial' => [
            'company_name' => $body['companyName'] ?? null,
            'business_usage' => $body['businessUsage'] ?? null,
            'commercial_license' => nullable_bool($body['commercialLicense'] ?? null),
            'commercial_floor' => nullable_int($body['commercialFloor'] ?? null),
            'shop_front_width' => nullable_float($body['shopFrontWidth'] ?? null),
            'warehouse_area' => nullable_float($body['warehouseArea'] ?? null),
            'balcony_area' => nullable_float($body['balconyArea'] ?? null),
            'ceiling_height' => nullable_float($body['ceilingHeight'] ?? null),
            'dimensions' => $body['dimensions'] ?? null,
            'location_description' => $body['locationDescription'] ?? null,
        ],
        'features' => is_array($body['features'] ?? null) ? $body['features'] : [],
        'images' => is_array($body['images'] ?? null) ? $body['images'] : null,
    ];
    return ['ok' => true, 'data' => $data];
}

function upsert_property_details(int $propertyId, array $details): void
{
    $nonNull = false;
    foreach ($details as $v) { if ($v !== null) { $nonNull = true; break; } }
    if (!$nonNull) return;
    $stmt = db()->prepare('SELECT property_id FROM property_details WHERE property_id = :id');
    $stmt->execute(['id' => $propertyId]);
    $exists = (bool) $stmt->fetchColumn();
    if ($exists) {
        $sets = []; $params = ['id' => $propertyId];
        foreach ($details as $col => $val) {
            if ($val === null) continue;
            $sets[] = "$col = :$col"; $params[$col] = $val;
        }
        if (!$sets) return;
        db()->prepare('UPDATE property_details SET ' . implode(', ', $sets) . ' WHERE property_id = :id')->execute($params);
    } else {
        $insertCols = ['property_id']; $placeholders = [':id']; $params = ['id' => $propertyId];
        foreach ($details as $col => $val) {
            if ($val === null) continue;
            $insertCols[] = $col; $placeholders[] = ':' . $col; $params[$col] = $val;
        }
        db()->prepare('INSERT INTO property_details (' . implode(',', $insertCols) . ') VALUES (' . implode(',', $placeholders) . ')')->execute($params);
    }
}

function upsert_commercial_details(int $propertyId, array $commercial): void
{
    $nonNull = false;
    foreach ($commercial as $v) { if ($v !== null) { $nonNull = true; break; } }
    if (!$nonNull) return;
    $stmt = db()->prepare('SELECT property_id FROM commercial_details WHERE property_id = :id');
    $stmt->execute(['id' => $propertyId]);
    $exists = (bool) $stmt->fetchColumn();
    if ($exists) {
        $sets = []; $params = ['id' => $propertyId];
        foreach ($commercial as $col => $val) {
            if ($val === null) continue;
            $sets[] = "$col = :$col"; $params[$col] = $val;
        }
        if (!$sets) return;
        db()->prepare('UPDATE commercial_details SET ' . implode(', ', $sets) . ' WHERE property_id = :id')->execute($params);
    } else {
        $insertCols = ['property_id']; $placeholders = [':id']; $params = ['id' => $propertyId];
        foreach ($commercial as $col => $val) {
            if ($val === null) continue;
            $insertCols[] = $col; $placeholders[] = ':' . $col; $params[$col] = $val;
        }
        db()->prepare('INSERT INTO commercial_details (' . implode(',', $insertCols) . ') VALUES (' . implode(',', $placeholders) . ')')->execute($params);
    }
}

function sync_features(int $propertyId, array $features): void
{
    db()->prepare('DELETE FROM property_feature_map WHERE property_id = :id')->execute(['id' => $propertyId]);
    foreach ($features as $f) {
        $slug = is_array($f) ? ($f['slug'] ?? '') : (string) $f;
        if ($slug === '') continue;
        $stmt = db()->prepare('SELECT id FROM property_features WHERE slug = :s LIMIT 1');
        $stmt->execute(['s' => $slug]);
        $fid = $stmt->fetchColumn();
        if ($fid === false) continue;
        $available = is_array($f) ? (($f['isAvailable'] ?? $f['is_available'] ?? true) ? 1 : 0) : 1;
        $value = is_array($f) ? ($f['value'] ?? $f['feature_value'] ?? null) : null;
        db()->prepare('INSERT INTO property_feature_map (property_id, feature_id, is_available, feature_value) VALUES (:p, :f, :a, :v)')
            ->execute(['p' => $propertyId, 'f' => (int) $fid, 'a' => $available, 'v' => $value]);
    }
}

function sync_images(int $propertyId, array $images): void
{
    db()->prepare('DELETE FROM property_images WHERE property_id = :id')->execute(['id' => $propertyId]);
    $sort = 0;
    foreach ($images as $img) {
        if (!is_array($img)) continue;
        $path = trim((string) ($img['path'] ?? $img['image_path'] ?? $img['url'] ?? ''));
        if ($path === '') continue;
        db()->prepare('INSERT INTO property_images (property_id, image_path, image_alt, is_cover, sort_order) VALUES (:p, :path, :alt, :cover, :sort)')
            ->execute([
                'p' => $propertyId,
                'path' => $path,
                'alt' => $img['alt'] ?? $img['image_alt'] ?? null,
                'cover' => !empty($img['isCover'] ?? $img['is_cover']) ? 1 : 0,
                'sort' => isset($img['sortOrder']) ? (int) $img['sortOrder'] : $sort,
            ]);
        $sort++;
    }
}
