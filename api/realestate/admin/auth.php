<?php
/**
 * Admin auth endpoints
 * POST /api/realestate/admin/login  { username, password }
 * POST /api/realestate/admin/logout
 * GET  /api/realestate/admin/me
 */
declare(strict_types=1);

require_once dirname(__DIR__) . '/lib/bootstrap.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';

// Support path-style via query: ?action=login|logout|me
if ($action === '' && !empty($_SERVER['PATH_INFO'])) {
    $action = trim($_SERVER['PATH_INFO'], '/');
}

try {
    if ($method === 'POST' && ($action === 'login' || $action === '')) {
        $body = read_json_body();
        $user = trim((string) ($body['username'] ?? ''));
        $pass = (string) ($body['password'] ?? '');
        if ($user === '' || $pass === '') {
            json_error('validation', 'نام کاربری و رمز عبور الزامی است.', 422);
        }
        if (!admin_login($user, $pass)) {
            json_error('invalid_credentials', 'نام کاربری یا رمز عبور نادرست است.', 401);
        }
        json_ok(['ok' => true, 'username' => $user]);
    }

    if ($method === 'POST' && $action === 'logout') {
        admin_logout();
        json_ok(['ok' => true]);
    }

    if ($method === 'GET' && ($action === 'me' || $action === 'session')) {
        if (!is_admin_authenticated()) {
            json_error('unauthorized', 'وارد نشده‌اید.', 401);
        }
        start_admin_session();
        json_ok([
            'ok' => true,
            'username' => $_SESSION['admin_username'] ?? null,
        ]);
    }

    json_error('not_found', 'مسیر احراز هویت نامعتبر است.', 404);
} catch (Throwable $e) {
    json_error('server_error', 'خطای سرور.', 500, ['detail' => $e->getMessage()]);
}
