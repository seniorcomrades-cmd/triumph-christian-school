import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "triumph-christian-school",
    compatibilityDate: "2026-12-17",
    compatibilityFlags: ["nodejs_compat"]
  }
});
