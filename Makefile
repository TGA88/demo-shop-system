# demo-shop-system — dev helpers
.PHONY: test test-backend

# full backend verification in a container (prisma v6 generate + lint + test)
test test-backend:
	docker build -f Dockerfile.test -t demo-shop-backend-test .
