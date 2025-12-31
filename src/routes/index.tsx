import { createMemoryRouter } from "react-router";
import {
  About,
  Connections,
  Logs,
  NotFound,
  Overview,
  Proxies,
  RootLayout,
  Rules,
  Settings,
} from "../components";

// Route definitions
export const router = createMemoryRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Overview /> },
      { path: "proxies", element: <Proxies /> },
      { path: "rules", element: <Rules /> },
      { path: "connections", element: <Connections /> },
      { path: "logs", element: <Logs /> },
      { path: "about", element: <About /> },
      { path: "settings", element: <Settings /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
