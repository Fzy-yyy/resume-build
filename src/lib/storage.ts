import { ResumeData } from "@/types/resume";

const STORAGE_KEY = "resume-builder-data";
const CURRENT_VERSION = 1;

interface StoragePayload {
  version: number;
  data: ResumeData;
}

export function saveToStorage(data: ResumeData): boolean {
  try {
    const payload: StoragePayload = { version: CURRENT_VERSION, data };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function loadFromStorage(): ResumeData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const payload: StoragePayload = JSON.parse(raw);
    if (payload.version === CURRENT_VERSION) {
      return payload.data;
    }
    return null;
  } catch {
    return null;
  }
}

export function isStorageAvailable(): boolean {
  try {
    const testKey = "__storage_test__";
    localStorage.setItem(testKey, "1");
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}
