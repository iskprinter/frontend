import { InjectionToken } from "@angular/core";

export interface AppConfig {
  esiClientId: string;
  iskprinterApiBaseUrl: string;
}

declare global {
  interface Window {
    __APP_CONFIG__?: Partial<AppConfig>;
  }
}

export const APP_CONFIG = new InjectionToken<AppConfig>("APP_CONFIG");

export function loadRuntimeConfig(): AppConfig {
  const raw = window.__APP_CONFIG__;
  if (!raw) {
    throw new Error("Missing window.__APP_CONFIG__. Did /env.js fail to load?");
  }

  if (!raw.esiClientId) {
    throw new Error("Invalid app config: 'esiClientId' is required.");
  }

  if (!raw.iskprinterApiBaseUrl) {
    throw new Error("Invalid app config: 'iskprinterApiBaseUrl' is required.");
  }

  return {
    esiClientId: raw.esiClientId,
    iskprinterApiBaseUrl: raw.iskprinterApiBaseUrl,
  };
}
