-- =========================================================
-- Migration 001: add is_featured for homepage / preview picks
-- Database: giigir_realestate_db
-- Safe to run multiple times (checks column existence via procedure-free pattern).
-- Run in phpMyAdmin on giigir_realestate_db BEFORE deploying API code that uses is_featured.
-- =========================================================

SET NAMES utf8mb4;

-- Add is_featured if missing
SET @col_exists := (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'properties'
      AND COLUMN_NAME = 'is_featured'
);

SET @sql := IF(
    @col_exists = 0,
    'ALTER TABLE properties
        ADD COLUMN is_featured TINYINT(1) NOT NULL DEFAULT 0
            COMMENT ''Admin-selected featured listing for homepage/preview''
            AFTER status,
        ADD KEY idx_properties_featured (is_featured, status)',
    'SELECT ''is_featured already exists'' AS migration_note'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Optional: featured sort weight (lower = higher priority). Only if missing.
SET @col_exists2 := (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'properties'
      AND COLUMN_NAME = 'featured_sort'
);

SET @sql2 := IF(
    @col_exists2 = 0,
    'ALTER TABLE properties
        ADD COLUMN featured_sort INT UNSIGNED NOT NULL DEFAULT 0
            COMMENT ''Lower number appears first among featured''
            AFTER is_featured',
    'SELECT ''featured_sort already exists'' AS migration_note'
);

PREPARE stmt2 FROM @sql2;
EXECUTE stmt2;
DEALLOCATE PREPARE stmt2;
