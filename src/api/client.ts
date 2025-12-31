import type {
  BaseConfig,
  ConfigsResponse,
  ConnectionsResponse,
  DelayTestResult,
  DnsQueryResult,
  GroupInfo,
  GroupsResponse,
  LogEntry,
  LogLevel,
  MemoryInfo,
  ProxiesResponse,
  ProxyCommon,
  ProxyProviderInfo,
  ProxyProvidersResponse,
  Rule,
  RuleProviderInfo,
  RuleProvidersResponse,
  TrafficInfo,
  VersionInfo,
} from "./types";

export class MihomoClient {
  private baseUrl: string;
  private headers: Record<string, string>;

  constructor(
    host: string = "127.0.0.1",
    port: number = 9090,
    secret?: string
  ) {
    this.baseUrl = `http://${host}:${port}`;
    this.headers = {
      "Content-Type": "application/json",
    };
    if (secret) {
      this.headers["Authorization"] = `Bearer ${secret}`;
    }
  }

  private async request<T>(
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
    path: string,
    options?: {
      query?: Record<string, string | number | boolean | undefined>;
      body?: any;
    }
  ): Promise<T> {
    const { query, body } = options ?? {};

    const url = new URL(path, this.baseUrl);
    if (query) {
      for (const [key, value] of Object.entries(query)) {
        if (value === undefined) continue;
        url.searchParams.set(key, String(value));
      }
    }

    const init: RequestInit = {
      method,
      headers: this.headers,
    };

    if (body !== undefined) {
      init.body = JSON.stringify(body);
    }

    const res = await fetch(url.toString(), init);
    if (!res.ok) {
      throw new Error(
        `Mihomo API error: ${res.status} ${res.statusText} for ${method} ${path}`
      );
    }

    const contentType = res.headers.get("content-type") || "";
    if (res.status === 204 || !contentType.includes("json")) {
      return null as T;
    }

    return res.json() as Promise<T>;
  }

  // ==================== 日志 ====================

  // ==================== 流量信息 ====================

  // ==================== 内存信息 ====================

  // ==================== 版本信息 ====================

  /**
   * GET /version
   * 获取 Clash (mihomo) 版本
   */
  async getVersion(): Promise<VersionInfo> {
    return this.request<VersionInfo>("GET", "/version");
  }

  // ==================== 缓存 ====================

  /**
   * POST /cache/fakeip/flush
   * 清除 fakeip 缓存，必须发送数据
   */
  async flushFakeIpCache(body?: any): Promise<void> {
    await this.request<void>("POST", "/cache/fakeip/flush", {
      body: body ?? {},
    });
  }

  // ==================== 运行配置 ====================

  /**
   * GET /configs
   * 获取基本配置
   */
  async getConfigs(): Promise<ConfigsResponse> {
    return this.request<ConfigsResponse>("GET", "/configs");
  }

  /**
   * PUT /configs?force=true
   * 重新加载基本配置，必须发送数据，URL 需携带 ?force=true 强制执行
   */
  async reloadConfigs(
    payload: { path?: string; payload?: string; [key: string]: any },
    force: boolean = true
  ): Promise<void> {
    await this.request<void>("PUT", "/configs", {
      query: { force: String(force) },
      body: payload,
    });
  }

  /**
   * PATCH /configs
   * 更新基本配置，必须发送数据，例如 {"mixed-port": 7890}
   */
  async patchConfigs(patch: BaseConfig): Promise<void> {
    await this.request<void>("PATCH", "/configs", { body: patch });
  }

  /**
   * POST /configs/geo
   * 更新 GEO 数据库，必须发送数据
   */
  async updateGeoViaConfigs(body?: any): Promise<void> {
    await this.request<void>("POST", "/configs/geo", { body: body ?? {} });
  }

  /**
   * POST /restart
   * 重启内核，必须发送数据
   */
  async restartCore(body?: any): Promise<void> {
    await this.request<void>("POST", "/restart", { body: body ?? {} });
  }

  // ==================== 更新 ====================

  /**
   * POST /upgrade
   * 更新内核，必须发送数据
   */
  async upgradeCore(body?: any): Promise<void> {
    await this.request<void>("POST", "/upgrade", { body: body ?? {} });
  }

  /**
   * POST /upgrade/ui
   * 更新面板，需设置 external-ui
   */
  async upgradeUi(body?: any): Promise<void> {
    await this.request<void>("POST", "/upgrade/ui", { body: body ?? {} });
  }

  /**
   * POST /upgrade/geo
   * 更新 GEO 数据库，必须发送数据
   */
  async upgradeGeo(body?: any): Promise<void> {
    await this.request<void>("POST", "/upgrade/geo", { body: body ?? {} });
  }

