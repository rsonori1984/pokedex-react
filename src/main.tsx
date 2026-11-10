import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import './index.css'
import App from "./App.tsx";
import ReactDOM from "react-dom/client";

import "primereact/resources/themes/lara-light-blue/theme.css";
// import "primereact/resources/themes/soho-light/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "./styles/_global.scss";

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
// createRoot(document.getElementById('root')!).render(
// <StrictMode>
//   <App />
// </StrictMode>,
// )
