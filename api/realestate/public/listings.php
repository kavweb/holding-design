<?php
/**
 * Public listings API
 * GET /api/realestate/listings
 * GET /api/realestate/listings?featured=1&limit=4
 * GET /api/realestate/listings/{id}
 *
 * Always restricts to status=published. Client cannot override status.
 */
declare(strict_types=1);

require_once dirname(__DIR__) . '/lib/bootstrap.php';

$method = $_SERVER['REQUEST_METHOD'];
if ($method !== 'GET') {
    json_error('method_not_allowed', 'فقط GET مجاز است.', 405);
}

// Path id: ?id= or PATH_INFO / rewrite
$id = null;
if (isset($_GET['id']) && ctype_digit((string) $_GET['id'])) {
    $id = (int) $_GET['id'];
} elseif (!empty($_SERVER['PATH_INFO'])) {
    $parts = array_values(array_filter(explode('/', $_SERVER['PATH_INFO'])));
    if (isset($parts[0]) && ctype_digit($parts[0])) {
        $id = (int) $parts[0];
    }
}

try {
    if ($id !== null) {
        $item = fetch_listing_by_id($id, true);
        if (!$item) {
            json_error('not_found', 'آگهی یافت نشد.', 404);
        }
        json_ok($item);
    }

    $filters = [
        'q' => $_GET['q'] ?? '',
        'type' => $_GET['type'] ?? 'all',
        'listingType' => $_GET['listingType'] ?? ($_GET['listing_type'] ?? 'all'),
        'district' => $_GET['district'] ?? '',
        'neighborhood' => $_GET['neighborhood'] ?? '',
        'minPrice' => $_GET['minPrice'] ?? ($_GET['min_price'] ?? ''),
        'maxPrice' => $_GET['maxPrice'] ?? ($_GET['max_price'] ?? ''),
        'minArea' => $_GET['minArea'] ?? ($_GET['min_area'] ?? ''),
        'maxArea' => $_GET['maxArea'] ?? ($_GET['max_area'] ?? ''),
        'bedrooms' => $_GET['bedrooms'] ?? ($_GET['rooms'] ?? ''),
        'featured' => $_GET['featured'] ?? ($_GET['isFeatured'] ?? ''),
        'sort' => $_GET['sort'] ?? 'newest',
        'page' => $_GET['page'] ?? 1,
        'perPage' => $_GET['perPage'] ?? ($_GET['limit'] ?? 12),
        // status intentionally NOT taken from client in public mode
    ];

    $result = query_listings($filters, true);

    json_ok([
        'data' => $result['items'],
        'meta' => [
            'page' => $result['page'],
            'perPage' => $result['perPage'],
            'total' => $result['total'],
            'totalPages' => (int) ceil($result['total'] / max(1, $result['perPage'])),
        ],
    ]);
} catch (Throwable $e) {
    json_error('server_error', 'خطای سرور در دریافت آگهی‌ها.', 500, [
        'detail' => $e->getMessage(),
    ]);
}
