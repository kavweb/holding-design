-- =========================================================
-- GIIG Steel & Metal Products — Initial Schema
-- MySQL 5.7+ / 8.0, InnoDB, utf8mb4
-- Import into EMPTY database via phpMyAdmin.
-- All monetary amounts are INTEGER TOMAN.
-- =========================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS steel_categories (
    id              SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
    name            VARCHAR(120) NOT NULL,
    name_en         VARCHAR(120) NULL,
    slug            VARCHAR(120) NOT NULL,
    description     TEXT NULL,
    image_path      VARCHAR(500) NULL COMMENT 'uploads/steel/categories/...',
    image_alt       VARCHAR(255) NULL,
    sort_order      SMALLINT NOT NULL DEFAULT 0,
    is_active       TINYINT(1) NOT NULL DEFAULT 1,
    created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_steel_categories_slug (slug),
    KEY idx_steel_categories_active_sort (is_active, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS steel_mills (
    id              SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
    name            VARCHAR(150) NOT NULL,
    name_en         VARCHAR(150) NULL,
    slug            VARCHAR(150) NOT NULL,
    city            VARCHAR(100) NULL,
    province        VARCHAR(100) NULL,
    logo_path       VARCHAR(500) NULL,
    website         VARCHAR(255) NULL,
    notes           TEXT NULL,
    is_active       TINYINT(1) NOT NULL DEFAULT 1,
    sort_order      SMALLINT NOT NULL DEFAULT 0,
    created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_steel_mills_slug (slug),
    KEY idx_steel_mills_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS steel_products (
    id                  INT UNSIGNED NOT NULL AUTO_INCREMENT,
    category_id         SMALLINT UNSIGNED NOT NULL,
    mill_id             SMALLINT UNSIGNED NULL,
    name                VARCHAR(200) NOT NULL,
    grade               VARCHAR(50) NULL,
    size_label          VARCHAR(80) NOT NULL,
    size_value          DECIMAL(10,3) NULL,
    length_m            DECIMAL(8,2) NULL,
    standard_code       VARCHAR(80) NULL,
    unit                ENUM('kg','branch','ton','meter','sheet') NOT NULL DEFAULT 'kg',
    weight_per_branch_kg DECIMAL(12,3) NULL,
    sku                 VARCHAR(80) NULL,
    image_path          VARCHAR(500) NULL,
    image_alt           VARCHAR(255) NULL,
    specs_json          JSON NULL,
    is_active           TINYINT(1) NOT NULL DEFAULT 1,
    sort_order          INT NOT NULL DEFAULT 0,
    created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_steel_products_sku (sku),
    KEY idx_steel_products_category (category_id),
    KEY idx_steel_products_mill (mill_id),
    KEY idx_steel_products_active (is_active, category_id),
    KEY idx_steel_products_size (size_label),
    CONSTRAINT fk_steel_products_category FOREIGN KEY (category_id) REFERENCES steel_categories(id) ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT fk_steel_products_mill FOREIGN KEY (mill_id) REFERENCES steel_mills(id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS steel_prices (
    id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    product_id          INT UNSIGNED NOT NULL,
    price_type          ENUM('market','exchange','giig') NOT NULL DEFAULT 'market',
    price_per_kg        INT UNSIGNED NULL,
    price_per_branch    INT UNSIGNED NULL,
    price_per_ton       INT UNSIGNED NULL,
    change_percent      DECIMAL(6,2) NULL,
    currency            CHAR(3) NOT NULL DEFAULT 'IRR',
    source_label        VARCHAR(150) NULL,
    notes               VARCHAR(500) NULL,
    is_stale            TINYINT(1) NOT NULL DEFAULT 0,
    effective_at        DATETIME NOT NULL,
    updated_by          VARCHAR(100) NULL,
    created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_steel_prices_product_type (product_id, price_type),
    KEY idx_steel_prices_effective (effective_at),
    KEY idx_steel_prices_stale (is_stale),
    CONSTRAINT fk_steel_prices_product FOREIGN KEY (product_id) REFERENCES steel_products(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS steel_price_history (
    id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    product_id          INT UNSIGNED NOT NULL,
    price_type          ENUM('market','exchange','giig') NOT NULL DEFAULT 'market',
    price_per_kg        INT UNSIGNED NULL,
    price_per_branch    INT UNSIGNED NULL,
    price_per_ton       INT UNSIGNED NULL,
    change_percent      DECIMAL(6,2) NULL,
    source_label        VARCHAR(150) NULL,
    effective_at        DATETIME NOT NULL,
    recorded_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_by          VARCHAR(100) NULL,
    PRIMARY KEY (id),
    KEY idx_sph_product_type_time (product_id, price_type, effective_at),
    KEY idx_sph_effective (effective_at),
    CONSTRAINT fk_sph_product FOREIGN KEY (product_id) REFERENCES steel_products(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS steel_inquiries (
    id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    product_id      INT UNSIGNED NULL,
    full_name       VARCHAR(150) NOT NULL,
    mobile          VARCHAR(20) NOT NULL,
    company         VARCHAR(150) NULL,
    city            VARCHAR(100) NULL,
    quantity_note   VARCHAR(255) NULL,
    message         TEXT NULL,
    status          ENUM('new','in_progress','quoted','closed') NOT NULL DEFAULT 'new',
    created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_steel_inquiries_status (status, created_at),
    CONSTRAINT fk_steel_inquiries_product FOREIGN KEY (product_id) REFERENCES steel_products(id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO steel_categories (name, name_en, slug, sort_order) VALUES
('میلگرد', 'Rebar', 'rebar', 10),
('تیرآهن', 'I-Beam', 'ibeam', 20),
('ورق فولادی', 'Steel Sheet', 'sheet', 30),
('نبشی و ناودانی', 'Angle & Channel', 'angle-channel', 40),
('پروفیل', 'Profile', 'profile', 50),
('لوله', 'Pipe', 'pipe', 60),
('محصولات مفتولی', 'Wire Products', 'wire', 70),
('فولاد صنعتی', 'Industrial Steel', 'industrial', 80),
('محصولات ساختمانی فلزی', 'Building Metal Products', 'building-metal', 90)
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO steel_mills (name, slug, city, province, sort_order) VALUES
('ذوب‌آهن اصفهان', 'esfahan-steel', 'اصفهان', 'اصفهان', 10),
('فولاد خوزستان', 'khouzestan-steel', 'اهواز', 'خوزستان', 20),
('مجتمع فولاد خراسان', 'khorasan-steel', 'نیشابور', 'خراسان رضوی', 30),
('فولاد مبارکه', 'mobarakeh', 'مبارکه', 'اصفهان', 40)
ON DUPLICATE KEY UPDATE name = VALUES(name);

CREATE OR REPLACE VIEW v_steel_price_board AS
SELECT
    p.id AS product_id,
    c.id AS category_id,
    c.name AS category_name,
    c.slug AS category_slug,
    c.image_path AS category_image,
    p.name AS product_name,
    p.grade,
    p.size_label,
    p.size_value,
    p.length_m,
    p.unit,
    p.weight_per_branch_kg,
    p.standard_code,
    p.image_path AS product_image,
    m.id AS mill_id,
    m.name AS mill_name,
    pr.price_type,
    pr.price_per_kg,
    pr.price_per_branch,
    pr.price_per_ton,
    pr.change_percent,
    pr.source_label,
    pr.is_stale,
    pr.effective_at,
    pr.updated_at
FROM steel_products p
JOIN steel_categories c ON c.id = p.category_id AND c.is_active = 1
LEFT JOIN steel_mills m ON m.id = p.mill_id
LEFT JOIN steel_prices pr ON pr.product_id = p.id
WHERE p.is_active = 1;
