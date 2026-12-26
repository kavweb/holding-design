<?php
/**
 * Admin image upload
 *
 * POST /api/realestate/admin/upload
 * multipart/form-data:
 *   file: image file (required)
 *   listingId: optional property id
 *   alt: optional alt text
 *   isCover: "1" or "0"
 */
declare(strict_types=1);

require_once dirname(__DIR__) . '/lib/bootstrap.php';

require_admin();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_error('method_not_allowed', 'فقط POST مجاز است.', 405);
}

if (empty($_FILES['file']) || !is_array($_FILES['file'])) {
    json_error('validation', 'فایل تصویر ارسال نشده است.', 422);
}

$file = $_FILES['file'];
if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
    json_error('upload_error', 'خطا در آپلود فایل. کد: ' . (int) ($file['error'] ?? -1), 400);
}

$maxBytes = 5 * 1024 * 1024;
if (($file['size'] ?? 0) > $maxBytes) {
    json_error('validation', 'حجم فایل نباید بیشتر از ۵ مگابایت باشد.', 422);
}

$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = $finfo->file($file['tmp_name']) ?: '';
$allowed = [
    'image/jpeg' => 'jpg',
    'image/png' => 'png',
    'image/webp' => 'webp',
    'image/gif' => 'gif',
];
if (!isset($allowed[$mime])) {
    json_error('validation', 'فرمت مجاز نیست. فقط JPG، PNG، WEBP، GIF.', 422);
}
$ext = $allowed[$mime];

$listingId = null;
if (isset($_POST['listingId']) && ctype_digit((string) $_POST['listingId'])) {
    $listingId = (int) $_POST['listingId'];
    $stmt = db()->prepare('SELECT id FROM properties WHERE id = :id');
    $stmt->execute(['id' => $listingId]);
    if (!$stmt->fetchColumn()) {
        json_error('not_found', 'آگهی یافت نشد.', 404);
    }
}

global $CONFIG;
$publicRoot = $CONFIG['uploads_fs_root'] ?? null;
if (!$publicRoot) {
    $publicRoot = dirname(__DIR__, 3) . '/uploads';
}
$publicRoot = rtrim((string) $publicRoot, '/');

$subdir = $listingId !== null
    ? 'properties/' . $listingId
    : 'properties/tmp/' . date('Ymd');

$destDir = $publicRoot . '/' . $subdir;
if (!is_dir($destDir) && !mkdir($destDir, 0755, true) && !is_dir($destDir)) {
    json_error('server_error', 'ساخت پوشه آپلود ممکن نشد.', 500, ['dir' => $destDir]);
}

$basename = bin2hex(random_bytes(8)) . '.' . $ext;
$destPath = $destDir . '/' . $basename;
if (!move_uploaded_file($file['tmp_name'], $destPath)) {
    json_error('server_error', 'ذخیره فایل روی دیسک ناموفق بود.', 500);
}
@chmod($destPath, 0644);

$relPath = 'uploads/' . $subdir . '/' . $basename;
$alt = isset($_POST['alt']) ? trim((string) $_POST['alt']) : null;
$isCover = !empty($_POST['isCover']) && $_POST['isCover'] !== '0' && $_POST['isCover'] !== 'false';

$imageId = null;
$sort = 0;
if ($listingId !== null) {
    $stmt = db()->prepare('SELECT COALESCE(MAX(sort_order), -1) + 1 FROM property_images WHERE property_id = :id');
    $stmt->execute(['id' => $listingId]);
    $sort = (int) $stmt->fetchColumn();

    if ($isCover) {
        db()->prepare('UPDATE property_images SET is_cover = 0 WHERE property_id = :id')->execute(['id' => $listingId]);
    }

    $ins = db()->prepare(
        'INSERT INTO property_images (property_id, image_path, image_alt, is_cover, sort_order)
         VALUES (:p, :path, :alt, :cover, :sort)'
    );
    $ins->execute([
        'p' => $listingId,
        'path' => $relPath,
        'alt' => $alt !== '' ? $alt : null,
        'cover' => $isCover ? 1 : 0,
        'sort' => $sort,
    ]);
    $imageId = (int) db()->lastInsertId();
}

$url = abs_image_url($relPath);

json_ok([
    'id' => $imageId,
    'path' => $relPath,
    'url' => $url,
    'alt' => $alt,
    'isCover' => $isCover,
    'sortOrder' => $listingId !== null ? $sort : null,
]);
