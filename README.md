# Proxmox Monitor Card

A Home Assistant dashboard card that shows a Proxmox VE node, its virtual machines and its LXC containers. It reads the entities created by the Proxmox VE integration, finds them on its own, and follows your theme. Status uses color, everything else stays plain.

> [!NOTE]
> This card was built for my own homelab: one Proxmox node, the core Proxmox VE integration, and the guests and entities that setup produces. You are welcome to use it, but it has only been tested against that setup, so expect rough edges with anything different, such as clusters or other entity naming. Issues and pull requests are welcome, but fixes for setups I cannot test may be slow.

![Proxmox Monitor Card, light theme](https://raw.githubusercontent.com/ChaoticOrb/ha-proxmox-monitor-card/main/docs/screenshot-light.png)
![Proxmox Monitor Card, dark theme](https://raw.githubusercontent.com/ChaoticOrb/ha-proxmox-monitor-card/main/docs/screenshot-dark.png)

Screenshots use sample guest names and values.

## Install

Through HACS as a custom repository:

1. In Home Assistant open HACS, then the three dot menu, then Custom repositories.
2. Add `https://github.com/ChaoticOrb/ha-proxmox-monitor-card` with type Dashboard.
3. Find Proxmox Monitor Card in HACS, download it, and reload the browser when asked. HACS adds the dashboard resource itself.

The card then appears in the dashboard card picker.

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
| `temp_warn_threshold`, `temp_critical_threshold` | `70`, `85` | Temperature turns amber and red at these values, in degrees Celsius (Fahrenheit sensors are converted) |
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
| `memory_alerts` | `true` | Set to `false` to stop memory bars and the node memory figure from turning amber or red |
| `memory_alert_exclude` | `[]` | Guest names that never get memory warning colors, for guests that hold a lot of cache |
| `warn_threshold`, `critical_threshold` | `75`, `90` | Bar color changes, in percent |
| `tile_min_width` | `180` | Minimum tile width in pixels |

## Notes

The Proxmox VE integration reports network traffic as running totals, not rates. In `rate` mode the card works out throughput from consecutive updates, so it shows `-` until the second update arrives after the page loads, and the value is an average over the integration polling interval.

The integration has no ZFS pool entity. The node disk figure is whatever Proxmox reports for the node root filesystem. Use `extra_entities` for pool usage from another source.

Guests are found by device model (`Node`, `VM`, `Container`) and identified by device name, which is also what `hidden_guests` matches.

Memory use comes from the Proxmox VE integration as a single figure, which for most guests includes cache. The card cannot see how much of it is cache, so the memory options only switch off the warning colors. The percentage is still shown.

## Development

```
npm install
npm run build
```

The build writes `dist/proxmox-monitor-card.js`, which is committed so HACS can serve it.

## License

MIT, see `LICENSE`.
