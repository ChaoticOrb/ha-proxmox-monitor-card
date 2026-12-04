# Proxmox Monitor Card

A Home Assistant dashboard card that shows a Proxmox VE node, its virtual machines and its LXC containers. It reads the entities created by the Proxmox VE integration, finds them on its own, and follows your theme. Status uses color, everything else stays plain.

## Install

HACS: add this repository as a custom repository of type Dashboard, install it, then reload the browser. Manual: copy `dist/proxmox-monitor-card.js` to `config/www/` and add `/local/proxmox-monitor-card.js` as a JavaScript module under Settings, Dashboards, Resources.

## Use

Add the card from the dashboard card picker, or in YAML:

```yaml
type: custom:proxmox-monitor-card
```

Everything below is optional and also available in the visual editor.

| Option | Default | Description |
| --- | --- | --- |
| `title` | node name | Heading for the node section |
| `node` | first node found | Node device name, only needed with several nodes |
| `temperature_entity` | none | Any temperature sensor to show in the node strip |
| `extra_entities` | none | List of `entity` and optional `name`, extra readouts in the node strip (YAML only) |
| `show_node_cpu`, `show_node_memory`, `show_node_disk`, `show_node_uptime`, `show_node_backup` | `true` | Node section content |
| `show_filters` | `true` | Show the All, Running and Stopped chips |
| `initial_filter` | `all` | `all`, `running` or `stopped`. With chips hidden this is a permanent filter |
| `show_vms`, `show_lxcs` | `true` | Show each guest type |
| `hidden_guests` | `[]` | Guest names to hide |
| `sort` | `name` | `name`, `status`, `cpu` or `memory` |
| `show_guest_cpu`, `show_guest_memory`, `show_guest_network` | `true` | Metrics on each tile |
| `show_guest_disk`, `show_guest_uptime` | `false` | Optional tile metrics |
| `network_display` | `rate` | `rate` or `total` (see below) |
| `controls` | `false` | Start, stop, restart and shutdown menu on each tile |
| `confirm_actions` | `true` | Ask before running an action |
| `warn_threshold`, `critical_threshold` | `75`, `90` | Bar color changes, in percent |
| `tile_min_width` | `180` | Minimum tile width in pixels |

## Notes

The Proxmox VE integration reports network traffic as running totals, not rates. In `rate` mode the card works out throughput from consecutive updates, so it shows `-` until the second update arrives after the page loads, and the value is an average over the integration polling interval.

The integration has no ZFS pool entity. The node disk figure is whatever Proxmox reports for the node root filesystem. Use `extra_entities` for pool usage from another source.

Guests are found by device model (`Node`, `VM`, `Container`) and identified by device name, which is also what `hidden_guests` matches.

## Development

```
npm install
npm run build
```

The build writes `dist/proxmox-monitor-card.js`, which is committed so HACS can serve it.
