import type { CapacitorConfig } from "@capacitor/cli";

/** Native shell for the MVP. The app is bundled inside (works offline); nothing is loaded from a server. */
const config: CapacitorConfig = {
  appId: "app.tinythali.mobile",
  appName: "Tiny Thali",
  webDir: "dist",
  ios: { contentInset: "always", backgroundColor: "#FFF8EC" },
  android: { backgroundColor: "#FFF8EC" },
};

export default config;