  // ==================== 策略组 /group ====================

  /**
   * GET /group
   * 获取策略组信息
   */
  async getGroups(): Promise<GroupsResponse> {
    return this.request<GroupsResponse>("GET", "/group");
  }

  /**
   * GET /group/:name
   * 获取具体的策略组信息
   */
  async getGroup(name: string): Promise<GroupInfo> {
    return this.request<GroupInfo>("GET", `/group/${encodeURIComponent(name)}`);
  }

  /**
   * DELETE /group/:name
   * 清除自动策略组 fixed 选择
   */
  async clearGroupFixed(name: string): Promise<void> {
    await this.request<void>("DELETE", `/group/${encodeURIComponent(name)}`);
  }

  /**
   * GET /group/:name/delay
   * 对指定策略组内的节点/策略组进行测试，返回新的延迟信息，并清除自动策略组 fixed 选择
   * URL 需携带 ?url=xxx&timeout=5000，按需修改
   */
  async testGroupDelay(
    name: string,
    url: string,
    timeout: number = 5000
  ): Promise<DelayTestResult> {
    return this.request<DelayTestResult>(
      "GET",
      `/group/${encodeURIComponent(name)}/delay`,
      {
        query: { url, timeout },
      }
    );
  }

  // ==================== 代理 /proxies ====================

  /**
   * GET /proxies
   * 获取代理信息
   */
  async getProxies(): Promise<ProxiesResponse> {
    return this.request<ProxiesResponse>("GET", "/proxies");
  }

  /**
   * GET /proxies/:name
   * 获取具体代理信息
   */
  async getProxy(name: string): Promise<ProxyCommon> {
    return this.request<ProxyCommon>(
      "GET",
      `/proxies/${encodeURIComponent(name)}`
    );
  }

  /**
   * PUT /proxies/:name
   * 选择特定的代理，需携带数据，格式为 {"name":"日本"}
   */
  async selectProxy(selectorName: string, proxyName: string): Promise<void> {
    await this.request<void>(
      "PUT",
      `/proxies/${encodeURIComponent(selectorName)}`,
      {
        body: { name: proxyName },
      }
    );
  }

  /**
   * GET /proxies/:name/delay?url=xxx&timeout=5000
   * 对指定代理进行测试，并返回新的延迟信息
   */
  async testProxyDelay(
    name: string,
    url: string,
    timeout: number = 5000
  ): Promise<DelayTestResult> {
    return this.request<DelayTestResult>(
      "GET",
      `/proxies/${encodeURIComponent(name)}/delay`,
      {
        query: { url, timeout },
      }
    );
  }

  // ==================== 代理集合 /providers/proxies ====================

  /**
   * GET /providers/proxies
   * 获取所有代理集合的所有信息
   */
  async getProxyProviders(): Promise<ProxyProvidersResponse> {
    return this.request<ProxyProvidersResponse>("GET", "/providers/proxies");
  }

  /**
   * GET /providers/proxies/:name
   * 获取特定代理集合的信息
   */
  async getProxyProvider(name: string): Promise<ProxyProviderInfo> {
    return this.request<ProxyProviderInfo>(
      "GET",
      `/providers/proxies/${encodeURIComponent(name)}`
    );
  }

  /**
   * PUT /providers/proxies/:name
   * 更新代理集合
   */
  async updateProxyProvider(name: string, body?: any): Promise<void> {
    await this.request<void>(
      "PUT",
      `/providers/proxies/${encodeURIComponent(name)}`,
      { body: body ?? {} }
    );
  }

  /**
   * GET /providers/proxies/:name/healthcheck
   * 触发特定代理集合的健康检查
   */
  async healthCheckProxyProvider(name: string): Promise<void> {
    await this.request<void>(
      "GET",
      `/providers/proxies/${encodeURIComponent(name)}/healthcheck`
    );
  }

  /**
   * GET /providers/proxies/:providerName/:proxyName/healthcheck?url=xxx&timeout=5000
   * 对代理集合内的指定代理进行测试，并返回新的延迟信息
   */
  async healthCheckProxyInProvider(
    providerName: string,
    proxyName: string,
    url: string,
    timeout: number = 5000
  ): Promise<DelayTestResult> {
    return this.request<DelayTestResult>(
      "GET",
      `/providers/proxies/${encodeURIComponent(
        providerName
      )}/${encodeURIComponent(proxyName)}/healthcheck`,
      { query: { url, timeout } }
    );
  }

  // ==================== 规则 /rules ====================

