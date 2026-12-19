/* MCPConfigBridge — Zero-Upload 8-Client Transpiler, Secret Hygiene Linter & Polar License Unlock */
(function () {
  "use strict";

  const BRIDGE_CFG = {"base_url": "https://leonard1021-bot.github.io/mcpconfigbridge", "mcpatlas_url": "https://leonard1021-bot.github.io/mcpatlas", "polar_organization_id": "cca3d94f-9858-49af-83e5-184756a7e4cf", "polar_validate_url": "https://api.polar.sh/v1/customer-portal/license-keys/validate", "pro_checkout_url": "https://buy.polar.sh/polar_cl_svPqx6vubauiWQd2A4GShztLQL5kY8iDqNe1F38oZZu", "catalog_json_url": "v1/catalog.json", "clients": {"claude-desktop": {"id": "claude-desktop", "label": "Claude Desktop", "short_label": "Claude Desktop", "format": "json", "root_key": "mcpServers", "filename": "claude_desktop_config.json", "workspace_rel_path": "claude_desktop_config.json", "mac_path": "~/Library/Application Support/Claude/claude_desktop_config.json", "win_path": "%APPDATA%\\Claude\\claude_desktop_config.json", "linux_path": "~/.config/Claude/claude_desktop_config.json", "remote_mode": "npx mcp-remote stdio bridge", "notes": "Uses mcpServers object. Remote Streamable-HTTP/SSE endpoints are bridged cleanly via npx -y mcp-remote."}, "claude-code": {"id": "claude-code", "label": "Claude Code CLI", "short_label": "Claude Code", "format": "json", "root_key": "mcpServers", "filename": ".mcp.json", "workspace_rel_path": ".mcp.json", "mac_path": ".mcp.json (project) or ~/.claude.json", "win_path": ".mcp.json (project) or %USERPROFILE%\\.claude.json", "linux_path": ".mcp.json (project) or ~/.claude.json", "remote_mode": "Native type: http | sse + claude mcp add CLI", "notes": "Supports project-scoped .mcp.json with explicit transport type fields and one-line claude mcp add commands."}, "cursor": {"id": "cursor", "label": "Cursor", "short_label": "Cursor", "format": "json", "root_key": "mcpServers", "filename": "mcp.json", "workspace_rel_path": ".cursor/mcp.json", "mac_path": ".cursor/mcp.json or ~/.cursor/mcp.json", "win_path": ".cursor\\mcp.json or %USERPROFILE%\\.cursor\\mcp.json", "linux_path": ".cursor/mcp.json or ~/.cursor/mcp.json", "remote_mode": "Native url + headers", "notes": "Reads project .cursor/mcp.json or global ~/.cursor/mcp.json with direct url support for remote servers."}, "vscode": {"id": "vscode", "label": "VS Code / Copilot", "short_label": "VS Code", "format": "json", "root_key": "servers", "filename": "mcp.json", "workspace_rel_path": ".vscode/mcp.json", "mac_path": ".vscode/mcp.json", "win_path": ".vscode\\mcp.json", "linux_path": ".vscode/mcp.json", "remote_mode": "Native type: http | sse under servers key", "notes": "Uses top-level servers key (instead of mcpServers) and requires explicit type: stdio, http, or sse."}, "windsurf": {"id": "windsurf", "label": "Windsurf", "short_label": "Windsurf", "format": "json", "root_key": "mcpServers", "filename": "mcp_config.json", "workspace_rel_path": ".windsurf/mcp_config.json", "mac_path": "~/.codeium/windsurf/mcp_config.json", "win_path": "%USERPROFILE%\\.codeium\\windsurf\\mcp_config.json", "linux_path": "~/.codeium/windsurf/mcp_config.json", "remote_mode": "Native serverUrl + headers", "notes": "Uses mcpServers root object, mapping remote HTTP/SSE endpoints to the serverUrl property."}, "zed": {"id": "zed", "label": "Zed Editor", "short_label": "Zed", "format": "json", "root_key": "context_servers", "filename": "settings.json", "workspace_rel_path": ".zed/settings.json", "mac_path": "~/.config/zed/settings.json", "win_path": "%APPDATA%\\Zed\\settings.json", "linux_path": "~/.config/zed/settings.json", "remote_mode": "Custom command path/args/env (with mcp-remote bridge for HTTP)", "notes": "Embeds MCP servers inside settings.json under context_servers with source: custom and nested command.path."}, "codex": {"id": "codex", "label": "OpenAI Codex CLI", "short_label": "Codex (TOML)", "format": "toml", "root_key": "mcp_servers", "filename": "config.toml", "workspace_rel_path": ".codex/config.toml", "mac_path": "~/.codex/config.toml", "win_path": "%USERPROFILE%\\.codex\\config.toml", "linux_path": "~/.codex/config.toml", "remote_mode": "TOML [mcp_servers.<name>] with url and http_headers", "notes": "Uses TOML syntax in config.toml under [mcp_servers.<name>] tables instead of JSON."}, "cline": {"id": "cline", "label": "Cline / Roo Code", "short_label": "Cline", "format": "json", "root_key": "mcpServers", "filename": "cline_mcp_settings.json", "workspace_rel_path": "cline_mcp_settings.json", "mac_path": "~/Library/Application Support/Code/User/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json", "win_path": "%APPDATA%\\Code\\User\\globalStorage\\saoudrizwan.claude-dev\\settings\\cline_mcp_settings.json", "linux_path": "~/.config/Code/User/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json", "remote_mode": "Native url + streamableHttp/sse + disabled/alwaysAllow flags", "notes": "Extends mcpServers entries with explicit disabled: false and alwaysAllow: [] permission arrays."}}};
  const CLIENTS = BRIDGE_CFG.clients || {};
  const CLIENT_ORDER = [
    "claude-desktop",
    "claude-code",
    "cursor",
    "vscode",
    "windsurf",
    "zed",
    "codex",
    "cline"
  ];
  const WIN_SHELLS = new Set(["cmd", "cmd.exe", "powershell", "powershell.exe", "pwsh", "pwsh.exe"]);
  const STORAGE_KEY_LICENSE = "mcpconfigbridge_pro_license_v1";

  const SECRET_RULES = [
    { id: "MCPB001", name: "Sk-Prefixed API Key", re: /\bsk-(?:proj-|ant-|live-|test-)?[A-Za-z0-9_-]{16,}\b/ },
    { id: "MCPB002", name: "GitHub Classic PAT", re: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/ },
    { id: "MCPB003", name: "GitHub Fine-Grained PAT", re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
    { id: "MCPB004", name: "Slack Token", re: /\bxox[baprs]-[A-Za-z0-9-]{16,}\b/ },
    { id: "MCPB005", name: "Google API Key", re: /\bAIza[0-9A-Za-z_-]{30,}\b/ },
    { id: "MCPB006", name: "Polar Access Token", re: /\bpolar_(?:oat|pat|at)_[A-Za-z0-9_]{16,}\b/ },
    { id: "MCPB007", name: "AWS Access Key ID", re: /\bAKIA[0-9A-Z]{16}\b/ },
    { id: "MCPB008", name: "Stripe Secret Key", re: /\b(?:rk|sk)_(?:live|test)_[0-9a-zA-Z]{16,}\b/ },
    { id: "MCPB009", name: "Hardcoded Bearer Token", re: /Bearer\s+(?!\$\{|<|\$)[A-Za-z0-9._~+\/-]{18,}/ }
  ];
  const SENSITIVE_KEY_RE = /(?:API[_-]?KEY|SECRET|TOKEN|PASSWORD|PASSWD|PRIVATE[_-]?KEY|ACCESS[_-]?KEY|AUTH|CLIENT[_-]?SECRET)/i;

  function stripJsonc(raw) {
    let out = "";
    let i = 0;
    let inStr = false;
    let esc = false;
    while (i < raw.length) {
      const ch = raw[i];
      if (inStr) {
        out += ch;
        if (esc) esc = false;
        else if (ch === "\\") esc = true;
        else if (ch === '"') inStr = false;
        i++;
        continue;
      }
      if (ch === '"') {
        inStr = true;
        out += ch;
        i++;
        continue;
      }
      if (ch === "/" && raw[i + 1] === "/") {
        i += 2;
        while (i < raw.length && raw[i] !== "\n" && raw[i] !== "\r") i++;
        continue;
      }
      if (ch === "/" && raw[i + 1] === "*") {
        i += 2;
        while (i + 1 < raw.length && !(raw[i] === "*" && raw[i + 1] === "/")) i++;
        i += 2;
        continue;
      }
      out += ch;
      i++;
    }
    return out.replace(/,\s*([}\]])/g, "$1");
  }

  function parseTomlMcp(raw) {
    const servers = {};
    let currentServer = null;
    let currentSub = null;
    const rawLines = raw.split(/\r?\n/);

    function unquoteToml(s) {
      const t = s.trim();
      if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
        if (t.startsWith("'")) return t.slice(1, -1);
        try { return JSON.parse(t); } catch (_) { return t.slice(1, -1); }
      }
      return t;
    }

    function splitTopLevelCommas(inner) {
      const parts = [];
      let cur = "";
      let inQ = false;
      let qChar = "";
      let esc = false;
      let depth = 0;
      for (let i = 0; i < inner.length; i++) {
        const c = inner[i];
        if (inQ) {
          cur += c;
          if (esc) esc = false;
          else if (c === "\\") esc = true;
          else if (c === qChar) inQ = false;
        } else {
          if (c === '"' || c === "'") { inQ = true; qChar = c; cur += c; }
          else if (c === "[" || c === "{") { depth++; cur += c; }
          else if (c === "]" || c === "}") { depth = Math.max(0, depth - 1); cur += c; }
          else if (c === "," && depth === 0) { if (cur.trim()) parts.push(cur.trim()); cur = ""; }
          else cur += c;
        }
      }
      if (cur.trim()) parts.push(cur.trim());
      return parts;
    }

    function parseTomlArray(arrText) {
      const inner = arrText.trim().replace(/^\[/, "").replace(/\]$/, "").trim();
      if (!inner) return [];
      return splitTopLevelCommas(inner).map(unquoteToml);
    }

    function parseTomlInlineTable(tblText) {
      const inner = tblText.trim().replace(/^\{/, "").replace(/\}$/, "").trim();
      const out = {};
      if (!inner) return out;
      splitTopLevelCommas(inner).forEach((pair) => {
        const eq = pair.indexOf("=");
        if (eq > 0) {
          const k = unquoteToml(pair.slice(0, eq));
          const v = unquoteToml(pair.slice(eq + 1));
          out[k] = v;
        }
      });
      return out;
    }

    // 1. Strip comments outside quotes & join multi-line [...] / {...} statements
    const statements = [];
    let pending = "";
    let bracketBalance = 0;
    for (const rawLine of rawLines) {
      let trimmed = rawLine.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      let clean = "";
      let inQ = false;
      let qC = "";
      let esc = false;
      let delta = 0;
      for (let i = 0; i < trimmed.length; i++) {
        const ch = trimmed[i];
        if (inQ) {
          clean += ch;
          if (esc) esc = false;
          else if (ch === "\\") esc = true;
          else if (ch === qC) inQ = false;
        } else {
          if (ch === '"' || ch === "'") { inQ = true; qC = ch; clean += ch; }
          else if (ch === "#") break;
          else {
            if (ch === "[" || ch === "{") delta++;
            else if (ch === "]" || ch === "}") delta--;
            clean += ch;
          }
        }
      }
      clean = clean.trim();
      if (!clean) continue;
      if (pending) {
        pending += " " + clean;
        bracketBalance += delta;
      } else {
        pending = clean;
        bracketBalance = delta;
      }
      if (bracketBalance <= 0) {
        statements.push(pending);
        pending = "";
        bracketBalance = 0;
      }
    }
    if (pending) statements.push(pending);

    for (const line of statements) {
      if (line.startsWith("[") && line.endsWith("]") && !line.includes("=")) {
        const sec = line.slice(1, -1).trim();
        const m = sec.match(/^(?:mcp_servers|mcpServers)\.(.+)$/);
        if (!m) { currentServer = null; currentSub = null; continue; }
        const rest = m[1];
        const subMatch = rest.match(/^("(?:\\.|[^"\\])*"|'[^']*'|[A-Za-z0-9_-]+)\.(env|http_headers|headers)$/);
        if (subMatch) {
          currentServer = unquoteToml(subMatch[1]);
          currentSub = subMatch[2];
        } else {
          currentServer = unquoteToml(rest);
          currentSub = null;
        }
        if (!servers[currentServer]) servers[currentServer] = { env: {}, headers: {} };
        continue;
      }

      if (!currentServer) continue;
      const eqIdx = line.indexOf("=");
      if (eqIdx === -1) continue;
      const key = unquoteToml(line.slice(0, eqIdx));
      const valRaw = line.slice(eqIdx + 1).trim();

      if (currentSub === "env") {
        servers[currentServer].env[key] = unquoteToml(valRaw);
      } else if (currentSub === "http_headers" || currentSub === "headers") {
        servers[currentServer].headers[key] = unquoteToml(valRaw);
      } else {
        if (valRaw.startsWith("{") && (key === "env" || key === "http_headers" || key === "headers")) {
          const parsedTbl = parseTomlInlineTable(valRaw);
          const targetObj = key === "env" ? servers[currentServer].env : servers[currentServer].headers;
          Object.assign(targetObj, parsedTbl);
        } else if (valRaw.startsWith("[")) {
          servers[currentServer][key] = parseTomlArray(valRaw);
        } else if (valRaw === "true" || valRaw === "false") {
          servers[currentServer][key] = (valRaw === "true");
        } else {
          servers[currentServer][key] = unquoteToml(valRaw);
        }
      }
    }
    return servers;
  }

  function unwrapWinCmd(cmd, args) {
    const c = (cmd || "").trim();
    const base = c.split(/[\\/]/).pop().toLowerCase();
    if ((base === "cmd" || base === "cmd.exe") && args.length >= 2 && String(args[0]).toLowerCase() === "/c") {
      return [String(args[1]).trim(), args.slice(2).map(String)];
    }
    return [c, (args || []).map(String)];
  }

  function tryUnwrapMcpRemote(cmd, args) {
    const base = (cmd || "").split(/[\\/]/).pop().toLowerCase();
    if (!["npx", "npx.cmd", "bunx", "pnpx"].includes(base) || !args || !args.length) return null;
    let i = 0;
    if (args[i] === "-y" || args[i] === "--yes") i++;
    if (i >= args.length) return null;
    const pkg = String(args[i]);
    if (!(pkg === "mcp-remote" || pkg.startsWith("mcp-remote@"))) return null;
    i++;
    if (i >= args.length) return null;
    const url = String(args[i]).trim();
    if (!/^https?:\/\//i.test(url)) return null;
    i++;
    const headers = {};
    let tp = url.replace(/\/+$/, "").endsWith("/sse") ? "sse" : "http";
    while (i < args.length) {
      if (args[i] === "--header" && i + 1 < args.length) {
        const rawH = String(args[i + 1]);
        const colon = rawH.indexOf(":");
        if (colon > 0) headers[rawH.slice(0, colon).trim()] = rawH.slice(colon + 1).trim();
        i += 2;
      } else if (args[i] === "--transport" && i + 1 < args.length) {
        if (String(args[i + 1]).toLowerCase().includes("sse")) tp = "sse";
        i += 2;
      } else {
        i++;
      }
    }
    return { transport: tp, url: url, headers: headers };
  }

  function normalizeIr(name, entry) {
    const cleanName = String(name || "mcp-server").trim() || "mcp-server";
    let rawCmd = "";
    let rawArgs = [];
    const rawEnv = {};

    if (entry.command && typeof entry.command === "object" && !Array.isArray(entry.command)) {
      rawCmd = String(entry.command.path || entry.command.command || "").trim();
      rawArgs = Array.isArray(entry.command.args) ? entry.command.args.map(String) : [];
      if (entry.command.env && typeof entry.command.env === "object") {
        Object.entries(entry.command.env).forEach(([k, v]) => { rawEnv[k] = String(v); });
      }
    } else if (typeof entry.command === "string") {
      rawCmd = entry.command.trim();
      rawArgs = Array.isArray(entry.args) ? entry.args.map(String) : [];
    } else if (Array.isArray(entry.args)) {
      rawArgs = entry.args.map(String);
    }

    if (entry.env && typeof entry.env === "object") {
      Object.entries(entry.env).forEach(([k, v]) => { rawEnv[k] = String(v); });
    }

    const rawUrl = String(entry.url || entry.serverUrl || entry.httpUrl || "").trim();
    const rawHeaders = {};
    ["headers", "http_headers"].forEach((hk) => {
      if (entry[hk] && typeof entry[hk] === "object") {
        Object.entries(entry[hk]).forEach(([k, v]) => { rawHeaders[k] = String(v); });
      }
    });

    const rawType = String(entry.type || entry.transport || "").toLowerCase();
    let disabled = Boolean(entry.disabled);
    if (typeof entry.enabled === "boolean") disabled = !entry.enabled;
    const alwaysAllow = Array.isArray(entry.alwaysAllow) ? entry.alwaysAllow.map(String) : [];

    if (rawCmd) {
      const unwrapped = unwrapWinCmd(rawCmd, rawArgs);
      rawCmd = unwrapped[0];
      rawArgs = unwrapped[1];
      if (!rawUrl) {
        const rem = tryUnwrapMcpRemote(rawCmd, rawArgs);
        if (rem) {
          return {
            name: cleanName,
            transport: rem.transport,
            command: "",
            args: [],
            env: rawEnv,
            url: rem.url,
            headers: Object.assign({}, rem.headers, rawHeaders),
            disabled: disabled,
            always_allow: alwaysAllow
          };
        }
      }
    }

    if (rawUrl && !rawCmd) {
      const tp = (rawType === "sse" || rawUrl.replace(/\/+$/, "").endsWith("/sse")) ? "sse" : "http";
      return {
        name: cleanName,
        transport: tp,
        command: "",
        args: [],
        env: rawEnv,
        url: rawUrl,
        headers: rawHeaders,
        disabled: disabled,
        always_allow: alwaysAllow
      };
    }

    return {
      name: cleanName,
      transport: "stdio",
      command: rawCmd,
      args: rawArgs,
      env: rawEnv,
      url: rawUrl,
      headers: rawHeaders,
      disabled: disabled,
      always_allow: alwaysAllow
    };
  }

  function detectAndParse(rawText) {
    const text = (rawText || "").trim();
    if (!text) return { detected: "empty", servers: [] };

    if (text.startsWith("{")) {
      let obj = null;
      try { obj = JSON.parse(text); } catch (_) {
        try { obj = JSON.parse(stripJsonc(text)); } catch (err) {
          throw new Error("Invalid JSON syntax: " + err.message);
        }
      }
      if (obj && typeof obj === "object") {
        let detected = "claude-desktop";
        let map = {};
        if (obj.context_servers && typeof obj.context_servers === "object") {
          detected = "zed";
          map = obj.context_servers;
        } else if (obj.servers && typeof obj.servers === "object") {
          detected = "vscode";
          map = obj.servers;
        } else if (obj.mcpServers && typeof obj.mcpServers === "object") {
          map = obj.mcpServers;
          for (const val of Object.values(map)) {
            if (!val || typeof val !== "object") continue;
            if ("serverUrl" in val) { detected = "windsurf"; break; }
            if ("alwaysAllow" in val || val.type === "streamableHttp") { detected = "cline"; break; }
            if (["stdio", "http", "sse"].includes(val.type)) { detected = "claude-code"; break; }
            if ("url" in val) { detected = "cursor"; break; }
          }
        } else {
          map = obj;
          detected = "cursor";
        }
        const servers = Object.entries(map)
          .filter(([, v]) => v && typeof v === "object" && !Array.isArray(v))
          .map(([k, v]) => normalizeIr(k, v));
        return { detected, servers };
      }
    }

    if (text.includes("[mcp_servers") || text.includes("[mcpServers") || text.includes("command =") || text.includes("url =")) {
      const tomlMap = parseTomlMcp(text);
      const servers = Object.entries(tomlMap).map(([k, v]) => normalizeIr(k, v));
      return { detected: "codex", servers };
    }

    throw new Error("Unrecognized format. Paste valid MCP JSON or OpenAI Codex [mcp_servers.<name>] TOML.");
  }

  function applyWinWrap(cmd, args, win) {
    const [cleanCmd, cleanArgs] = unwrapWinCmd(cmd, args);
    if (!win || !cleanCmd) return [cleanCmd, cleanArgs];
    const base = cleanCmd.split(/[\\/]/).pop().toLowerCase();
    if (WIN_SHELLS.has(base)) return [cleanCmd, cleanArgs];
    return ["cmd", ["/c", cleanCmd, ...cleanArgs]];
  }

  function buildRemoteBridge(url, headers, win) {
    const bArgs = ["-y", "mcp-remote", url];
    Object.entries(headers || {}).forEach(([hk, hv]) => {
      bArgs.push("--header", hk + ": " + hv);
    });
    return applyWinWrap("npx", bArgs, win);
  }

  function tomlKey(k) {
    return /^[A-Za-z0-9_-]+$/.test(k) ? k : JSON.stringify(k);
  }

  function serializeCodexToml(servers, win) {
    if (!servers.length) {
      return "# OpenAI Codex CLI MCP Configuration (~/.codex/config.toml)\n[mcp_servers]\n";
    }
    const blocks = servers.map((srv) => {
      const name = srv.name || "mcp-server";
      const tk = tomlKey(name);
      const tp = (srv.transport || "stdio").toLowerCase();
      const isRemote = (tp === "http" || tp === "sse") && Boolean(srv.url);
      const lines = ["[mcp_servers." + tk + "]"];
      if (isRemote) {
        lines.push("url = " + JSON.stringify(srv.url));
        if (tp === "sse") lines.push('transport = "sse"');
      } else {
        const [cmd, args] = applyWinWrap(srv.command || "", srv.args || [], win);
        lines.push("command = " + JSON.stringify(cmd));
        lines.push("args = [" + args.map((a) => JSON.stringify(a)).join(", ") + "]");
      }
      if (srv.disabled) lines.push("enabled = false");
      const headers = srv.headers || {};
      if (isRemote && Object.keys(headers).length > 0) {
        lines.push("", "[mcp_servers." + tk + ".http_headers]");
        Object.entries(headers).forEach(([hk, hv]) => {
          lines.push(tomlKey(hk) + " = " + JSON.stringify(String(hv)));
        });
      }
      const env = srv.env || {};
      if (Object.keys(env).length > 0) {
        lines.push("", "[mcp_servers." + tk + ".env]");
        Object.entries(env).forEach(([ek, ev]) => {
          lines.push(tomlKey(ek) + " = " + JSON.stringify(String(ev)));
        });
      }
      return lines.join("\n");
    });
    return blocks.join("\n\n") + "\n";
  }

  function serializeClient(servers, client, win) {
    if (client === "codex") return serializeCodexToml(servers, win);
    const out = {};
    servers.forEach((srv) => {
      const name = srv.name || "mcp-server";
      const tp = (srv.transport || "stdio").toLowerCase();
      const url = (srv.url || "").trim();
      const isRemote = (tp === "http" || tp === "sse") && Boolean(url);
      const env = srv.env || {};
      const hasEnv = Object.keys(env).length > 0;
      const headers = srv.headers || {};
      const hasHeaders = Object.keys(headers).length > 0;

      if (client === "claude-desktop") {
        const [cmd, args] = isRemote ? buildRemoteBridge(url, headers, win) : applyWinWrap(srv.command || "", srv.args || [], win);
        const entry = { command: cmd, args: args };
        if (hasEnv) entry.env = env;
        out[name] = entry;
      } else if (client === "claude-code") {
        if (isRemote) {
          const entry = { type: tp === "sse" ? "sse" : "http", url: url };
          if (hasHeaders) entry.headers = headers;
          if (hasEnv) entry.env = env;
          out[name] = entry;
        } else {
          const [cmd, args] = applyWinWrap(srv.command || "", srv.args || [], win);
          const entry = { type: "stdio", command: cmd, args: args };
          if (hasEnv) entry.env = env;
          out[name] = entry;
        }
      } else if (client === "cursor") {
        if (isRemote) {
          const entry = { url: url };
          if (hasHeaders) entry.headers = headers;
          if (hasEnv) entry.env = env;
          out[name] = entry;
        } else {
          const [cmd, args] = applyWinWrap(srv.command || "", srv.args || [], win);
          const entry = { command: cmd, args: args };
          if (hasEnv) entry.env = env;
          out[name] = entry;
        }
      } else if (client === "vscode") {
        if (isRemote) {
          const entry = { type: tp === "sse" ? "sse" : "http", url: url };
          if (hasHeaders) entry.headers = headers;
          if (hasEnv) entry.env = env;
          out[name] = entry;
        } else {
          const [cmd, args] = applyWinWrap(srv.command || "", srv.args || [], win);
          const entry = { type: "stdio", command: cmd, args: args };
          if (hasEnv) entry.env = env;
          out[name] = entry;
        }
      } else if (client === "windsurf") {
        if (isRemote) {
          const entry = { serverUrl: url };
          if (hasHeaders) entry.headers = headers;
          if (hasEnv) entry.env = env;
          out[name] = entry;
        } else {
          const [cmd, args] = applyWinWrap(srv.command || "", srv.args || [], win);
          const entry = { command: cmd, args: args };
          if (hasEnv) entry.env = env;
          out[name] = entry;
        }
      } else if (client === "zed") {
        const [cmd, args] = isRemote ? buildRemoteBridge(url, headers, win) : applyWinWrap(srv.command || "", srv.args || [], win);
        out[name] = {
          source: "custom",
          command: { path: cmd, args: args, env: env }
        };
      } else if (client === "cline") {
        let entry;
        if (isRemote) {
          entry = { type: tp === "sse" ? "sse" : "streamableHttp", url: url };
          if (hasHeaders) entry.headers = headers;
          if (hasEnv) entry.env = env;
        } else {
          const [cmd, args] = applyWinWrap(srv.command || "", srv.args || [], win);
          entry = { command: cmd, args: args };
          if (hasEnv) entry.env = env;
        }
        entry.disabled = Boolean(srv.disabled);
        entry.alwaysAllow = Array.isArray(srv.always_allow) ? srv.always_allow : [];
        out[name] = entry;
      }
    });

    if (client === "vscode") return JSON.stringify({ servers: out }, null, 2) + "\n";
    if (client === "zed") return JSON.stringify({ context_servers: out }, null, 2) + "\n";
    return JSON.stringify({ mcpServers: out }, null, 2) + "\n";
  }

  function shellQuote(s) {
    const str = String(s);
    if (/^[A-Za-z0-9_./:@=-]+$/.test(str)) return str;
    return "'" + str.replace(/'/g, "'\\''") + "'";
  }

  function buildClaudeCliCommands(servers, win) {
    if (!servers.length) return "# Add or paste MCP servers to generate `claude mcp add` CLI one-liners";
    return servers.map((srv) => {
      const name = srv.name || "mcp-server";
      const tp = (srv.transport || "stdio").toLowerCase();
      const url = (srv.url || "").trim();
      if ((tp === "http" || tp === "sse") && url) {
        const parts = ["claude", "mcp", "add", "--transport", tp === "sse" ? "sse" : "http", shellQuote(name), shellQuote(url)];
        Object.entries(srv.headers || {}).forEach(([hk, hv]) => {
          parts.push("--header", shellQuote(hk + ": " + hv));
        });
        return parts.join(" ");
      }
      const [cmd, args] = applyWinWrap(srv.command || "", srv.args || [], win);
      const parts = ["claude", "mcp", "add", shellQuote(name)];
      Object.entries(srv.env || {}).forEach(([ek, ev]) => {
        parts.push("-e", shellQuote(ek + "=" + ev));
      });
      parts.push("--");
      if (cmd) parts.push(shellQuote(cmd));
      args.forEach((a) => parts.push(shellQuote(a)));
      return parts.join(" ");
    }).join("\n");
  }

  function toUpperEnv(s) {
    let c = String(s || "MCP_SECRET").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").toUpperCase();
    if (!c) c = "MCP_SECRET";
    if (/^[0-9]/.test(c)) c = "MCP_" + c;
    return c;
  }

  function isPlaceholder(val) {
    const v = String(val || "").trim();
    if (!v) return true;
    if (v.includes("${") && v.includes("}")) return true;
    return /^(?:\$[A-Za-z_][A-Za-z0-9_]*|%[A-Za-z0-9_]+%|<[^>]+>|YOUR_[A-Z0-9_]+|REPLACE_[A-Z0-9_]+|CHANGEME.*|\*+|xxx+)$/i.test(v);
  }

  function scanAndSanitize(servers) {
    const cloned = JSON.parse(JSON.stringify(servers));
    const findings = [];
    const envVars = {};

    cloned.forEach((srv) => {
      const sName = srv.name || "mcp";
      const prefix = toUpperEnv(sName);

      // env
      Object.keys(srv.env || {}).forEach((ek) => {
        const ev = String(srv.env[ek]);
        const hasRef = ev.includes("${") && ev.includes("}");
        const refs = ev.match(/\$\{([A-Za-z_][A-Za-z0-9_]*)\}/g);
        if (refs) {
          refs.forEach((r) => {
            const vn = r.slice(2, -1);
            if (!envVars[vn]) envVars[vn] = "your_" + vn.toLowerCase() + "_here";
          });
        }
        let hit = SECRET_RULES.find((r) => r.re.test(ev));
        if (!hit) {
          if (isPlaceholder(ev)) return;
          if (SENSITIVE_KEY_RE.test(ek) && ev.trim().length >= 8) {
            hit = { id: "MCPB010", name: "Plaintext secret in '" + ek + "'" };
          }
        }
        if (hit) {
          let envKey = toUpperEnv(ek);
          if (hasRef && envVars[envKey]) envKey = envKey + "_SECRET";
          findings.push({ rule: hit.id, name: hit.name, location: sName + ".env." + ek, envKey });
          srv.env[ek] = (hasRef && hit.re) ? ev.replace(hit.re, "${" + envKey + "}") : ("${" + envKey + "}");
          envVars[envKey] = "your_" + envKey.toLowerCase() + "_here";
        }
      });

      // headers
      Object.keys(srv.headers || {}).forEach((hk) => {
        const hv = String(srv.headers[hk]);
        const hasRef = hv.includes("${") && hv.includes("}");
        const refs = hv.match(/\$\{([A-Za-z_][A-Za-z0-9_]*)\}/g);
        if (refs) {
          refs.forEach((r) => {
            const vn = r.slice(2, -1);
            if (!envVars[vn]) envVars[vn] = "your_" + vn.toLowerCase() + "_here";
          });
        }
        let hit = SECRET_RULES.find((r) => r.re.test(hv));
        if (!hit) {
          if (isPlaceholder(hv)) return;
          if (SENSITIVE_KEY_RE.test(hk) && hv.trim().length >= 8) {
            hit = { id: "MCPB010", name: "Plaintext secret in header '" + hk + "'" };
          }
        }
        if (hit) {
          const isBearer = /^bearer\s+/i.test(hv.trim());
          const envKey = hk.toLowerCase() === "authorization" ? prefix + "_AUTH_TOKEN" : prefix + "_" + toUpperEnv(hk);
          findings.push({ rule: hit.id, name: hit.name, location: sName + ".headers." + hk, envKey });
          if (hasRef && hit.re && !isBearer) {
            srv.headers[hk] = hv.replace(hit.re, "${" + envKey + "}");
          } else {
            srv.headers[hk] = isBearer ? "Bearer ${" + envKey + "}" : "${" + envKey + "}";
          }
          envVars[envKey] = "your_" + envKey.toLowerCase() + "_here";
        }
      });

      // args
      (srv.args || []).forEach((av, idx) => {
        const strA = String(av);
        const refs = strA.match(/\$\{([A-Za-z_][A-Za-z0-9_]*)\}/g);
        if (refs) {
          refs.forEach((r) => {
            const vn = r.slice(2, -1);
            if (!envVars[vn]) envVars[vn] = "your_" + vn.toLowerCase() + "_here";
          });
        }
        for (const r of SECRET_RULES) {
          const m = strA.match(r.re);
          if (m) {
            const envKey = prefix + "_SECRET_" + (idx + 1);
            findings.push({ rule: r.id, name: r.name, location: sName + ".args[" + idx + "]", envKey });
            srv.args[idx] = strA.replace(r.re, "${" + envKey + "}");
            envVars[envKey] = "your_" + envKey.toLowerCase() + "_here";
            break;
          }
        }
      });
    });

    const envLines = [
      "# Generated by MCPConfigBridge Secret Hygiene Guard",
      "# Populate real secrets in local .env (never commit .env to Git)"
    ];
    const keys = Object.keys(envVars).sort();
    if (keys.length) {
      keys.forEach((k) => envLines.push(k + "=" + envVars[k]));
    } else {
      envLines.push("# No secret placeholders required");
    }
    return { sanitized: cloned, findings, envExample: envLines.join("\n") + "\n" };
  }

  /* Pure-JS Standard PKZIP (Store / Uncompressed with CRC32) for zero-dependency 8-Client Bundle Export */
  const CRC_TABLE = (function () {
    const tbl = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      tbl[n] = c >>> 0;
    }
    return tbl;
  })();

  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    }
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function buildZipBlob(files) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    files.forEach((f) => {
      const nameBytes = enc.encode(f.name);
      const dataBytes = enc.encode(f.content);
      const crc = crc32(dataBytes);

      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5421, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);

      localParts.push(lh, dataBytes);

      const ch = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);
      centralParts.push(ch);

      offset += lh.length + dataBytes.length;
    });

    const centralSize = centralParts.reduce((acc, p) => acc + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], { type: "application/zip" });
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
      if (btn) {
        const prev = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = prev; }, 1400);
      }
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
  }

  /* Bind static tabs & copy buttons on all pages (/clients/, /stacks/, /integrations/, /index.html) */
  function bindStaticWidgets() {
    document.querySelectorAll("[data-tab-group]").forEach((groupEl) => {
      const groupName = groupEl.getAttribute("data-tab-group");
      const buttons = groupEl.querySelectorAll(".static-tab-btn");
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetId = btn.getAttribute("data-target");
          buttons.forEach((b) => b.classList.toggle("active", b === btn));
          document.querySelectorAll('[data-tab-panel="' + groupName + '"]').forEach((panel) => {
            panel.classList.toggle("hidden", panel.id !== targetId);
          });
        });
      });
    });

    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sel = btn.getAttribute("data-copy-target");
        const el = document.querySelector(sel);
        if (el) copyText(el.textContent, btn);
      });
    });

    // Inline Mini Converter on /clients/<from>-to-<to>.html
    const miniInput = document.getElementById("mini-source-input");
    const miniOutput = document.getElementById("mini-target-output");
    if (miniInput && miniOutput) {
      const targetClient = miniOutput.getAttribute("data-target-client") || "cursor";
      const miniWin = document.getElementById("mini-win-toggle");
      const miniMask = document.getElementById("mini-mask-toggle");
      const miniCopy = document.getElementById("mini-copy-btn");

      const updateMini = () => {
        try {
          const parsed = detectAndParse(miniInput.value);
          let srvs = parsed.servers;
          if (!miniMask || miniMask.checked) {
            srvs = scanAndSanitize(srvs).sanitized;
          }
          miniOutput.textContent = serializeClient(srvs, targetClient, Boolean(miniWin && miniWin.checked));
        } catch (err) {
          miniOutput.textContent = "// Parse Error: " + err.message;
        }
      };
      miniInput.addEventListener("input", updateMini);
      if (miniWin) miniWin.addEventListener("change", updateMini);
      if (miniMask) miniMask.addEventListener("change", updateMini);
      if (miniCopy) miniCopy.addEventListener("click", () => copyText(miniOutput.textContent, miniCopy));
      updateMini();
    }
  }

  /* Pro Modal & Polar License Key Verification */
  function isProUnlocked() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_LICENSE);
      if (!raw) return false;
      const data = JSON.parse(raw);
      return Boolean(data && data.valid && data.key);
    } catch (_) {
      return false;
    }
  }

  function exportServersAs8ClientZip(servers, winFlag, maskFlag) {
    const scanRes = scanAndSanitize(servers);
    const effective = maskFlag ? scanRes.sanitized : servers;
    const pathMap = {
      "claude-desktop": "claude_desktop_config.json",
      "claude-code": ".mcp.json",
      "cursor": ".cursor/mcp.json",
      "vscode": ".vscode/mcp.json",
      "windsurf": "windsurf/mcp_config.json",
      "zed": "zed/settings.json",
      "codex": "codex/config.toml",
      "cline": "cline_mcp_settings.json"
    };
    const zipEntries = CLIENT_ORDER.map((cid) => ({
      name: pathMap[cid],
      content: serializeClient(effective, cid, Boolean(winFlag))
    }));
    zipEntries.push({ name: ".env.example", content: scanRes.envExample });
    zipEntries.push({
      name: "claude-code-install.sh",
      content: "#!/usr/bin/env bash\nset -euo pipefail\n\n" + buildClaudeCliCommands(effective, Boolean(winFlag)) + "\n"
    });
    const blob = buildZipBlob(zipEntries);
    triggerDownload(blob, "mcpconfigbridge-8-clients-bundle.zip");
  }

  function extractSubpageServers() {
    const miniIn = document.getElementById("mini-source-input");
    if (miniIn && miniIn.value.trim()) {
      try { return detectAndParse(miniIn.value).servers; } catch (_) {}
    }
    const firstCode = document.querySelector('[id$="-code-cursor"], [id^="client-norm-"]');
    if (firstCode && firstCode.textContent.trim()) {
      try { return detectAndParse(firstCode.textContent).servers; } catch (_) {}
    }
    return [];
  }

  function bindProModal(onExportBundle) {
    const modal = document.getElementById("pro-modal");
    if (!modal) return;

    const closeBtn = document.getElementById("pro-modal-close");
    const verifyBtn = document.getElementById("polar-verify-btn");
    const keyInput = document.getElementById("polar-license-input");
    const statusBox = document.getElementById("polar-verify-status");
    const proPackLink = document.getElementById("pro-pack-download-link");

    const effectiveExport = typeof onExportBundle === "function"
      ? onExportBundle
      : function () {
          const srvs = extractSubpageServers();
          if (srvs.length) exportServersAs8ClientZip(srvs, false, true);
        };

    if (isProUnlocked() && proPackLink) {
      proPackLink.classList.remove("hidden");
    }

    document.querySelectorAll("[data-open-pro-modal]").forEach((trigger) => {
      trigger.addEventListener("click", (ev) => {
        ev.preventDefault();
        if (isProUnlocked()) {
          effectiveExport();
          if (proPackLink) proPackLink.classList.remove("hidden");
        }
        modal.classList.remove("hidden");
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
    }
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) modal.classList.add("hidden");
    });

    if (verifyBtn && keyInput && statusBox) {
      verifyBtn.addEventListener("click", async () => {
        const key = keyInput.value.trim();
        if (!key) {
          statusBox.className = "alert-box alert-warn";
          statusBox.textContent = "Please enter your Polar license key.";
          statusBox.classList.remove("hidden");
          return;
        }
        verifyBtn.disabled = true;
        verifyBtn.textContent = "Verifying with Polar...";
        statusBox.classList.add("hidden");

        try {
          const resp = await fetch(BRIDGE_CFG.polar_validate_url, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
              key: key,
              organization_id: BRIDGE_CFG.polar_organization_id
            })
          });
          const data = await resp.json().catch(() => ({}));
          const statusStr = String(data.status || "").toLowerCase();
          const valid = resp.ok && (["granted", "active", "valid"].includes(statusStr) || Boolean(data.id && !statusStr));
          if (valid) {
            localStorage.setItem(STORAGE_KEY_LICENSE, JSON.stringify({ valid: true, key: key, verified_at: new Date().toISOString() }));
            statusBox.className = "alert-box alert-ok";
            statusBox.textContent = "License verified! Generating your 8-Client Sync ZIP Bundle...";
            statusBox.classList.remove("hidden");
            if (proPackLink) proPackLink.classList.remove("hidden");
            effectiveExport();
          } else {
            statusBox.className = "alert-box alert-warn";
            statusBox.textContent = "License validation failed (" + (data.detail || data.error || ("HTTP " + resp.status)) + ").";
            statusBox.classList.remove("hidden");
          }
        } catch (err) {
          statusBox.className = "alert-box alert-warn";
          statusBox.textContent = "Network error reaching Polar API: " + err.message;
          statusBox.classList.remove("hidden");
        } finally {
          verifyBtn.disabled = false;
          verifyBtn.textContent = "Verify & Unlock Export";
        }
      });
    }
  }

  /* Main Interactive Studio on index.html */
  function initStudio() {
    const editor = document.getElementById("source-editor");
    const outputBox = document.getElementById("target-output");
    if (!editor || !outputBox) {
      bindProModal(null);
      return;
    }

    const detectedBadge = document.getElementById("detected-format-badge");
    const winToggle = document.getElementById("win-wrap-toggle");
    const maskToggle = document.getElementById("mask-secrets-toggle");
    const secretAlert = document.getElementById("secret-alert-box");
    const envBox = document.getElementById("env-example-output");
    const cliBox = document.getElementById("claude-cli-output");
    const pathHint = document.getElementById("client-path-hint");
    const cartContainer = document.getElementById("active-servers-cart");
    const serverCountBadge = document.getElementById("active-server-count");

    let activeTarget = "cursor";
    let pastedServers = [];
    let userEdited = false;
    const catalogCart = new Map();
    let catalogData = null;

    // Apply synchronous URL query parameters (?to=..., ?windows=1) immediately (works offline too)
    const initParams = new URLSearchParams(window.location.search);
    const initTo = initParams.get("to");
    if (initTo && CLIENT_ORDER.includes(initTo)) {
      activeTarget = initTo;
      document.querySelectorAll("[data-target-tab]").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-target-tab") === initTo);
      });
    }
    if (initParams.get("windows") === "1" && winToggle) {
      winToggle.checked = true;
    }

    const SAMPLE_MIXED = JSON.stringify({
      mcpServers: {
        "filesystem": {
          command: "npx",
          args: ["-y", "@modelcontextprotocol/server-filesystem", "/workspace"]
        },
        "remote-analytics": {
          url: "https://mcp.cartesia.ai/mcp",
          headers: {
            Authorization: "Bearer ${MCP_API_TOKEN}"
          }
        }
      }
    }, null, 2);

    const SAMPLE_TOML = [
      "[mcp_servers.postgres]",
      'command = "npx"',
      'args = ["-y", "@modelcontextprotocol/server-postgres"]',
      "",
      "[mcp_servers.postgres.env]",
      'DATABASE_URL = "${DATABASE_URL}"',
      "",
      "[mcp_servers.remote_docs]",
      'url = "https://mcp.context7.com/mcp"'
    ].join("\n");

    const SAMPLE_SECRET = JSON.stringify({
      mcpServers: {
        "github-prod": {
          command: "npx",
          args: ["-y", "@modelcontextprotocol/server-github"],
          env: {
            GITHUB_PERSONAL_ACCESS_TOKEN: "ghp_" + "A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6",
            OPENAI_API_KEY: "sk-proj-" + "DemoLeakKey9876543210abcdef"
          }
        }
      }
    }, null, 2);

    function getMergedServers() {
      const byName = new Map();
      pastedServers.forEach((s) => byName.set(s.name, s));
      catalogCart.forEach((s, slug) => byName.set(slug, s));
      return Array.from(byName.values());
    }

    function renderCart(merged) {
      if (serverCountBadge) serverCountBadge.textContent = String(merged.length);
      if (!cartContainer) return;
      if (!merged.length) {
        cartContainer.innerHTML = '<span class="muted" style="font-size:0.8rem;">No active servers — paste config above or add from the 1,473-server catalog.</span>';
        return;
      }
      cartContainer.innerHTML = "";
      merged.forEach((srv) => {
        const chip = document.createElement("span");
        chip.className = "cart-chip";
        chip.textContent = srv.name + " (" + srv.transport + ") ";
        const rm = document.createElement("button");
        rm.type = "button";
        rm.setAttribute("aria-label", "Remove " + srv.name);
        rm.textContent = "×";
        rm.addEventListener("click", () => {
          catalogCart.delete(srv.name);
          pastedServers = pastedServers.filter((x) => x.name !== srv.name);
          syncCatalogCheckboxes();
          refreshOutputs();
        });
        chip.appendChild(rm);
        cartContainer.appendChild(chip);
      });
    }

    function updatePathHint() {
      if (!pathHint) return;
      const meta = CLIENTS[activeTarget];
      if (!meta) return;
      pathHint.innerHTML =
        "<strong>" + meta.label + "</strong> (" + meta.format.toUpperCase() + " &middot; root <code>" + meta.root_key + "</code>)<br>" +
        "macOS/Linux: <code>" + meta.mac_path + "</code> &nbsp;|&nbsp; Windows: <code>" + meta.win_path + "</code>";
    }

    function refreshOutputs() {
      const merged = getMergedServers();
      renderCart(merged);
      updatePathHint();

      const scanRes = scanAndSanitize(merged);
      const useSanitized = Boolean(maskToggle && maskToggle.checked);
      const effective = useSanitized ? scanRes.sanitized : merged;
      const win = Boolean(winToggle && winToggle.checked);

      if (secretAlert) {
        if (scanRes.findings.length > 0) {
          const details = scanRes.findings.map((f) => f.location + " (" + f.rule + ")").join(", ");
          secretAlert.className = "alert-box alert-warn";
          secretAlert.innerHTML =
            "<strong>Secret Hygiene Guard: " + scanRes.findings.length + " plaintext credential(s) detected!</strong><br>" +
            "Found in: <code>" + details + "</code>. " +
            (useSanitized
              ? "Auto-masked to <code>${ENV_VAR}</code> in output below."
              : "Enable <em>Auto-Mask Plaintext Secrets</em> to replace with <code>${ENV_VAR}</code> placeholders.");
        } else {
          secretAlert.className = "alert-box alert-ok";
          secretAlert.innerHTML = "<strong>Secret Hygiene Passed:</strong> Zero hardcoded API keys or tokens detected.";
        }
      }

      outputBox.textContent = serializeClient(effective, activeTarget, win);
      if (envBox) envBox.textContent = scanRes.envExample;
      if (cliBox) cliBox.textContent = buildClaudeCliCommands(effective, win);
    }

    function parseFromEditor() {
      const raw = editor.value.trim();
      if (!raw) {
        pastedServers = [];
        if (detectedBadge) detectedBadge.textContent = "Empty Input";
        refreshOutputs();
        return;
      }
      try {
        const res = detectAndParse(raw);
        pastedServers = res.servers;
        const label = (CLIENTS[res.detected] && CLIENTS[res.detected].label) || res.detected;
        if (detectedBadge) detectedBadge.textContent = "Auto-Detected: " + label;
        refreshOutputs();
      } catch (err) {
        if (detectedBadge) detectedBadge.textContent = "Syntax Error";
        outputBox.textContent = "// " + err.message;
      }
    }

    // Input mode tabs (Paste Config vs Catalog Search)
    document.querySelectorAll("[data-input-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-input-mode");
        document.querySelectorAll("[data-input-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        document.getElementById("mode-paste-panel").classList.toggle("hidden", mode !== "paste");
        document.getElementById("mode-catalog-panel").classList.toggle("hidden", mode !== "catalog");
      });
    });

    // Target 8-client tabs
    document.querySelectorAll("[data-target-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTarget = btn.getAttribute("data-target-tab");
        document.querySelectorAll("[data-target-tab]").forEach((b) => b.classList.toggle("active", b === btn));
        refreshOutputs();
      });
    });

    // Sample loaders
    const btnSampleMixed = document.getElementById("load-sample-mixed");
    const btnSampleToml = document.getElementById("load-sample-toml");
    const btnSampleSecret = document.getElementById("load-sample-secret");
    const btnClearAll = document.getElementById("clear-workspace-btn");

    if (btnSampleMixed) btnSampleMixed.addEventListener("click", () => { userEdited = true; editor.value = SAMPLE_MIXED; parseFromEditor(); });
    if (btnSampleToml) btnSampleToml.addEventListener("click", () => { userEdited = true; editor.value = SAMPLE_TOML; parseFromEditor(); });
    if (btnSampleSecret) btnSampleSecret.addEventListener("click", () => { userEdited = true; editor.value = SAMPLE_SECRET; parseFromEditor(); });
    if (btnClearAll) {
      btnClearAll.addEventListener("click", () => {
        userEdited = true;
        editor.value = "";
        pastedServers = [];
        catalogCart.clear();
        syncCatalogCheckboxes();
        parseFromEditor();
      });
    }

    editor.addEventListener("input", () => {
      userEdited = true;
      parseFromEditor();
    });
    if (winToggle) winToggle.addEventListener("change", refreshOutputs);
    if (maskToggle) maskToggle.addEventListener("change", refreshOutputs);

    // Copy & Single File Download buttons (Free unlimited)
    const copyOutBtn = document.getElementById("copy-output-btn");
    const dlSingleBtn = document.getElementById("download-single-btn");
    const copyEnvBtn = document.getElementById("copy-env-btn");
    const copyCliBtn = document.getElementById("copy-cli-btn");

    if (copyOutBtn) copyOutBtn.addEventListener("click", () => copyText(outputBox.textContent, copyOutBtn));
    if (copyEnvBtn && envBox) copyEnvBtn.addEventListener("click", () => copyText(envBox.textContent, copyEnvBtn));
    if (copyCliBtn && cliBox) copyCliBtn.addEventListener("click", () => copyText(cliBox.textContent, copyCliBtn));
    if (dlSingleBtn) {
      dlSingleBtn.addEventListener("click", () => {
        const meta = CLIENTS[activeTarget] || { filename: "mcp.json", format: "json" };
        const mime = meta.format === "toml" ? "application/toml" : "application/json";
        triggerDownload(new Blob([outputBox.textContent], { type: mime }), meta.filename);
      });
    }

    // Export All 8 Clients ZIP Bundle (Pro Unlocked callback)
    function exportAll8ClientsZip() {
      const merged = getMergedServers();
      const scanRes = scanAndSanitize(merged);
      const effective = (maskToggle && maskToggle.checked) ? scanRes.sanitized : merged;
      const win = Boolean(winToggle && winToggle.checked);

      const pathMap = {
        "claude-desktop": "claude_desktop_config.json",
        "claude-code": ".mcp.json",
        "cursor": ".cursor/mcp.json",
        "vscode": ".vscode/mcp.json",
        "windsurf": "windsurf/mcp_config.json",
        "zed": "zed/settings.json",
        "codex": "codex/config.toml",
        "cline": "cline_mcp_settings.json"
      };
      const zipEntries = CLIENT_ORDER.map((cid) => ({
        name: pathMap[cid],
        content: serializeClient(effective, cid, win)
      }));
      zipEntries.push({ name: ".env.example", content: scanRes.envExample });
      zipEntries.push({
        name: "claude-code-install.sh",
        content: "#!/usr/bin/env bash\nset -euo pipefail\n\n" + buildClaudeCliCommands(effective, win) + "\n"
      });

      const blob = buildZipBlob(zipEntries);
      triggerDownload(blob, "mcpconfigbridge-8-clients-bundle.zip");
    }

    bindProModal(exportAll8ClientsZip);

    // Load lightweight v1/catalog.json for 1,473-server search & 20-stack presets
    const searchInput = document.getElementById("catalog-search-input");
    const catFilter = document.getElementById("catalog-category-filter");
    const tpFilter = document.getElementById("catalog-transport-filter");
    const stackSelect = document.getElementById("stack-preset-select");
    const resultsBox = document.getElementById("catalog-results-list");
    const catalogStat = document.getElementById("catalog-result-stat");

    function syncCatalogCheckboxes() {
      if (!resultsBox) return;
      resultsBox.querySelectorAll("input[data-srv-slug]").forEach((cb) => {
        cb.checked = catalogCart.has(cb.getAttribute("data-srv-slug"));
      });
    }

    function renderCatalogList() {
      if (!catalogData || !resultsBox) return;
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const cat = catFilter ? catFilter.value : "";
      const tp = tpFilter ? tpFilter.value : "";

      const filtered = (catalogData.servers || []).filter((s) => {
        if (cat && s.cat !== cat) return false;
        if (tp && s.tp !== tp) return false;
        if (!q) return true;
        return (
          s.title.toLowerCase().includes(q) ||
          s.name.toLowerCase().includes(q) ||
          s.desc.toLowerCase().includes(q) ||
          (s.pkg && s.pkg.toLowerCase().includes(q))
        );
      });

      if (catalogStat) {
        catalogStat.textContent = "Showing " + Math.min(60, filtered.length) + " of " + filtered.length + " matching servers";
      }

      resultsBox.innerHTML = "";
      filtered.slice(0, 60).forEach((s) => {
        const row = document.createElement("div");
        row.className = "cat-item";
        const info = document.createElement("div");
        const titleEl = document.createElement("h4");
        titleEl.textContent = s.title + " ";
        const tpBadge = document.createElement("span");
        tpBadge.className = "badge";
        tpBadge.textContent = s.tp;
        titleEl.appendChild(tpBadge);

        const subEl = document.createElement("p");
        subEl.textContent = s.desc.slice(0, 120) + (s.desc.length > 120 ? "..." : "");
        info.appendChild(titleEl);
        info.appendChild(subEl);

        const act = document.createElement("label");
        act.className = "toggle-label";
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.setAttribute("data-srv-slug", s.slug);
        cb.checked = catalogCart.has(s.slug);
        cb.addEventListener("change", () => {
          if (cb.checked) catalogCart.set(s.slug, s.ir);
          else catalogCart.delete(s.slug);
          refreshOutputs();
        });
        act.appendChild(cb);
        act.appendChild(document.createTextNode("Add"));

        row.appendChild(info);
        row.appendChild(act);
        resultsBox.appendChild(row);
      });
    }

    fetch(BRIDGE_CFG.catalog_json_url || "v1/catalog.json")
      .then((r) => r.json())
      .then((data) => {
        catalogData = data;
        const bySlug = new Map((data.servers || []).map((s) => [s.slug, s]));

        if (stackSelect && Array.isArray(data.stacks)) {
          data.stacks.forEach((st) => {
            const opt = document.createElement("option");
            opt.value = st.slug;
            opt.textContent = st.title + " (" + st.server_slugs.length + " servers)";
            stackSelect.appendChild(opt);
          });
          stackSelect.addEventListener("change", () => {
            const val = stackSelect.value;
            if (!val) return;
            const found = data.stacks.find((x) => x.slug === val);
            if (found) {
              found.server_slugs.forEach((sl) => {
                const srv = bySlug.get(sl);
                if (srv) catalogCart.set(sl, srv.ir);
              });
              renderCatalogList();
              refreshOutputs();
            }
          });
        }

        // Apply catalog-dependent URL query parameters (?stack=..., ?server=...) without clobbering manual edits
        const qStack = initParams.get("stack");
        if (qStack && Array.isArray(data.stacks)) {
          const st = data.stacks.find((x) => x.slug === qStack);
          if (st) {
            if (!userEdited) {
              editor.value = "";
              pastedServers = [];
            }
            st.server_slugs.forEach((sl) => {
              const srv = bySlug.get(sl);
              if (srv) catalogCart.set(sl, srv.ir);
            });
            if (stackSelect) stackSelect.value = qStack;
          }
        }
        const qServer = initParams.get("server");
        if (qServer && bySlug.has(qServer)) {
          if (!userEdited) {
            editor.value = "";
            pastedServers = [];
          }
          catalogCart.set(qServer, bySlug.get(qServer).ir);
        }

        renderCatalogList();
        refreshOutputs();
      })
      .catch(() => {
        if (catalogStat) catalogStat.textContent = "Offline mode: paste any JSON/TOML config directly.";
      });

    if (searchInput) searchInput.addEventListener("input", renderCatalogList);
    if (catFilter) catFilter.addEventListener("change", renderCatalogList);
    if (tpFilter) tpFilter.addEventListener("change", renderCatalogList);

    // Seed initial default config so studio shows immediate live transpilation on first load
    editor.value = SAMPLE_MIXED;
    parseFromEditor();
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindStaticWidgets();
    initStudio();
  });
})();
