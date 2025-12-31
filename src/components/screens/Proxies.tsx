import { TextAttributes } from "@opentui/core";

export function Proxies() {
  return (
    <box flexDirection="column" flexGrow={1}>
      <text fg="cyan" attributes={TextAttributes.BOLD} marginBottom={1}>
        Proxies
      </text>
      <text>
        This is a terminal application built with OpenTUI and React Router.
      </text>
    </box>
  );
}
