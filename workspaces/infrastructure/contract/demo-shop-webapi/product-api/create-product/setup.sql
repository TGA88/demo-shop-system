-- setup (action-level) — รันครั้งเดียวก่อนทุกเคสของ create-product (node:test `before`)
-- pre-clean: กัน c1 ชนกับ row ค้างจากรันก่อน (host `make test` ไม่ได้ down -v → ต้อง idempotent)
-- scoped ด้วย sku ของ c1 เท่านั้น — ไม่แตะ shared/domain seed
DELETE FROM product WHERE sku = 'TEST-CREATE-PRODUCT-01';
