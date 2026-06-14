# demo-shop-system — dev helpers
.PHONY: test test-backend

# full backend verification in a container (prisma v6 generate + lint + test)
# เขียน log ลง make-test.log (plain) เพื่อให้ตรวจผลย้อนหลังได้
test test-backend:
	docker build --progress=plain --no-cache -f Dockerfile.test -t demo-shop-backend-test . 2>&1 | tee make-test.log
