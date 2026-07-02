-- teardown (action-level) — รันครั้งเดียวหลังทุกเคส (node:test `after`)
-- ⚠️ ลบเฉพาะ product ที่ c1 สร้าง (scoped ด้วย sku) — อย่า DELETE เหวี่ยงทั้ง table
--    (out-of-process ครอบ transaction rollback ที่ server ไม่ได้ → ล้าง domain/shared seed พังด้วย)
DELETE FROM product WHERE sku = 'TEST-CREATE-PRODUCT-01';
