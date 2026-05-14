import { SeverityNumber } from "@opentelemetry/api-logs";

export async function GET(request) {
  const logger = globalThis.__posthogLogger;
  const url = new URL(request.url);
  const msg = url.searchParams.get("msg") ?? "API route called";

  logger?.emit({
    severityNumber: SeverityNumber.INFO,
    severityText: "INFO",
    body: msg,
    attributes: {
      route: "/api/log",
      timestamp: new Date().toISOString(),
    },
  });

  return Response.json({ ok: true, sent: msg });
}
