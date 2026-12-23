<?php
/**
 * Admin listings CMS API (session required)
 *
 * GET    /admin/listings           list (all statuses) + filters + pagination
 * GET    /admin/listings?id=1      one listing
 * POST   /admin/listings           create
 * PUT    /admin/listings?id=1      full update
 * PATCH  /admin/listings?id=1      partial update (status / featured / title / mobile)
 * DELETE /admin/listings?id=1      delete
 */
declare(strict_types=1);

require_once dirname(__DIR__) . '/lib/bootstrap.php';
require_once dirname(__DIR__) . '/lib/listings_write.php';

require_admin();

$method = $_SERVER['REQUEST_METHOD'];

$id = null;
if (isset($_GET['id']) && ctype_digit((string) $_GET['id'])) {
    $id = (int) $_GET['id'];
}

try {
    if ($method === 'GET') {
        if ($id !== null) {
            $item = fetch_listing_by_id($id, false);
            if (!$item) {
                json_error('not_found', 'آگهی یافت نشد.', 404);
            }
            json_ok($item);
        }

        $filters = [
            'q' => $_GET['q'] ?? '',
            'type' => $_GET['type'] ?? 'all',
            'listingType' => $_GET['listingType'] ?? 'all',
            'district' => $_GET['district'] ?? '',
            'neighborhood' => $_GET['neighborhood'] ?? '',
            'minPrice' => $_GET['minPrice'] ?? '',
            'maxPrice' => $_GET['maxPrice'] ?? '',
            'minArea' => $_GET['minArea'] ?? '',
            'maxArea' => $_GET['maxArea'] ?? '',
            'bedrooms' => $_GET['bedrooms'] ?? '',
            'status' => $_GET['status'] ?? 'all',
            'featured' => $_GET['featured'] ?? '',
            'sort' => $_GET['sort'] ?? 'newest',
            'page' => $_GET['page'] ?? 1,
            'perPage' => $_GET['perPage'] ?? 20,
        ];

        $result = query_listings($filters, false);
        json_ok([
            'data' => $result['items'],
            'meta' => [
                'page' => $result['page'],
                'perPage' => $result['perPage'],
                'total' => $result['total'],
                'totalPages' => (int) ceil($result['total'] / max(1, $result['perPage'])),
            ],
        ]);
    }

    if ($method === 'POST') {
        $body = read_json_body();
        $result = create_listing($body);
        if (!$result['ok']) {
            json_error('validation', $result['error'] ?? 'خطا در ایجاد آگهی', 422);
        }
        json_ok(['ok' => true, 'data' => $result['data']], 201);
    }

    if ($method === 'PUT') {
        if ($id === null) {
            json_error('validation', 'شناسه آگهی الزامی است.', 422);
        }
        $body = read_json_body();
        $result = update_listing_full($id, $body);
        if (!$result['ok']) {
            $code = ($result['error'] ?? '') === 'آگهی یافت نشد.' ? 404 : 422;
            json_error($code === 404 ? 'not_found' : 'validation', $result['error'] ?? 'خطا', $code);
        }
        json_ok(['ok' => true, 'data' => $result['data']]);
    }

    if ($method === 'PATCH') {
        if ($id === null) {
            json_error('validation', 'شناسه آگهی الزامی است.', 422);
        }
        $body = read_json_body();
        $sets = [];
        $params = ['id' => $id];

        if (array_key_exists('status', $body)) {
            $allowed = ['draft', 'published', 'inactive', 'sold', 'rented'];
            if (!in_array($body['status'], $allowed, true)) {
                json_error('validation', 'وضعیت نامعتبر است.', 422);
            }
            $sets[] = 'status = :status';
            $params['status'] = $body['status'];
            if ($body['status'] === 'published') {
                $sets[] = 'published_at = COALESCE(published_at, NOW())';
            }
        }

        if (array_key_exists('isFeatured', $body) || array_key_exists('is_featured', $body)) {
            if (!column_exists('properties', 'is_featured')) {
                json_error('migration_required', 'ستون is_featured وجود ندارد.', 409);
            }
            $flag = $body['isFeatured'] ?? $body['is_featured'];
            $sets[] = 'is_featured = :is_featured';
            $params['is_featured'] = $flag ? 1 : 0;
        }

        if (array_key_exists('featuredSort', $body) || array_key_exists('featured_sort', $body)) {
            if (column_exists('properties', 'featured_sort')) {
                $sets[] = 'featured_sort = :featured_sort';
                $params['featured_sort'] = (int) ($body['featuredSort'] ?? $body['featured_sort']);
            }
        }

        if (isset($body['title']) && is_string($body['title']) && trim($body['title']) !== '') {
            $sets[] = 'title = :title';
            $params['title'] = trim($body['title']);
        }
        if (isset($body['mobile']) && is_string($body['mobile'])) {
            $sets[] = 'mobile = :mobile';
            $params['mobile'] = trim($body['mobile']);
        }

        if (count($sets) === 0) {
            json_error('validation', 'هیچ فیلد قابل به‌روزرسانی ارسال نشده است.', 422);
        }

        $sql = 'UPDATE properties SET ' . implode(', ', $sets) . ' WHERE id = :id';
        db()->prepare($sql)->execute($params);

        $item = fetch_listing_by_id($id, false);
        json_ok(['ok' => true, 'data' => $item]);
    }

    if ($method === 'DELETE') {
        if ($id === null) {
            json_error('validation', 'شناسه آگهی الزامی است.', 422);
        }
        $result = delete_listing($id);
        if (!$result['ok']) {
            json_error('not_found', $result['error'] ?? 'یافت نشد', 404);
        }
        json_ok(['ok' => true]);
    }

    json_error('method_not_allowed', 'متد پشتیبانی نمی‌شود.', 405);
} catch (Throwable $e) {
    json_error('server_error', 'خطای سرور.', 500, ['detail' => $e->getMessage()]);
}
