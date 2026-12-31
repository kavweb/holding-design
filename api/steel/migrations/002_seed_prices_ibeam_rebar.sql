-- Seed: قیمت روز تیرآهن و میلگرد
SET NAMES utf8mb4;

INSERT INTO steel_mills (name, slug, city, province, sort_order)
SELECT * FROM (
  SELECT 'فولاد سمنان' AS name, 'semnan-steel' AS slug, 'سمنان' AS city, 'سمنان' AS province, 50 AS sort_order
  UNION ALL SELECT 'فولاد سیرجان', 'sirjan-steel', 'سیرجان', 'کرمان', 60
  UNION ALL SELECT 'متفرقه / بازار', 'misc-market', NULL, NULL, 99
) AS x
WHERE NOT EXISTS (SELECT 1 FROM steel_mills m WHERE m.slug = x.slug);

SET @cat_ibeam := (SELECT id FROM steel_categories WHERE slug = 'ibeam' LIMIT 1);
SET @cat_rebar := (SELECT id FROM steel_categories WHERE slug = 'rebar' LIMIT 1);
SET @mill_khorasan := (SELECT id FROM steel_mills WHERE slug = 'khorasan-steel' LIMIT 1);
SET @mill_semnan := (SELECT id FROM steel_mills WHERE slug = 'semnan-steel' LIMIT 1);
SET @mill_sirjan := (SELECT id FROM steel_mills WHERE slug = 'sirjan-steel' LIMIT 1);
SET @mill_misc := (SELECT id FROM steel_mills WHERE slug = 'misc-market' LIMIT 1);

DELETE FROM steel_prices WHERE product_id IN (
  SELECT id FROM steel_products WHERE sku LIKE 'GIIG-IBEAM-%' OR sku LIKE 'GIIG-REBAR-%'
);
DELETE FROM steel_products WHERE sku LIKE 'GIIG-IBEAM-%' OR sku LIKE 'GIIG-REBAR-%';

INSERT INTO steel_products
  (category_id, mill_id, name, grade, size_label, size_value, unit, weight_per_branch_kg, sku, sort_order, is_active)
VALUES
  (@cat_ibeam, NULL, 'تیرآهن', 'IPE', '12', 12, 'branch', 125.000, 'GIIG-IBEAM-12', 12, 1),
  (@cat_ibeam, NULL, 'تیرآهن', 'IPE', '14', 14, 'branch', 153.000, 'GIIG-IBEAM-14', 14, 1),
  (@cat_ibeam, NULL, 'تیرآهن', 'IPE', '16', 16, 'branch', 198.000, 'GIIG-IBEAM-16', 16, 1),
  (@cat_ibeam, NULL, 'تیرآهن', 'IPE', '18', 18, 'branch', 228.000, 'GIIG-IBEAM-18', 18, 1),
  (@cat_ibeam, NULL, 'تیرآهن', 'IPE', '20', 20, 'branch', 270.000, 'GIIG-IBEAM-20', 20, 1),
  (@cat_ibeam, NULL, 'تیرآهن', 'IPE', '22', 22, 'branch', 315.000, 'GIIG-IBEAM-22', 22, 1),
  (@cat_ibeam, NULL, 'تیرآهن', 'IPE', '24', 24, 'branch', 370.000, 'GIIG-IBEAM-24', 24, 1),
  (@cat_ibeam, NULL, 'تیرآهن', 'IPE', '27', 27, 'branch', 440.000, 'GIIG-IBEAM-27', 27, 1),
  (@cat_ibeam, NULL, 'تیرآهن', 'IPE', '30', 30, 'branch', 510.000, 'GIIG-IBEAM-30', 30, 1);

