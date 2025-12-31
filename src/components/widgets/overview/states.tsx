import { TextAttributes } from "@opentui/core";
import { useEffect, useState } from "react";
import mihomo from "~/api";
import type { ConnectionsResponse, MemoryInfo, TrafficInfo } from "~/api/types";
import { formatBytes, formatMemory } from "~/utils/fmt";

export function States() {
  const [traffic, setTraffic] = useState<TrafficInfo>({
    up: 0,
    down: 0,
    upTotal: 0,
    downTotal: 0,
  });

  const [memory, setMemory] = useState<MemoryInfo>({
    inuse: 0,
  });

  const [connections, setConnections] = useState<ConnectionsResponse>({
    downloadTotal: 0,
    uploadTotal: 0,
    connections: [],
  });

  useEffect(() => {
    let isMounted = true;
    let retryTimeout: NodeJS.Timeout;

    const startTrafficStream = async () => {
      while (isMounted) {
        try {
          const res = await mihomo.streamTraffic();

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
                  const data = JSON.parse(line) as TrafficInfo;
                  setTraffic(data);
                } catch (e) {}
              }
            }
          }

          if (isMounted) {
            retryTimeout = setTimeout(startTrafficStream, 2000);
          }
          break;
        } catch (error) {
          if (!isMounted) break;
          retryTimeout = setTimeout(startTrafficStream, 2000);
          break;
        }
      }
    };

    startTrafficStream();

    return () => {
      isMounted = false;
      if (retryTimeout) clearTimeout(retryTimeout);
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    let retryTimeout: NodeJS.Timeout;

    const startMemoryStream = async () => {
      while (isMounted) {
        try {
          const res = await mihomo.streamMemory();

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
                  const data = JSON.parse(line) as MemoryInfo;
                  setMemory(data);
                } catch (e) {}
              }
            }
          }

          if (isMounted) {
            retryTimeout = setTimeout(startMemoryStream, 2000);
          }
          break;
        } catch (error) {
          if (!isMounted) break;
          retryTimeout = setTimeout(startMemoryStream, 2000);
          break;
        }
      }
    };

    startMemoryStream();

    return () => {
      isMounted = false;
      if (retryTimeout) clearTimeout(retryTimeout);
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    let retryTimeout: NodeJS.Timeout;

    const startConnectionsStream = async () => {
      while (isMounted) {
        try {
          const res = await mihomo.streamConnections();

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
                  const data = JSON.parse(line) as ConnectionsResponse;
                  setConnections(data);
                } catch (e) {}
              }
            }
          }

          if (isMounted) {
            retryTimeout = setTimeout(startConnectionsStream, 2000);
          }
          break;
        } catch (error) {
          if (!isMounted) break;
          retryTimeout = setTimeout(startConnectionsStream, 2000);
          break;
        }
      }
    };

    startConnectionsStream();

    return () => {
      isMounted = false;
      if (retryTimeout) clearTimeout(retryTimeout);
    };
  }, []);

  return (
    <box
      justifyContent="space-around"
      alignItems="center"
      backgroundColor={"#96DF8B"}
      border={["bottom", "top"]}
      borderColor={"gray"}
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
          {formatBytes(traffic.upTotal ?? 0)}
        </text>
      </box>
      <box>
        <text fg="gray" attributes={TextAttributes.DIM}>
          Download Total
        </text>
        <text fg="black" attributes={TextAttributes.BOLD}>
          {formatBytes(traffic.downTotal ?? 0)}
        </text>
      </box>
      <box>
        <text fg="gray" attributes={TextAttributes.DIM}>
          Memory
        </text>
        <text fg="black" attributes={TextAttributes.BOLD}>
          {formatMemory(memory.inuse)}
        </text>
      </box>
      <box>
        <text fg="gray" attributes={TextAttributes.DIM}>
          Connections
        </text>
        <text fg="black" attributes={TextAttributes.BOLD}>
          {connections.connections?.length ?? 0}
        </text>
      </box>
    </box>
  );
}
