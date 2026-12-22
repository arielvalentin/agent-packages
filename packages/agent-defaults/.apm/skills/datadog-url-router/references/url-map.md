# Datadog URL map

Apply the parent skill's hostname, configured-site, write, and fallback rules.
Preserve the configured organization and site when rewriting routes. Pass
URL-derived values as literal arguments; if safe argument passing is
unavailable, don't run the command. Entries are examples, not ready-to-run
commands; replace placeholders with literal values and verify syntax. Clarify
ambiguous bare IDs. Extract dashboard IDs without optional title slugs.

| Path or request | Datadog MCP | `pup` after eligible rate limit |
| --- | --- | --- |
| `/notebook/<id>` | `get_datadog_notebook_v2`; `search_datadog_notebooks` to find IDs | `pup notebooks get <id>` |
| `/dashboard/<id>/<optional-title>` | `get_datadog_dashboard`; `search_datadog_dashboards` to find IDs | `pup dashboards get <id>` |
| `/monitors/<id>` or `/monitors/manage` | `search_datadog_monitors` | `pup monitors get <id>` or `pup monitors list` |
| `/logs?query=...` | `search_datadog_logs`; `analyze_datadog_logs` for aggregations | `pup logs search --query <query> --from <start> --to <end>` |
| Metrics | `search_datadog_metrics`, `get_datadog_metric`, `get_datadog_metric_context` | Verify a read-only command in `pup` help |
| `/apm/services`, `/apm/traces`, `/apm/resource` | `search_datadog_entities`, `search_datadog_spans`, `aggregate_spans`, `get_datadog_trace` | Verify a read-only command in `pup apm` help |
| `/audit-trail?query=...` | Dedicated audit tools, or a documented read-only SDK method | `pup audit-logs search --query <query> --from <start> --to <end>` |
| `/incidents/<id>` | `get_datadog_incident`; `search_datadog_incidents` to find IDs | `pup incidents get <id>` |
| Events | `search_datadog_events`; `aggregate_events` for aggregations | Verify a read-only command in `pup events` help |
| Hosts | `search_datadog_hosts` | Verify a read-only command in `pup hosts` help |
| RUM | `search_datadog_rum_events`; `aggregate_rum_events` for aggregations | Verify a read-only command in `pup rum` help |
| `/synthetics/...` | `search_datadog_sdk`, then a documented read-only method with `execute_code` | Verify a read-only command in `pup synthetics` help |
| Data Streams or another product without a confirmed MCP route | Search `search_datadog_sdk` for a documented read-only method; otherwise report the capability gap | No fallback for a missing route; use `pup` only after a rate-limited MCP request and verified read-only CLI command |
| `docs.datadoghq.com/...` | `dd-docs` for public documentation | Not applicable |

Preserve requested filters and time bounds where supported. Don't replace them
with defaults or convert Unix seconds and milliseconds interchangeably. If a
route can't preserve the request, report the limitation. Never use
`execute_code` for writes. Use `execute_code_write` only for a documented method
and an explicit user request to change that specific object. A dedicated MCP
write tool also requires explicit user authorization for that object.
