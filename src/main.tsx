import { createRoot } from "react-dom/client";
import { AccountGate } from "./auth/AccountGate";
import "./styles/index.css";

localStorage.removeItem("kinzo_saved_creds");
createRoot(document.getElementById("root")!).render(<AccountGate />);
