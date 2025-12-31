import { TextAttributes } from "@opentui/core";
import { useEffect, useState } from "react";
import mihomo from "~/api";

interface TrafficData {
  up: number;
  down: number;
  upTotal: number;
  downTotal: number;
}

export function TrafficMonitor() {
  const [traffic, setTraffic] = useState<TrafficData>({
    up: 0,
    down: 0,
    upTotal: 0,
    downTotal: 0,
  });

  useEffect(() => {
    mihomo.getTraffic();
    const fetchTraffic = async () => {
      try {
        const res = await fetch("http://127.0.0.1:9090/traffic", {
          headers: {
            Authorization: "Bearer ",
          },
        });

        const reader = res.body?.getReader();
        const decoder = new TextDecoder();

        if (reader) {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split("\n").filter((line) => line.trim());

            for (const line of lines) {
              try {
                const data = JSON.parse(line) as TrafficData;
                setTraffic(data);
              } catch (e) {}
            }
          }
        }
      } catch (error) {
        setTimeout(fetchTraffic, 2000);
      }
    };

    fetchTraffic();
  }, []);

  const formatBytes = (bytes: number) => {
    if (bytes >= 1073741824) return `${(bytes / 1073741824).toFixed(2)} GB`;
    if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(2)} MB`;
    if (bytes >= 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${bytes} B`;
  };

  return (
    <box
      justifyContent="space-around"
      alignItems="center"
      backgroundColor={"#96DF8B"}
      padding={1}
      gap={1}
      width={"100%"}
      flexDirection="row"
    >
      <box>
        <text fg="gray" attributes={TextAttributes.DIM}>
          Upload
        </text>
        <text fg="black" attributes={TextAttributes.BOLD}>
          {traffic.up} KB/s
        </text>
      </box>
      <box>
        <text fg="gray" attributes={TextAttributes.DIM}>
          Download
        </text>
        <text fg="black" attributes={TextAttributes.BOLD}>
          {traffic.down} KB/s
        </text>
      </box>
      <box>
        <text fg="gray" attributes={TextAttributes.DIM}>
          Upload Total{" "}
        </text>
        <text fg="black" attributes={TextAttributes.BOLD}>
          {formatBytes(traffic.upTotal)}
        </text>
      </box>
      <box>
        <text fg="gray" attributes={TextAttributes.DIM}>
          Download Total
        </text>
        <text fg="black" attributes={TextAttributes.BOLD}>
          {formatBytes(traffic.downTotal)}
        </text>
      </box>
    </box>
  );
}
