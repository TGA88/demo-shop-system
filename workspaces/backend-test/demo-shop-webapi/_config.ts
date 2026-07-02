// per-service config (test-side) — test file import แล้วส่งเป็น param ให้ lib (lib pure, ไม่แตะ process.env)
// อ่าน env + default ของ service นี้ · override ได้ตอน run (make api-test / CI / pnpm dev)
// หลาย service = คนละไฟล์ _config.ts (คนละ baseUrl/prefix/schema)
import type { Target, DbConfig } from '../lib/index.ts';

// TARGET.prefix = mount prefix ของ app (default /<service> ตรงกับ app.ts · ใช้ map จาก gateway)
// contract.path เป็น service-relative (/product-api/..) → harness prepend prefix ให้ตรง mount จริง
export const TARGET: Target = {
  baseUrl: process.env.API_BASE_URL ?? 'http://localhost:3010',
  prefix: process.env.API_PREFIX ?? '',
};

export const DB: DbConfig = {
  databaseUrl: process.env.DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5433/DEMO_SHOP_DATA_INTEGRATION',
  schema: process.env.DB_SCHEMA_NAME ?? 'demo_shop',
};
