<?php
declare(strict_types=1);

require_once __DIR__ . '/lib/bootstrap.php';

try {
    $pdo = db();
    $tables = $pdo->query('SHOW TABLES')->fetchAll(PDO::FETCH_COLUMN);
    $hasFeatured = column_exists('properties', 'is_featured');
    json_ok([
        'ok' => true,
        'database' => $CONFIG['db']['name'] ?? null,
        'tables' => $tables,
        'is_featured_column' => $hasFeatured,
        'time' => date('c'),
    ]);
} catch (Throwable $e) {
    json_error('db_error', 'اتصال به دیتابیس برقرار نشد.', 500, [
        'detail' => $e->getMessage(),
    ]);
}