INSERT INTO steel_prices (product_id, price_type, price_per_kg, price_per_branch, change_percent, source_label, is_stale, effective_at, updated_by)
SELECT p.id, 'market', ROUND(x.branch_price / p.weight_per_branch_kg), x.branch_price, NULL, 'اعلام GIIG', 0, NOW(), 'admin'
FROM steel_products p
JOIN (
  SELECT 'GIIG-IBEAM-12' AS sku, 21100000 AS branch_price UNION ALL
  SELECT 'GIIG-IBEAM-14', 21700000 UNION ALL
  SELECT 'GIIG-IBEAM-16', 26700000 UNION ALL
  SELECT 'GIIG-IBEAM-18', 32000000 UNION ALL
  SELECT 'GIIG-IBEAM-20', 57000000 UNION ALL
  SELECT 'GIIG-IBEAM-22', 56000000 UNION ALL
  SELECT 'GIIG-IBEAM-24', 60100000 UNION ALL
  SELECT 'GIIG-IBEAM-27', 70100000 UNION ALL
  SELECT 'GIIG-IBEAM-30', 100100000
) x ON x.sku = p.sku;

INSERT INTO steel_prices (product_id, price_type, price_per_kg, price_per_branch, source_label, is_stale, effective_at, updated_by)
SELECT product_id, 'giig', price_per_kg, price_per_branch, 'فروش GIIG', 0, effective_at, updated_by
FROM steel_prices WHERE price_type = 'market'
  AND product_id IN (SELECT id FROM steel_products WHERE sku LIKE 'GIIG-IBEAM-%');

INSERT INTO steel_products
  (category_id, mill_id, name, grade, size_label, size_value, unit, weight_per_branch_kg, sku, sort_order, is_active)
VALUES
  (@cat_rebar, @mill_khorasan, 'میلگرد نیشابور', 'A3', '14-28', NULL, 'kg', NULL, 'GIIG-REBAR-NISH-14-28', 10, 1),
  (@cat_rebar, @mill_semnan, 'میلگرد سمنان', 'A3', '8', 8, 'kg', NULL, 'GIIG-REBAR-SEM-A3-8', 20, 1),
  (@cat_rebar, @mill_semnan, 'میلگرد سمنان', 'A2', '8', 8, 'kg', NULL, 'GIIG-REBAR-SEM-A2-8', 21, 1),
  (@cat_rebar, @mill_sirjan, 'میلگرد سیرجان', NULL, '10', 10, 'kg', NULL, 'GIIG-REBAR-SIR-10', 30, 1),
  (@cat_rebar, @mill_misc, 'میلگرد متفرقه', NULL, '12', 12, 'kg', NULL, 'GIIG-REBAR-MISC-12', 40, 1),
  (@cat_rebar, @mill_khorasan, 'میلگرد نیشابور', NULL, '12', 12, 'kg', NULL, 'GIIG-REBAR-NISH-12', 11, 1);

INSERT INTO steel_prices (product_id, price_type, price_per_kg, price_per_branch, change_percent, source_label, is_stale, effective_at, updated_by)
SELECT p.id, 'market', x.pkg, NULL, NULL, 'اعلام GIIG', 0, NOW(), 'admin'
FROM steel_products p
JOIN (
  SELECT 'GIIG-REBAR-NISH-14-28' AS sku, 122700 AS pkg UNION ALL
  SELECT 'GIIG-REBAR-SEM-A3-8', 134700 UNION ALL
  SELECT 'GIIG-REBAR-SEM-A2-8', 133700 UNION ALL
  SELECT 'GIIG-REBAR-SIR-10', 131900 UNION ALL
  SELECT 'GIIG-REBAR-MISC-12', 127200 UNION ALL
  SELECT 'GIIG-REBAR-NISH-12', 129500
) x ON x.sku = p.sku;

INSERT INTO steel_prices (product_id, price_type, price_per_kg, price_per_branch, source_label, is_stale, effective_at, updated_by)
SELECT product_id, 'giig', price_per_kg, price_per_branch, 'فروش GIIG', 0, effective_at, updated_by
FROM steel_prices WHERE price_type = 'market'
  AND product_id IN (SELECT id FROM steel_products WHERE sku LIKE 'GIIG-REBAR-%');

INSERT INTO steel_price_history
  (product_id, price_type, price_per_kg, price_per_branch, source_label, effective_at, updated_by)
SELECT product_id, price_type, price_per_kg, price_per_branch, source_label, effective_at, updated_by
FROM steel_prices
WHERE product_id IN (SELECT id FROM steel_products WHERE sku LIKE 'GIIG-IBEAM-%' OR sku LIKE 'GIIG-REBAR-%');
