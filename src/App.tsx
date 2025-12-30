import { RouterProvider } from "react-router";
import { router } from "./routes";

// App component that provides the router
export function App() {
  return <RouterProvider router={router} />;
}