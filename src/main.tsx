import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { startErrorMonitoring } from "./lib/errorMonitor";

startErrorMonitoring();
createRoot(document.getElementById("root")!).render(<App />);
