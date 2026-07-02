-- seed / product-api — domain-level test fixtures (context=seed, label=domain:product-api)
-- โหลดที่ bring-up ผ่าน liquibase · filter ด้วย `make seed DOMAIN=product-api`
-- fixture ให้ get-product c1 มี row อ่าน (id/sku คงที่ให้ contract อ้างได้) · schema=demo_shop (search_path)
-- createdAt มี default; updatedAt ไม่มี default ใน DDL → ต้องใส่เอง (camelCase ต้องมี "..")
INSERT INTO product (id, sku, name, price, description, "createdAt", "updatedAt")
VALUES ('SEED-PRODUCT-0001', 'SEED-SKU-0001', 'Seeded Product', 99.5, 'seed fixture for get-product', now(), now())
ON CONFLICT (id) DO NOTHING;
