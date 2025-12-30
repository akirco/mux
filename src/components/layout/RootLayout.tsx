import { TextAttributes } from "@opentui/core";
import { useKeyboard, useRenderer } from "@opentui/react";
import { Outlet, useLocation, useNavigate } from "react-router";

export function RootLayout() {
  const renderer = useRenderer();
  const navigate = useNavigate();
  const location = useLocation();

  // Handle keyboard navigation
  useKeyboard((event) => {
    if (event.name === "1") navigate("/");
    if (event.name === "2") navigate("/about");
    if (event.name === "3") navigate("/settings");
    if (event.name === "q") renderer.destroy();
  });

  return (
    <box flexDirection="column" flexGrow={1}>
      <box
        flexDirection="row"
        justifyContent="center"
        gap={2}
        paddingTop={0}
        paddingBottom={1}
        borderStyle="single"
        border={["bottom"]}
      >
        <text
          attributes={
            location.pathname === "/"
              ? TextAttributes.BOLD | TextAttributes.UNDERLINE
              : TextAttributes.NONE
          }
        >
          [1] Home
        </text>
        <text
          attributes={
            location.pathname === "/about"
              ? TextAttributes.BOLD | TextAttributes.UNDERLINE
              : TextAttributes.NONE
          }
        >
          [2] About
        </text>
        <text
          attributes={
            location.pathname === "/settings"
              ? TextAttributes.BOLD | TextAttributes.UNDERLINE
              : TextAttributes.NONE
          }
        >
          [3] Settings
        </text>
        <text attributes={TextAttributes.DIM}>[q] Quit</text>
      </box>
      {/* Main content area */}
      <box flexGrow={1} padding={1}>
        <Outlet />
      </box>
    </box>
  );
}
