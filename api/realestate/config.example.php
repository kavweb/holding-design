<?php
/**
 * Copy this file to config.php on the server and fill real credentials.
 * NEVER commit config.php with production passwords.
 *
 * Expected cPanel DB name: giigir_realestate_db
 */
declare(strict_types=1);

return [
    'db' => [
        'host' => 'localhost',
        'name' => 'giigir_realestate_db',
        'user' => 'YOUR_DB_USER',
        'pass' => 'YOUR_DB_PASSWORD',
        'charset' => 'utf8mb4',
    ],

    'public_base_url' => 'https://www.hasanghasemigroup.com',

    // URL prefix for images (browser path)
    'uploads_url_prefix' => '/uploads',

    // Absolute filesystem path to public_html/uploads (optional)
    // null => auto: dirname(api)/../uploads  (i.e. public_html/uploads)
    'uploads_fs_root' => null,

    'admin' => [
        'username' => 'admin',
        'password_hash' => '$2y$10$REPLACE_WITH_PASSWORD_HASH',
    ],

    'cors_origins' => [
        'https://www.hasanghasemigroup.com',
        'http://localhost:5173',
        'http://127.0.0.1:5173',
    ],

    'session_name' => 'ghasemi_re_admin',
];
