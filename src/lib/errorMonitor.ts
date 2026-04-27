type ClientErrorLog = {
  createdAt: string;
  path: string;
  message: string;
  source: string;
};

const STORAGE_KEY = "auto-limpeza-pro-error-logs";
const MAX_LOGS = 25;

const readLogs = (): ClientErrorLog[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]") as ClientErrorLog[];
  } catch {
    return [];
  }
};

const saveLog = (message: string, source: string) => {
  const logs = readLogs();
  logs.unshift({ createdAt: new Date().toISOString(), path: window.location.pathname, message: message.slice(0, 300), source });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs.slice(0, MAX_LOGS)));
};

export const startErrorMonitoring = () => {
  window.addEventListener("error", (event) => saveLog(event.message || "Erro não identificado", "window.error"));
  window.addEventListener("unhandledrejection", (event) => saveLog(String(event.reason?.message || event.reason || "Promise rejeitada"), "unhandledrejection"));
};
