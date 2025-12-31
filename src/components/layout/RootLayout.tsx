import { Outlet } from "react-router";
import { Navbar } from "./Navbar";

export function RootLayout() {
  return (
    <box flexDirection="column" flexGrow={1} padding={1}>
      {/* Navigation bar */}
      <Navbar />
      {/* Main content area */}
      <box flexGrow={1} padding={0}>
        <Outlet />
      </box>
    </box>
  );
}
