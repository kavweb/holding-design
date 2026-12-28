<?php
declare(strict_types=1);

require_once dirname(__DIR__) . '/bootstrap.php';
steel_cors();

function steel_require_admin(): void
{
    $cfg = steel_config();
    $name = $cfg['session_name'] ?? 'ghasemi_re_admin';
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
    if (empty($_SESSION['admin_authenticated'])) {
        steel_json(['ok' => false, 'error' => 'unauthorized', 'message' => 'دسترسی مدیریتی لازم است.'], 401);
    }
}

steel_require_admin();
$pdo = steel_pdo();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$bulk = isset($_GET['bulk']);

function body_json(): array
{
    $raw = file_get_contents('php://input') ?: '';
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function map_product_row(array $r): array
{
    return [
        'id' => (string)$r['id'],
        'productId' => (int)$r['id'],
        'categoryId' => (int)$r['category_id'],
        'categorySlug' => $r['category_slug'] ?? null,
        'categoryName' => $r['category_name'] ?? null,
        'productName' => $r['name'],
        'grade' => $r['grade'],
        'size' => $r['size_label'],
        'sizeLabel' => $r['size_label'],
        'sizeValue' => $r['size_value'] !== null ? (float)$r['size_value'] : null,
        'unit' => $r['unit'],
        'weightKg' => $r['weight_per_branch_kg'] !== null ? (float)$r['weight_per_branch_kg'] : null,
        'weightPerBranchKg' => $r['weight_per_branch_kg'] !== null ? (float)$r['weight_per_branch_kg'] : null,
        'millId' => $r['mill_id'] !== null ? (int)$r['mill_id'] : null,
        'millName' => $r['mill_name'] ?? null,
        'sku' => $r['sku'],
        'price' => $r['price_per_kg'] !== null ? (int)$r['price_per_kg'] : (int)($r['price_per_branch'] ?? 0),
        'pricePerKg' => $r['price_per_kg'] !== null ? (int)$r['price_per_kg'] : null,
        'pricePerBranch' => $r['price_per_branch'] !== null ? (int)$r['price_per_branch'] : null,
        'changePercent' => $r['change_percent'] !== null ? (float)$r['change_percent'] : null,
        'isActive' => (bool)(int)$r['is_active'],
        'isStale' => (bool)(int)($r['is_stale'] ?? 0),
        'updatedAt' => $r['price_updated_at'] ?? $r['product_updated_at'] ?? null,
        'notes' => $r['price_notes'] ?? null,
    ];
}

$listSql = "
SELECT
  p.id, p.category_id, p.mill_id, p.name, p.grade, p.size_label, p.size_value,
  p.unit, p.weight_per_branch_kg, p.sku, p.is_active, p.updated_at AS product_updated_at,
  c.slug AS category_slug, c.name AS category_name,
  m.name AS mill_name,
  pr.price_per_kg, pr.price_per_branch, pr.change_percent, pr.is_stale,
  pr.notes AS price_notes, pr.updated_at AS price_updated_at
FROM steel_products p
JOIN steel_categories c ON c.id = p.category_id
LEFT JOIN steel_mills m ON m.id = p.mill_id
LEFT JOIN steel_prices pr ON pr.product_id = p.id AND pr.price_type = 'market'
ORDER BY c.sort_order, p.sort_order, p.size_value, p.id
";

if ($method === 'GET') {
    $rows = $pdo->query($listSql)->fetchAll();
    $items = array_map('map_product_row', $rows);
    $cats = $pdo->query('SELECT id, name, slug FROM steel_categories WHERE is_active = 1 ORDER BY sort_order')->fetchAll();
    $mills = $pdo->query('SELECT id, name, slug FROM steel_mills WHERE is_active = 1 ORDER BY sort_order')->fetchAll();
    steel_json(['ok' => true, 'items' => $items, 'categories' => $cats, 'mills' => $mills]);
}

if ($method === 'DELETE') {
    $id = (int)($_GET['id'] ?? 0);
    if ($id <= 0) steel_json(['ok' => false, 'error' => 'id required'], 400);
    $st = $pdo->prepare('UPDATE steel_products SET is_active = 0 WHERE id = ?');
    $st->execute([$id]);
    steel_json(['ok' => true, 'id' => $id]);
}

function upsert_market_price(PDO $pdo, int $productId, ?int $pricePerKg, ?int $pricePerBranch, ?float $changePercent, ?string $notes, string $user): void
{
    $sel = $pdo->prepare("SELECT id FROM steel_prices WHERE product_id = ? AND price_type = 'market'");
    $sel->execute([$productId]);
    $existing = $sel->fetch();

    if ($existing) {
        $pdo->prepare(
            "INSERT INTO steel_price_history (product_id, price_type, price_per_kg, price_per_branch, change_percent, source_label, effective_at, updated_by)
             SELECT product_id, price_type, price_per_kg, price_per_branch, change_percent, source_label, effective_at, updated_by
             FROM steel_prices WHERE id = ?"
        )->execute([(int)$existing['id']]);

        $pdo->prepare(
            "UPDATE steel_prices SET price_per_kg = ?, price_per_branch = ?, change_percent = ?, notes = ?, is_stale = 0, effective_at = NOW(), updated_by = ?, source_label = 'اعلام GIIG' WHERE id = ?"
        )->execute([$pricePerKg, $pricePerBranch, $changePercent, $notes, $user, (int)$existing['id']]);
    } else {
        $pdo->prepare(
            "INSERT INTO steel_prices (product_id, price_type, price_per_kg, price_per_branch, change_percent, notes, is_stale, effective_at, updated_by, source_label)
             VALUES (?, 'market', ?, ?, ?, ?, 0, NOW(), ?, 'اعلام GIIG')"
        )->execute([$productId, $pricePerKg, $pricePerBranch, $changePercent, $notes, $user]);
    }

    $g = $pdo->prepare("SELECT id FROM steel_prices WHERE product_id = ? AND price_type = 'giig'");
    $g->execute([$productId]);
    $gid = $g->fetchColumn();
    if ($gid) {
        $pdo->prepare("UPDATE steel_prices SET price_per_kg = ?, price_per_branch = ?, effective_at = NOW(), updated_by = ?, is_stale = 0 WHERE id = ?")
            ->execute([$pricePerKg, $pricePerBranch, $user, (int)$gid]);
    } else {
        $pdo->prepare(
            "INSERT INTO steel_prices (product_id, price_type, price_per_kg, price_per_branch, is_stale, effective_at, updated_by, source_label)
             VALUES (?, 'giig', ?, ?, 0, NOW(), ?, 'فروش GIIG')"
        )->execute([$productId, $pricePerKg, $pricePerBranch, $user]);
    }
}

$user = (string)($_SESSION['admin_username'] ?? 'admin');

if ($method === 'PUT' && $bulk) {
    $data = body_json();
    $items = $data['items'] ?? $data;
    if (!is_array($items)) steel_json(['ok' => false, 'error' => 'items required'], 400);
    $pdo->beginTransaction();
    try {
        foreach ($items as $item) {
            if (!is_array($item)) continue;
            $pid = (int)($item['productId'] ?? $item['id'] ?? 0);
            if ($pid <= 0) continue;

            $name = trim((string)($item['productName'] ?? ''));
            $grade = $item['grade'] ?? null;
            $size = trim((string)($item['size'] ?? $item['sizeLabel'] ?? ''));
            $unit = (string)($item['unit'] ?? 'kg');
            $map = ['کیلوگرم' => 'kg', 'شاخه' => 'branch', 'تن' => 'ton', 'متر' => 'meter'];
            if (isset($map[$unit])) $unit = $map[$unit];
            if (!in_array($unit, ['kg', 'branch', 'ton', 'meter', 'sheet'], true)) $unit = 'kg';
            $weight = isset($item['weightKg']) ? (float)$item['weightKg'] : (isset($item['weightPerBranchKg']) ? (float)$item['weightPerBranchKg'] : null);
            $active = array_key_exists('isActive', $item) ? ((int)(bool)$item['isActive']) : 1;
            $pricePerKg = isset($item['pricePerKg']) ? (int)$item['pricePerKg'] : (isset($item['price']) && $unit === 'kg' ? (int)$item['price'] : null);
            $pricePerBranch = isset($item['pricePerBranch']) ? (int)$item['pricePerBranch'] : (isset($item['price']) && $unit === 'branch' ? (int)$item['price'] : null);
            $change = isset($item['changePercent']) ? (float)$item['changePercent'] : null;
            $notes = $item['notes'] ?? null;
            $sizeValue = is_numeric($size) ? (float)$size : null;

            if ($name !== '' || $size !== '') {
                $pdo->prepare(
                    "UPDATE steel_products SET name = COALESCE(NULLIF(?, ''), name), grade = ?, size_label = COALESCE(NULLIF(?, ''), size_label), size_value = ?, unit = ?, weight_per_branch_kg = ?, is_active = ? WHERE id = ?"
                )->execute([$name, $grade, $size, $sizeValue, $unit, $weight, $active, $pid]);
            } else {
                $pdo->prepare('UPDATE steel_products SET is_active = ? WHERE id = ?')->execute([$active, $pid]);
            }

            if ($pricePerBranch && $weight && $weight > 0 && !$pricePerKg) {
                $pricePerKg = (int)round($pricePerBranch / $weight);
            }
            if ($pricePerKg && $weight && $weight > 0 && !$pricePerBranch && $unit === 'branch') {
                $pricePerBranch = (int)round($pricePerKg * $weight);
            }

            upsert_market_price($pdo, $pid, $pricePerKg, $pricePerBranch, $change, $notes, $user);
        }
        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
        steel_json(['ok' => false, 'error' => $e->getMessage()], 500);
    }
    $rows = $pdo->query($listSql)->fetchAll();
    steel_json(['ok' => true, 'items' => array_map('map_product_row', $rows)]);
}

if ($method === 'POST') {
    $item = body_json();
    $name = trim((string)($item['productName'] ?? $item['name'] ?? ''));
    $categoryId = (int)($item['categoryId'] ?? 0);
    $slug = (string)($item['categorySlug'] ?? '');
    if ($categoryId <= 0 && $slug !== '') {
        $st = $pdo->prepare('SELECT id FROM steel_categories WHERE slug = ? LIMIT 1');
        $st->execute([$slug]);
        $categoryId = (int)$st->fetchColumn();
    }
    if ($name === '' || $categoryId <= 0) {
        steel_json(['ok' => false, 'error' => 'productName and categoryId required'], 400);
    }
    $grade = $item['grade'] ?? null;
    $size = trim((string)($item['size'] ?? $item['sizeLabel'] ?? ''));
    if ($size === '') $size = '-';
    $unit = (string)($item['unit'] ?? 'kg');
    $map = ['کیلوگرم' => 'kg', 'شاخه' => 'branch', 'تن' => 'ton', 'متر' => 'meter'];
    if (isset($map[$unit])) $unit = $map[$unit];
    if (!in_array($unit, ['kg', 'branch', 'ton', 'meter', 'sheet'], true)) $unit = 'kg';
    $weight = isset($item['weightKg']) ? (float)$item['weightKg'] : (isset($item['weightPerBranchKg']) ? (float)$item['weightPerBranchKg'] : null);
    $millId = isset($item['millId']) ? (int)$item['millId'] : null;
    if ($millId === 0) $millId = null;
    $sizeValue = is_numeric($size) ? (float)$size : null;
    $sku = $item['sku'] ?? ('GIIG-MANUAL-' . time() . '-' . random_int(100, 999));

    $pdo->prepare(
        "INSERT INTO steel_products (category_id, mill_id, name, grade, size_label, size_value, unit, weight_per_branch_kg, sku, is_active, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0)"
    )->execute([$categoryId, $millId, $name, $grade, $size, $sizeValue, $unit, $weight, $sku]);
    $pid = (int)$pdo->lastInsertId();

    $pricePerKg = isset($item['pricePerKg']) ? (int)$item['pricePerKg'] : null;
    $pricePerBranch = isset($item['pricePerBranch']) ? (int)$item['pricePerBranch'] : null;
    if (isset($item['price'])) {
        if ($unit === 'branch' && !$pricePerBranch) $pricePerBranch = (int)$item['price'];
        if ($unit === 'kg' && !$pricePerKg) $pricePerKg = (int)$item['price'];
    }
    if ($pricePerBranch && $weight && $weight > 0 && !$pricePerKg) {
        $pricePerKg = (int)round($pricePerBranch / $weight);
    }
    upsert_market_price($pdo, $pid, $pricePerKg, $pricePerBranch, isset($item['changePercent']) ? (float)$item['changePercent'] : null, $item['notes'] ?? null, $user);

    $st = $pdo->prepare("
SELECT p.id, p.category_id, p.mill_id, p.name, p.grade, p.size_label, p.size_value,
  p.unit, p.weight_per_branch_kg, p.sku, p.is_active, p.updated_at AS product_updated_at,
  c.slug AS category_slug, c.name AS category_name, m.name AS mill_name,
  pr.price_per_kg, pr.price_per_branch, pr.change_percent, pr.is_stale,
  pr.notes AS price_notes, pr.updated_at AS price_updated_at
FROM steel_products p
JOIN steel_categories c ON c.id = p.category_id
LEFT JOIN steel_mills m ON m.id = p.mill_id
LEFT JOIN steel_prices pr ON pr.product_id = p.id AND pr.price_type = 'market'
WHERE p.id = ?
");
    $st->execute([$pid]);
    $row = $st->fetch();
    steel_json(['ok' => true, 'item' => map_product_row($row)]);
}

if ($method === 'PUT' && !$bulk) {
    $item = body_json();
    $pid = (int)($item['productId'] ?? $item['id'] ?? 0);
    if ($pid <= 0) steel_json(['ok' => false, 'error' => 'id required'], 400);
    $pdo->beginTransaction();
    try {
        $name = trim((string)($item['productName'] ?? ''));
        $grade = $item['grade'] ?? null;
        $size = trim((string)($item['size'] ?? $item['sizeLabel'] ?? ''));
        $unit = (string)($item['unit'] ?? 'kg');
        $map = ['کیلوگرم' => 'kg', 'شاخه' => 'branch', 'تن' => 'ton', 'متر' => 'meter'];
        if (isset($map[$unit])) $unit = $map[$unit];
        if (!in_array($unit, ['kg', 'branch', 'ton', 'meter', 'sheet'], true)) $unit = 'kg';
        $weight = isset($item['weightKg']) ? (float)$item['weightKg'] : (isset($item['weightPerBranchKg']) ? (float)$item['weightPerBranchKg'] : null);
        $active = array_key_exists('isActive', $item) ? ((int)(bool)$item['isActive']) : 1;
        $pricePerKg = isset($item['pricePerKg']) ? (int)$item['pricePerKg'] : null;
        $pricePerBranch = isset($item['pricePerBranch']) ? (int)$item['pricePerBranch'] : null;
        if (isset($item['price'])) {
            if ($unit === 'branch' && $pricePerBranch === null) $pricePerBranch = (int)$item['price'];
            if ($unit === 'kg' && $pricePerKg === null) $pricePerKg = (int)$item['price'];
        }
        $sizeValue = is_numeric($size) ? (float)$size : null;
        $pdo->prepare(
            "UPDATE steel_products SET name = COALESCE(NULLIF(?, ''), name), grade = ?, size_label = COALESCE(NULLIF(?, ''), size_label), size_value = ?, unit = ?, weight_per_branch_kg = ?, is_active = ? WHERE id = ?"
        )->execute([$name, $grade, $size, $sizeValue, $unit, $weight, $active, $pid]);
        if ($pricePerBranch && $weight && $weight > 0 && !$pricePerKg) {
            $pricePerKg = (int)round($pricePerBranch / $weight);
        }
        upsert_market_price($pdo, $pid, $pricePerKg, $pricePerBranch, isset($item['changePercent']) ? (float)$item['changePercent'] : null, $item['notes'] ?? null, $user);
        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
        steel_json(['ok' => false, 'error' => $e->getMessage()], 500);
    }
    steel_json(['ok' => true, 'id' => $pid]);
}

steel_json(['ok' => false, 'error' => 'method not allowed'], 405);
