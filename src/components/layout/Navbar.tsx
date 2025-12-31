import { TextAttributes } from "@opentui/core";
import { useKeyboard, useRenderer } from "@opentui/react";
import { useLocation, useNavigate } from "react-router";
import { log } from "../../utils/logger";

export function Navbar() {
  const routes = [
    { path: "/", icon: "\uf015" }, // nf-fa-home
    { path: "/proxies", icon: "\uf0ac" }, // nf-fa-globe
    { path: "/rules", icon: "\uf03a" }, // nf-fa-list
    { path: "/connections", icon: "\uf0c1" }, // nf-fa-link
    { path: "/logs", icon: "\uf0f6" }, // nf-fa-file-text-o
    { path: "/settings", icon: "\uf013" }, // nf-fa-cog
    { path: "/about", icon: "\uf05a" }, // nf-fa-info-circle
  ];

  const path = useLocation();
  const navigate = useNavigate();
  const renderer = useRenderer();

  useKeyboard((event) => {
    log(`Key pressed: ${event.name}, shift: ${event.shift}`);
    if (event.name === "tab") {
      const currentIndex = routes.findIndex(
        (route) => route.path === path.pathname
      );
      let nextIndex = 0;
      if (currentIndex !== -1) {
        if (event.shift) {
          nextIndex = currentIndex - 1;
          if (nextIndex < 0) nextIndex = routes.length - 1;
        } else {
          nextIndex = currentIndex + 1;
          if (nextIndex >= routes.length) nextIndex = 0;
        }
      }
      navigate(routes[nextIndex]!.path);
    }

    if (event.name === "q") renderer.destroy();
  });

  return (
    <box
      flexDirection="row"
      justifyContent="center"
      gap={3}
      paddingTop={0}
      paddingBottom={0}
      borderStyle="single"
      backgroundColor={"#0E181A"}
      border={["bottom", "top"]}
      borderColor={"gray"}
    >
      {routes.map((route, index) => (
        <box
          key={index}
          paddingLeft={1}
          paddingRight={1}
          onMouseDown={() => navigate(route.path)}
        >
          <text
            key={index}
            fg={path.pathname === route.path ? "cyan" : "white"}
            attributes={
              path.pathname === route.path
                ? TextAttributes.BOLD
                : TextAttributes.NONE
            }
          >
            {route.icon}
          </text>
        </box>
      ))}
    </box>
  );
}
