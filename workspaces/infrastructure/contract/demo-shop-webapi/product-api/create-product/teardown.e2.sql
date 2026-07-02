-- case-level teardown (เฉพาะเคส e2) — รันใน it() หลัง assert (ตาม _cases.json.e2.teardown)
-- ลบเฉพาะ row ที่ setup.e2.sql ใส่ (scoped by sku) — ไม่แตะ action/shared/domain seed
DELETE FROM product WHERE sku = 'TEST-DUP-SKU-01';
