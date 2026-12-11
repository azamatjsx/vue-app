import type { App } from "vue";

import { pinia } from "./pinia";
import { router } from "./router";

export function setupProviders(app: App): void {
  app.use(pinia);
  app.use(router);
}
