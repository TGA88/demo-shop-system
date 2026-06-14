import fp from 'fastify-plugin';
import { TelemetryPluginService } from '@inh-lib/api-util-fastify';
import { ConsoleUnifiedTelemetryProvider } from '@inh-lib/unified-telemetry-core';

// -----------------------------------------------------------------------------
// Telemetry bootstrap (demo): ใช้ Console provider เพื่อเลี่ยง OTEL SDK/exporter
// ของจริง production สลับเป็น OtelProviderService (@inh-lib/unified-telemetry-otel)
// ชี้ exporter ไป backend ของคุณ -> ส่วนนี้คือ env-specific (private overlay)
//
// plugin นี้จะ: สร้าง req.unifiedAppContext ต่อ request + ลง TelemetryMiddlewareService
// ลง registry (key = TELEMETRY_CONTEXT_KEYS.MIDDLEWARE_SERVICE) ให้ routeSteps ใช้
// -----------------------------------------------------------------------------
export default fp(async (fastify) => {
  const telemetryProvider = new ConsoleUnifiedTelemetryProvider({
    serviceName: process.env.SERVICE_NAME || 'demo-shop-webapi',
    serviceVersion: process.env.SERVICE_VERSION || '1.0.0',
    environment:
      (process.env.NODE_ENV as 'development' | 'staging' | 'production') || 'development',
  });

  const telemetryPlugin = TelemetryPluginService.createPlugin({
    telemetryProvider,
    autoTracing: true,
    serviceName: 'demo-shop-webapi',
  });

  await fastify.register(telemetryPlugin);
});
