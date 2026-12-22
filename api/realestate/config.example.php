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

    // Public base URL for building absolute image URLs
    // e.g. https://www.hasanghasemigroup.com
    'public_base_url' => 'https://www.hasanghasemigroup.com',

    // Relative path prefix if images are stored under public_html
    // image_path in DB is like: uploads/properties/25/photo-1.webp
    'uploads_url_prefix' => '/uploads',

    // Admin credentials (replace immediately; prefer env / outside web root later)
    'admin' => [
        'username' => 'admin',
        // password_hash('Ghasemi@1404', PASSWORD_DEFAULT)
        // Generate a new hash on server: php -r "echo password_hash('YOUR_PASS', PASSWORD_DEFAULT);"
        'password_hash' => '$2y$10$REPLACE_WITH_PASSWORD_HASH',
    ],

    // CORS: set exact frontend origin in production
    'cors_origins' => [
        'https://www.hasanghasemigroup.com',
        'http://localhost:5173',
        'http://127.0.0.1:5173',
    ],

    // Session cookie name for admin
    'session_name' => 'ghasemi_re_admin',
];
