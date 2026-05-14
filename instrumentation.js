import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { LoggerProvider, SimpleLogRecordProcessor } from "@opentelemetry/sdk-logs";

export function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const exporter = new OTLPLogExporter({
      url: "https://us.i.posthog.com/otlp/v1/logs",
      headers: {
        Authorization:
          "Bearer phc_mwRKmF3T6hDcGBKB9bBXemJ5sXRLRAgGz3jTMqk3TgY2",
      },
    });

    const loggerProvider = new LoggerProvider({
      resource: resourceFromAttributes({
        "service.name": "plausible-test",
      }),
    });

    loggerProvider.addLogRecordProcessor(new SimpleLogRecordProcessor(exporter));

    globalThis.__posthogLogger = loggerProvider.getLogger("plausible-test");
  }
}
