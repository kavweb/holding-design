<?php
declare(strict_types=1);

/**
 * Maps DB rows to PropertyListing contract used by the React frontend.
 * Field names are camelCase to match src/types/listings.ts.
 */

function abs_image_url(?string $path): ?string
{
    if ($path === null || $path === '') {
        return null;
    }
    if (preg_match('#^https?://#i', $path)) {
        return $path;
    }
    global $CONFIG;
    $base = rtrim($CONFIG['public_base_url'] ?? '', '/');
    $prefix = rtrim($CONFIG['uploads_url_prefix'] ?? '', '/');
    $rel = ltrim($path, '/');
    if ($prefix && str_starts_with($rel, ltrim($prefix, '/') . '/')) {
        return $base . '/' . $rel;
    }
    if ($prefix) {
        return $base . $prefix . '/' . $rel;
    }
    return $base . '/' . $rel;
}

function to_bool($v): ?bool
{
    if ($v === null) {
        return null;
    }
    return (bool) (int) $v;
}

function to_int($v): ?int
{
    if ($v === null || $v === '') {
        return null;
    }
    return (int) $v;
}

function to_float($v): ?float
{
    if ($v === null || $v === '') {
        return null;
    }
    return (float) $v;
}

/**
 * @param array $row  joined properties + type + location names + details + commercial
 * @param array $features
 * @param array $images
 */
function map_property_listing(array $row, array $features = [], array $images = []): array
{
    $mappedImages = [];
    $cover = null;
    foreach ($images as $img) {
        $url = abs_image_url($img['image_path'] ?? null);
        $item = [
            'id' => isset($img['id']) ? (string) $img['id'] : null,
            'path' => $img['image_path'] ?? '',
            'url' => $url,
            'alt' => $img['image_alt'] ?? null,
            'isCover' => !empty($img['is_cover']),
            'sortOrder' => to_int($img['sort_order'] ?? 0) ?? 0,
        ];
        $mappedImages[] = $item;
        if (!empty($img['is_cover']) && $url) {
            $cover = $url;
        }
    }
    if ($cover === null && count($mappedImages) > 0) {
        $cover = $mappedImages[0]['url'] ?? null;
    }

    $mappedFeatures = [];
    foreach ($features as $f) {
        $mappedFeatures[] = [
            'slug' => $f['slug'] ?? '',
            'name' => $f['name'] ?? '',
            'category' => $f['category'] ?? null,
            'isAvailable' => to_bool($f['is_available'] ?? 1),
            'value' => $f['feature_value'] ?? null,
        ];
    }

    $listing = [
        'id' => (string) $row['id'],
        'title' => $row['title'] ?? '',
        'description' => $row['description'] ?? null,
        'mobile' => $row['mobile'] ?? '',

        'type' => $row['type_slug'] ?? 'other',
        'typeName' => $row['type_name'] ?? null,

        'listingType' => $row['listing_type'] ?? 'sale',
        'status' => $row['status'] ?? 'draft',

        'province' => $row['province_name'] ?? null,
        'city' => $row['city_name'] ?? null,
        'district' => $row['district_name'] ?? null,
        'neighborhood' => $row['neighborhood_name'] ?? null,
        'address' => $row['address'] ?? null,
        'latitude' => to_float($row['latitude'] ?? null),
        'longitude' => to_float($row['longitude'] ?? null),

        'price' => to_int($row['price'] ?? null),
        'pricePerMeter' => to_int($row['price_per_meter'] ?? null),
        'mortgageAmount' => to_int($row['mortgage_amount'] ?? null),
        'rentAmount' => to_int($row['rent_amount'] ?? null),
        'loanAvailable' => to_bool($row['loan_available'] ?? null),
        'loanAmount' => to_int($row['loan_amount'] ?? null),

        'area' => to_float($row['area'] ?? null),
        'buildingArea' => to_float($row['building_area'] ?? null),

        'totalFloors' => to_int($row['total_floors'] ?? null),
        'floorNumber' => to_int($row['floor_number'] ?? null),
        'totalUnits' => to_int($row['total_units'] ?? null),
        'bedrooms' => to_int($row['bedrooms'] ?? null),
        'buildingAge' => to_int($row['building_age'] ?? null),
        'buildingCondition' => $row['building_condition'] ?? null,
        'facade' => $row['facade'] ?? null,
        'documentType' => $row['document_type'] ?? ($row['pd_document_type'] ?? null),
        'wallType' => $row['wall_type'] ?? null,
        'density' => $row['density'] ?? null,
        'flooring' => $row['flooring'] ?? null,
        'cabinet' => $row['cabinet'] ?? null,
        'curtain' => $row['curtain'] ?? null,
        'bathroomType' => $row['bathroom_type'] ?? null,

        'water' => to_bool($row['water'] ?? null),
        'electricity' => to_bool($row['electricity'] ?? null),
        'gas' => to_bool($row['gas'] ?? null),
        'telephone' => to_bool($row['telephone'] ?? null),

        'coolerType' => $row['cooler_type'] ?? null,
        'radiator' => to_bool($row['radiator'] ?? null),
        'fireplace' => to_bool($row['fireplace'] ?? null),
        'fanCoil' => to_bool($row['fan_coil'] ?? null),
        'chiller' => to_bool($row['chiller'] ?? null),
        'airConditioning' => to_bool($row['air_conditioning'] ?? null),
        'underfloorHeating' => to_bool($row['underfloor_heating'] ?? null),
        'packageHeating' => to_bool($row['package_heating'] ?? null),
        'centralHeating' => to_bool($row['central_heating'] ?? null),

        'companyName' => $row['company_name'] ?? null,
        'businessUsage' => $row['business_usage'] ?? null,
        'commercialLicense' => to_bool($row['commercial_license'] ?? null),
        'commercialFloor' => to_int($row['commercial_floor'] ?? null),
        'dimensions' => $row['dimensions'] ?? null,
        'locationDescription' => $row['location_description'] ?? null,
        'shopFrontWidth' => to_float($row['shop_front_width'] ?? null),
        'warehouseArea' => to_float($row['warehouse_area'] ?? null),
        'balconyArea' => to_float($row['balcony_area'] ?? null),
        'ceilingHeight' => to_float($row['ceiling_height'] ?? null),

        'features' => $mappedFeatures,
        'images' => $mappedImages,
        'coverImage' => $cover,

        'isFeatured' => to_bool($row['is_featured'] ?? 0) ?? false,
        'publishedAt' => $row['published_at'] ?? null,
        'createdAt' => $row['created_at'] ?? date('c'),
        'updatedAt' => $row['updated_at'] ?? null,
    ];

    return $listing;
}

