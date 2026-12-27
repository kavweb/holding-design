<?php
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
steel_cors();

try {
    $pdo = steel_pdo();
    $tables = $pdo->query('SHOW TABLES')->fetchAll(PDO::FETCH_COLUMN);
    $steel = array_values(array_filter($tables, fn($t) => str_starts_with((string)$t, 'steel_')));
    steel_json([
        'ok' => true,
        'database' => steel_config()['db']['name'],
        'steel_tables' => $steel,
        'time' => date('c'),
    ]);
} catch (Throwable $e) {
    steel_json(['ok' => false, 'error' => $e->getMessage()], 500);
}