  /**
   * GET /rules
   * 获取规则信息
   */
  async getRules(): Promise<Rule[]> {
    return this.request<Rule[]>("GET", "/rules");
  }

  // ==================== 规则集合 /providers/rules ====================

  /**
   * GET /providers/rules
   * 获取所有规则集合的所有信息
   */
  async getRuleProviders(): Promise<RuleProvidersResponse> {
    return this.request<RuleProvidersResponse>("GET", "/providers/rules");
  }

  /**
   * GET /providers/rules/:name
   * 获取指定规则集合信息（文档没写 GET，但一般实现都支持；如果只支持 PUT，可以删掉这个）
   */
  async getRuleProvider(name: string): Promise<RuleProviderInfo> {
    return this.request<RuleProviderInfo>(
      "GET",
      `/providers/rules/${encodeURIComponent(name)}`
    );
  }

  /**
   * PUT /providers/rules/:name
   * 更新规则集合
   */
  async updateRuleProvider(name: string, body?: any): Promise<void> {
    await this.request<void>(
      "PUT",
      `/providers/rules/${encodeURIComponent(name)}`,
      { body: body ?? {} }
    );
  }

  // ==================== 连接 /connections ====================

  /**
   * GET /connections
   * 获取连接信息
   */
  async getConnections(): Promise<ConnectionsResponse> {
    return this.request<ConnectionsResponse>("GET", "/connections");
  }

  /**
   * DELETE /connections
   * 关闭所有连接
   */
  async closeAllConnections(): Promise<void> {
    await this.request<void>("DELETE", "/connections");
  }

  /**
   * DELETE /connections/:id
   * 关闭特定连接
   */
  async closeConnection(id: string): Promise<void> {
    await this.request<void>(
      "DELETE",
      `/connections/${encodeURIComponent(id)}`
    );
  }

  // ==================== 域名查询 /dns/query ====================

  /**
   * GET /dns/query?name=example.com&type=A
   * 获取指定名称和类型的 DNS 查询数据
   */
  async dnsQuery(name: string, type: string): Promise<DnsQueryResult> {
    return this.request<DnsQueryResult>("GET", "/dns/query", {
      query: { name, type },
    });
  }

  // ==================== DEBUG /debug ====================

  /**
   * PUT /debug/gc
   * 进行主动 GC
   * 注意：/debug 需要内核日志级别为 debug
   */
  async debugGc(): Promise<void> {
    await this.request<void>("PUT", "/debug/gc");
  }

  /**
   * 获取 pprof 入口 URL（一般直接浏览器访问）
   * 例如 http://127.0.0.1:9090/debug/pprof
   */
  getPprofUrl(): string {
    return `${this.baseUrl}/debug/pprof`;
  }

  // ==================== 流式请求 ====================

  /**
   * 发起流式请求，返回原始Response对象，调用方自己处理流式响应
   */
  private async streamRequest(
    path: string,
    options?: {
      query?: Record<string, string | number | boolean | undefined>;
    }
  ): Promise<Response> {
    const { query } = options ?? {};

    const url = new URL(path, this.baseUrl);
    if (query) {
      for (const [key, value] of Object.entries(query)) {
        if (value === undefined) continue;
        url.searchParams.set(key, String(value));
      }
    }

    const init: RequestInit = {
      method: "GET",
      headers: this.headers,
    };

    const res = await fetch(url.toString(), init);
    if (!res.ok) {
      throw new Error(
        `Mihomo API error: ${res.status} ${res.statusText} for GET ${path}`
      );
    }

    return res;
  }

  // ==================== 流式日志 ====================

  /**
   * GET /logs
   * 获取实时日志流，返回原始Response对象
   */
  async streamLogs(): Promise<Response> {
    return this.streamRequest("/logs");
  }

  /**
   * GET /logs?level=log_level
   * 获取指定等级日志流，返回原始Response对象
   */
  async streamLogsByLevel(level: LogLevel): Promise<Response> {
    return this.streamRequest("/logs", { query: { level } });
  }

  // ==================== 流式流量信息 ====================

  /**
   * GET /traffic
   * 获取实时流量流，返回原始Response对象
   */
  async streamTraffic(): Promise<Response> {
    return this.streamRequest("/traffic");
  }

  // ==================== 流式内存信息 ====================

  /**
   * GET /memory
   * 获取实时内存占用流，返回原始Response对象
   */
  async streamMemory(): Promise<Response> {
    return this.streamRequest("/memory");
  }

  // ==================== 流式连接信息 ====================

  /**
   * GET /connections
   * 获取实时连接信息流，返回原始Response对象
   */
  async streamConnections(): Promise<Response> {
    return this.streamRequest("/connections");
  }
}
