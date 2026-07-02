-- case-level setup (เฉพาะเคส e2) — รันใน it() ก่อนยิง request (ตาม _cases.json.e2.setup)
-- seed row ที่ทำให้ sku ชน (duplicate) เพื่อทดสอบ 409 CONFLICT · ต่างจาก action-level setup.sql
-- ตั้ง name = "Pre-existing Product" เพื่อ assert ทีหลังว่า create-on-conflict ไม่ทับ row เดิม
INSERT INTO product (id, sku, name, price, description, "createdAt", "updatedAt")
VALUES ('TEST-DUP-PRODUCT-01', 'TEST-DUP-SKU-01', 'Pre-existing Product', 10, NULL, now(), now())
ON CONFLICT (id) DO NOTHING;
