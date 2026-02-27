import { onCLS, onLCP, onTTFB, onFCP, onINP, Metric } from "web-vitals";

function log(metric: Metric) {
  console.log("web-vitals", metric.name, Math.round(metric.value), metric.id);
}

export function initWebVitals() {
  onCLS(log);
  onLCP(log);
  onTTFB(log);
  onFCP(log);
  onINP(log);
}
