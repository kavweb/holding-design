<?php
declare(strict_types=1);

function steel_config(): array {
    static $cfg;
    if ($cfg) return $cfg;
    $path = __DIR__ . '/config.php';
    if (!is_file($path)) {
        $path = __DIR__ . '/config.example.php';
    }
    $cfg = require $path;
    return $cfg;
}

function steel_pdo(): PDO {
    static $pdo;
    if ($pdo) return $pdo;
    $db = steel_config()['db'];
    $dsn = sprintf('mysql:host=%s;dbname=%s;charset=%s', $db['host'], $db['name'], $db['charset'] ?? 'utf8mb4');
    $pdo = new PDO($dsn, $db['user'], $db['pass'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    return $pdo;
}

function steel_cors(): void {
    $origins = steel_config()['cors_origins'] ?? [];
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin && in_array($origin, $origins, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Access-Control-Allow-Credentials: true');
    }
    header('Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

function steel_json($data, int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function steel_media_url(?string $path): ?string {
    if (!$path) return null;
    if (preg_match('#^https?://#i', $path)) return $path;
    $cfg = steel_config();
    $base = rtrim($cfg['public_base_url'] ?? '', '/');
    $prefix = rtrim($cfg['uploads_url_prefix'] ?? '/uploads', '/');
    $path = ltrim($path, '/');
    if (str_starts_with($path, 'uploads/')) {
        return $base . '/' . $path;
    }
    return $base . $prefix . '/' . $path;
}
