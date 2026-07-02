-- rollback ของ seed/product-api/base.sql — ย้อน domain fixtures ที่ base.sql ใส่
-- ลบเฉพาะของที่ base.sql สร้าง (scoped ด้วย id คงที่)
DELETE FROM product WHERE id = 'SEED-PRODUCT-0001';
