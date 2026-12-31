<?php
declare(strict_types=1);
$r = $_GET['r'] ?? 'health';
if ($r === 'prices') {
    require __DIR__ . '/prices.php';
    exit;
}
require __DIR__ . '/health.php';
