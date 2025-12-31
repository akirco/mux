export type LogLevel = "info" | "debug" | "warning" | "error";

export interface TrafficInfo {
  up: number; // kbps
  down: number; // kbps
  upTotal?: number; // 总上传字节数
  downTotal?: number; // 总下载字节数
}

export interface MemoryInfo {
  inuse: number; // kb
}

export interface VersionInfo {
  meta?: boolean;
  version?: string;
  premium?: boolean;
}

export interface LogEntry {
  type: LogLevel;
  payload?: string;
  [key: string]: any;
}

export interface BaseConfig {
  port?: number;
  "socks-port"?: number;
  "mixed-port"?: number;
  "allow-lan"?: boolean;
  mode?: string;
  "log-level"?: LogLevel;
  [key: string]: any;
}

export interface ConfigsResponse extends BaseConfig {}

export interface ProxyDelay {
  time?: number;
  mean?: number;
}

export interface ProxyCommon {
  name: string;
  type: string;
  udp?: boolean;
  history?: ProxyDelay[];
  alive?: boolean;
  now?: string;
  all?: string[];
  [key: string]: any;
}

export interface ProxiesResponse {
  proxies: Record<string, ProxyCommon>;
}

export interface DelayTestResult {
  delay?: number;
  [key: string]: any;
}

export interface GroupInfo {
  name: string;
  type?: string;
  now?: string;
  all?: string[];
  [key: string]: any;
}

export interface GroupsResponse {
  groups?: GroupInfo[];
  [key: string]: any;
}

export interface Rule {
  type: string;
  payload?: string;
  proxy?: string;
  size?: number;
  [key: string]: any;
}

export interface ConnectionMetadata {
  network?: string;
  type?: string;
  sourceIP?: string;
  destinationIP?: string;
  sourcePort?: string;
  destinationPort?: string;
  host?: string;
  dnsMode?: string;
  processPath?: string;
  specialProxy?: string;
  [key: string]: any;
}

export interface Connection {
  id: string;
  metadata?: ConnectionMetadata;
  upload: number;
  download: number;
  start?: string;
  chains?: string[];
  rule?: string;
  rulePayload?: string;
  [key: string]: any;
}

export interface ConnectionsResponse {
  downloadTotal?: number;
  uploadTotal?: number;
  connections?: Connection[];
}

export interface DnsQueryResult {
  Question?: {
    name: string;
    type: string;
  };
  Answer?: Array<{
    name: string;
    type: string;
    TTL: number;
    data: string;
  }>;
  [key: string]: any;
}

export interface ProxyProviderInfo {
  name: string;
  type?: string;
  vehicleType?: string;
  proxies?: ProxyCommon[];
  updatedAt?: string;
  [key: string]: any;
}

export interface ProxyProvidersResponse {
  providers: Record<string, ProxyProviderInfo>;
}

export interface RuleProviderInfo {
  name: string;
  type?: string;
  vehicleType?: string;
  behavior?: string;
  format?: string;
  updatedAt?: string;
  [key: string]: any;
}

export interface RuleProvidersResponse {
  providers: Record<string, RuleProviderInfo>;
}

export interface UpgradeResult {
  success?: boolean;
  error?: string;
  [key: string]: any;
}
