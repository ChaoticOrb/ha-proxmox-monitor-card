import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { discover } from './discover';
import { CardConfig, DEFAULTS, Hass } from './types';

const LABELS: Record<string, string> = {
  title: 'Title (defaults to node name)',
  node: 'Node',
  temperature_entity: 'Temperature sensor',
  show_node_cpu: 'CPU',
  show_node_memory: 'Memory',
  show_node_disk: 'Disk',
  show_node_uptime: 'Uptime',
  show_node_backup: 'Last backup',
  show_filters: 'Show status filter chips',
  initial_filter: 'Status filter',
  show_vms: 'Show virtual machines',
  show_lxcs: 'Show containers',
  hidden_guests: 'Hidden guests',
  sort: 'Sort by',
  show_guest_cpu: 'CPU',
  show_guest_memory: 'Memory',
  show_guest_network: 'Network',
  show_guest_disk: 'Disk',
  show_guest_uptime: 'Uptime',
  network_display: 'Network display',
  controls: 'Enable start, stop and restart',
  confirm_actions: 'Ask for confirmation',
  memory_alerts: 'Color memory warnings',
  memory_alert_exclude: 'No memory warnings for',
  temp_warn_threshold: 'Temperature warning at (°C)',
  temp_critical_threshold: 'Temperature critical at (°C)',
  warn_threshold: 'Warning at (%)',
  critical_threshold: 'Critical at (%)',
  tile_min_width: 'Minimum tile width (px)',
};

@customElement('proxmox-monitor-card-editor')
export class ProxmoxMonitorCardEditor extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @state() private _config?: CardConfig;

  setConfig(config: CardConfig) {
    this._config = config;
  }

  private _schema() {
    const d = this.hass ? discover(this.hass) : undefined;
    const bool = (name: string) => ({ name, selector: { boolean: {} } });
    const guestOptions = (d?.guests ?? [])
      .map((g) => ({ value: g.name, label: g.name }))
      .sort((a, b) => a.label.localeCompare(b.label, undefined, { numeric: true }));
    // keep names that are in the config but no longer discovered, so they are not silently dropped
    for (const n of this._config?.hidden_guests ?? [])
      if (!guestOptions.some((o) => o.value === n)) guestOptions.push({ value: n, label: n });

    const nodeSchema = d && d.nodes.length > 1
      ? [{ name: 'node', selector: { select: { options: d.nodes.map((n) => ({ value: n.name, label: n.name })) } } }]
      : [];

    return [
      { name: 'title', selector: { text: {} } },
      ...nodeSchema,
      {
        type: 'expandable', title: 'Node', icon: 'mdi:server', schema: [
          { type: 'grid', name: '', schema: ['show_node_cpu', 'show_node_memory', 'show_node_disk', 'show_node_uptime', 'show_node_backup'].map(bool) },
          { name: 'temperature_entity', selector: { entity: { domain: 'sensor', device_class: 'temperature' } } },
          { type: 'grid', name: '', schema: [
            { name: 'temp_warn_threshold', selector: { number: { min: 1, max: 150, mode: 'box' } } },
            { name: 'temp_critical_threshold', selector: { number: { min: 1, max: 150, mode: 'box' } } },
          ] },
        ],
      },
      {
        type: 'expandable', title: 'Guests', icon: 'mdi:view-grid-outline', schema: [
          { type: 'grid', name: '', schema: ['show_vms', 'show_lxcs', 'show_filters'].map(bool) },
          { name: 'initial_filter', selector: { select: { mode: 'box', options: [
            { value: 'all', label: 'All' }, { value: 'running', label: 'Running' }, { value: 'stopped', label: 'Stopped' } ] } } },
          { name: 'hidden_guests', selector: { select: { multiple: true, options: guestOptions } } },
          { name: 'sort', selector: { select: { options: [
            { value: 'name', label: 'Name' }, { value: 'status', label: 'Status' },
            { value: 'cpu', label: 'CPU' }, { value: 'memory', label: 'Memory' } ] } } },
        ],
      },
      {
        type: 'expandable', title: 'Guest metrics', icon: 'mdi:chart-bar', schema: [
          { type: 'grid', name: '', schema: ['show_guest_cpu', 'show_guest_memory', 'show_guest_network', 'show_guest_disk', 'show_guest_uptime'].map(bool) },
          { name: 'network_display', selector: { select: { options: [
            { value: 'rate', label: 'Current rate' }, { value: 'total', label: 'Total transferred' } ] } } },
        ],
      },
      {
        type: 'expandable', title: 'Controls', icon: 'mdi:play-pause', schema: [
          { type: 'grid', name: '', schema: ['controls', 'confirm_actions'].map(bool) },
        ],
      },
      {
        type: 'expandable', title: 'Memory warnings', icon: 'mdi:memory', schema: [
          bool('memory_alerts'),
          { name: 'memory_alert_exclude', selector: { select: { multiple: true, options: guestOptions } } },
        ],
      },
      {
        type: 'expandable', title: 'Appearance', icon: 'mdi:palette-outline', schema: [
          { type: 'grid', name: '', schema: [
            { name: 'warn_threshold', selector: { number: { min: 1, max: 100, mode: 'box' } } },
            { name: 'critical_threshold', selector: { number: { min: 1, max: 100, mode: 'box' } } },
            { name: 'tile_min_width', selector: { number: { min: 100, max: 400, step: 10, mode: 'box' } } },
          ] },
        ],
      },
    ];
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    return html`<ha-form
      .hass=${this.hass}
      .data=${{ ...DEFAULTS, ...this._config }}
      .schema=${this._schema()}
      .computeLabel=${(s: { name: string }) => LABELS[s.name] ?? s.name}
      @value-changed=${this._changed}
    ></ha-form>`;
  }

  private _changed(ev: CustomEvent) {
    ev.stopPropagation();
    const value = ev.detail.value as Record<string, unknown>;
    // only store values that differ from the defaults so the YAML stays short
    const out: Record<string, unknown> = { type: this._config!.type };
    for (const [k, v] of Object.entries(value)) {
      if (k === 'type') continue;
      const def = (DEFAULTS as Record<string, unknown>)[k];
      const same = Array.isArray(v) ? v.length === 0 && Array.isArray(def) : v === def;
      if (v !== undefined && v !== '' && !same) out[k] = v;
    }
    // fields without a form control survive edits
    if (this._config!.extra_entities) out.extra_entities = this._config!.extra_entities;
    this._config = out as unknown as CardConfig;
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._config }, bubbles: true, composed: true }));
  }
}
