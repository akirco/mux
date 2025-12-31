import { TrafficMonitor } from "../widgets/overview/states";

export function Overview() {
  return (
    <box alignItems="center" flexGrow={1} gap={1}>
      <box justifyContent="center" alignItems="center">
        <ascii-font font="tiny" text="MUX" />
      </box>
      <TrafficMonitor />
    </box>
  );
}