function listings_base_select_sql(bool $hasFeatured): string
{
    $featuredCols = $hasFeatured
        ? ', p.is_featured, p.featured_sort'
        : ', 0 AS is_featured, 0 AS featured_sort';

    return "
        SELECT
            p.id,
            p.property_type_id,
            p.province_id,
            p.city_id,
            p.district_id,
            p.neighborhood_id,
            p.address,
            p.mobile,
            p.title,
            p.description,
            p.listing_type,
            p.price,
            p.price_per_meter,
            p.mortgage_amount,
            p.rent_amount,
            p.loan_available,
            p.loan_amount,
            p.area,
            p.building_area,
            p.latitude,
            p.longitude,
            p.status,
            p.published_at,
            p.created_at,
            p.updated_at
            {$featuredCols},
            pt.name AS type_name,
            pt.slug AS type_slug,
            pr.name AS province_name,
            c.name AS city_name,
            d.name AS district_name,
            n.name AS neighborhood_name,
            pd.total_floors,
            pd.floor_number,
            pd.total_units,
            pd.bedrooms,
            pd.building_age,
            pd.building_condition,
            pd.facade,
            pd.document_type,
            pd.wall_type,
            pd.density,
            pd.flooring,
            pd.cabinet,
            pd.curtain,
            pd.bathroom_type,
            pd.water,
            pd.electricity,
            pd.gas,
            pd.telephone,
            pd.cooler_type,
            pd.radiator,
            pd.fireplace,
            pd.fan_coil,
            pd.chiller,
            pd.air_conditioning,
            pd.underfloor_heating,
            pd.package_heating,
            pd.central_heating,
            cd.company_name,
            cd.business_usage,
            cd.commercial_license,
            cd.commercial_floor,
            cd.dimensions,
            cd.location_description,
            cd.shop_front_width,
            cd.warehouse_area,
            cd.balcony_area,
            cd.ceiling_height
        FROM properties p
        INNER JOIN property_types pt ON pt.id = p.property_type_id
        LEFT JOIN provinces pr ON pr.id = p.province_id
        LEFT JOIN cities c ON c.id = p.city_id
        LEFT JOIN districts d ON d.id = p.district_id
        LEFT JOIN neighborhoods n ON n.id = p.neighborhood_id
        LEFT JOIN property_details pd ON pd.property_id = p.id
        LEFT JOIN commercial_details cd ON cd.property_id = p.id
    ";
}
