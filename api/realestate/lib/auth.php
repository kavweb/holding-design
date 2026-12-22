<?php
declare(strict_types=1);

function start_admin_session(): void
{
    global $CONFIG;
    $name = $CONFIG['session_name'] ?? 'ghasemi_re_admin';
    if (session_status() !== PHP_SESSION_ACTIVE) {
        session_name($name);
        session_set_cookie_params([
            'lifetime' => 0,
            'path' => '/',
            'httponly' => true,
            'samesite' => 'Lax',
            'secure' => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off'),
        ]);
        session_start();
    }
}

function admin_login(string $username, string $password): bool
{
    global $CONFIG;
    start_admin_session();
    $cfgUser = $CONFIG['admin']['username'] ?? '';
    $hash = $CONFIG['admin']['password_hash'] ?? '';

    if ($username !== $cfgUser || $hash === '' || !password_verify($password, $hash)) {
        return false;
    }

    session_regenerate_id(true);
    $_SESSION['admin_authenticated'] = true;
    $_SESSION['admin_username'] = $username;
    $_SESSION['admin_login_at'] = time();
    return true;
}

function admin_logout(): void
{
    start_admin_session();
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $p = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'] ?? '', (bool) $p['secure'], (bool) $p['httponly']);
    }
    session_destroy();
}

function is_admin_authenticated(): bool
{
    start_admin_session();
    return !empty($_SESSION['admin_authenticated']);
}

/** Exit 401 if not authenticated. */
function require_admin(): void
{
    if (!is_admin_authenticated()) {
        json_error('unauthorized', 'دسترسی مدیریتی لازم است.', 401);
    }
}
