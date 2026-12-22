import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/500.css";
import "@fontsource/hanken-grotesk/700.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import { createRoot } from "react-dom/client";
import App from "./App";
import Intro from "./Intro";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <>
    <App />
    <Intro />
  </>,
);
