<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

$configPath = dirname(__DIR__) . '/config.php';
if (!is_file($configPath)) {
    http_response_code(500);
    echo json_encode([
        'error' => 'config_missing',
        'message' => 'config.php not found. Copy config.example.php to config.php and set credentials.',
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

/** @var array $CONFIG */
$CONFIG = require $configPath;

// CORS
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed = $CONFIG['cors_origins'] ?? [];
if ($origin && in_array($origin, $allowed, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Access-Control-Allow-Credentials: true');
    header('Vary: Origin');
}
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/response.php';
require_once __DIR__ . '/auth.php';
require_once __DIR__ . '/mapper.php';
require_once __DIR__ . '/listings_query.php';
