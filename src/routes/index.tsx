import { createMemoryRouter } from "react-router";
import { About, Home, NotFound, RootLayout, Settings } from "../components";

// Route definitions
export const router = createMemoryRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "settings", element: <Settings /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
