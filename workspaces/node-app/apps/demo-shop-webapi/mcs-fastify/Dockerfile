# demo-shop-webapi — multi-stage build (black-box api-test target)
# build context = workspaces/node-app (ดู docker-compose api.build.context) · .dockerignore กัน host artifacts
# bookworm-slim (debian, openssl3) ให้ตรง prisma binaryTarget debian-openssl-3.0.x
#
# build ตาม **dependency graph** ด้วย pnpm: `--filter "<app>..."` = build app + dependencies (core/service/store-prisma)
#   ตาม topological order · store-prisma build รวม `prisma:generate` → prisma client มาพร้อม (ไม่ต้อง step แยก)
#   (nx `run <app>:build` ก็ใช้ ^build ได้ แต่ nx project-graph ในคอนเทนเนอร์ล้ม—target-defaults plugin เรียก
#    `pnpm --version` — เลยใช้ pnpm --filter ที่ robust กว่า · demo-shop-webapi = service placeholder ที่ new-webapi.sh sed)

# ---------- build ----------
FROM node:22-bookworm-slim AS build
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates bash git \
  && rm -rf /var/lib/apt/lists/*
RUN corepack enable
WORKDIR /app

# copy ทั้ง workspace (source เท่านั้น — node_modules/dist/generated ถูก .dockerignore กันไว้)
COPY . .

RUN pnpm install --no-frozen-lockfile
# build ด้วย nx scripts ของ repo (run-many, เลือก project explicit) — backend libs (api-/data-store) ก่อน แล้ว backend apps
RUN NX_DAEMON=false pnpm run build:backend-libs && NX_DAEMON=false pnpm run build:backend-apps

# ---------- runtime ----------
FROM node:22-bookworm-slim AS runtime
# openssl = prisma query engine ต้องใช้ (bookworm-slim ไม่มีมาให้) — ไม่งั้น engine mismatch (openssl 3.0.x)
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
ENV NODE_ENV=production
WORKDIR /app
# copy ทั้ง tree ที่ build แล้ว (pnpm symlink node_modules + dist + generated engine คงโครง path เดียวกัน)
COPY --from=build /app /app
WORKDIR /app/apps/demo-shop-webapi/mcs-fastify

# fastify-cli รัน dist/src/app.js (ไม่ใช่ main.ts) · -a 0.0.0.0 ให้ reachable ผ่าน port map · PORT จาก env
EXPOSE 3000
CMD ["./node_modules/.bin/fastify", "start", "-a", "0.0.0.0", "-l", "info", "dist/src/app.js"]
