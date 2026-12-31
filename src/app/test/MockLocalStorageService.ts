import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class MockLocalStorageService {
  public storage: Record<string, unknown> = {};
  clear(): void { this.storage = {}; }
  getItem<T>(key: string): T { return this.storage[key] as T; }
  removeItem(key: string): void { delete this.storage[key]; }
  setItem<T>(key: string, value: T): void { this.storage[key] = value; }
};
