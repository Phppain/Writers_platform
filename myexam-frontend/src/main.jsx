
import ReactDOM from "react-dom/client";
import App from "./App";
import { ConfigProvider } from "antd";
import { koreanDarkTheme } from "./theme";
import "antd/dist/reset.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ConfigProvider theme={koreanDarkTheme}>
      <App />
  </ConfigProvider>
);