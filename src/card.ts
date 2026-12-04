import { LitElement, html, nothing, PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { styles } from './styles';
import { discover, Discovery, Guest, ActionName, Device } from './discover';
import { bytes, fmtAgo, fmtBytes, fmtPair, fmtPct, fmtUptime, num } from './format';
import { CardConfig, DEFAULTS, FilterMode, Hass, HassState } from './types';

interface NetSample { t: number; inB: number; outB: number; rateIn?: number; rateOut?: number }

type Cfg = typeof DEFAULTS & CardConfig;

@customElement('proxmox-monitor-card')
export class ProxmoxMonitorCard extends LitElement {
  static styles = styles;

  @property({ attribute: false }) hass?: Hass;
  @state() private _config?: Cfg;
  @state() private _filter: FilterMode = 'all';
  @state() private _menu?: string;
  @state() private _confirm?: { guest: string; action: ActionName };

  private _net = new Map<string, NetSample>();
  private _disc?: Discovery;

  static getConfigElement() {
    return document.createElement('proxmox-monitor-card-editor');
  }

  static getStubConfig() {
    return { type: 'custom:proxmox-monitor-card' };
  }

  setConfig(config: CardConfig) {
    this._config = { ...DEFAULTS, ...config };
    this._filter = this._config.initial_filter;
  }

  getCardSize() {
    return 8;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: 'auto' };
  }

  protected willUpdate(changed: PropertyValues) {
    if (changed.has('hass') && this.hass && this._config) {
      this._disc = discover(this.hass, this._config.node);
      this._sampleNetwork();
    }
  }

  /** The Proxmox network sensors are running totals, so a rate needs two samples. */
  private _sampleNetwork() {
    const hass = this.hass!;
    for (const g of this._disc!.guests) {
      const si = hass.states[g.roles.net_in ?? ''];
      const so = hass.states[g.roles.net_out ?? ''];
      const inB = bytes(si);
      const outB = bytes(so);
      if (!si || inB === undefined || outB === undefined) continue;
      const t = Date.parse(si.last_updated);
      const prev = this._net.get(g.id);
      if (!prev) {
        this._net.set(g.id, { t, inB, outB });
      } else if (t > prev.t) {
        const dt = (t - prev.t) / 1000;
        this._net.set(g.id, {
          t, inB, outB,
          rateIn: inB >= prev.inB ? (inB - prev.inB) / dt : undefined,
          rateOut: outB >= prev.outB ? (outB - prev.outB) / dt : undefined,
        });
      }
    }
  }

  private _st(eid?: string): HassState | undefined {
    return eid ? this.hass?.states[eid] : undefined;
  }

  private _level(pct: number | undefined, noAlert = false): string {
    if (pct === undefined || noAlert) return '';
    const c = this._config!;
    return pct >= c.critical_threshold ? 'bad' : pct >= c.warn_threshold ? 'warn' : '';
  }

  private _bar(pct: number | undefined, noAlert = false) {
    const w = pct === undefined ? 0 : Math.min(100, Math.max(0, pct));
    return html`<div class="bar"><i class="${this._level(pct, noAlert)}" style="width:${w}%"></i></div>`;
  }

  private _lang() {
    return this.hass?.locale?.language ?? this.hass?.language ?? 'en';
  }

  render() {
    const c = this._config;
    if (!c || !this.hass) return nothing;
    const d = this._disc;
    if (!d || (!d.node && d.guests.length === 0)) {
      return html`<ha-card><div class="error">No Proxmox VE devices found. Check that the Proxmox VE integration is set up.</div></ha-card>`;
    }
    const style = `--pmc-tile:${c.tile_min_width}px`;
    return html`<ha-card style=${style}>
      ${d.node ? this._renderNode(d.node) : nothing}
      ${c.show_filters ? this._renderChips(d.guests) : nothing}
      ${this._renderGroup('Virtual machines', 'vm')}
      ${this._renderGroup('Containers', 'lxc')}
    </ha-card>`;
  }

  private _renderNode(n: Device) {
    const c = this._config!;
    const r = n.roles;
    const status = this._st(r.status_enum)?.state ?? this._st(r.status_bin)?.state;
    const nodeStatus = status === 'online' || status === 'on' ? 'running' : status ? 'stopped' : 'unknown';
    const cells: unknown[] = [];

    if (c.show_node_cpu && r.cpu) {
      const v = num(this._st(r.cpu));
      cells.push(html`<div><div class="k">CPU</div><div class="v mono ${this._level(v)}">${fmtPct(v)}</div></div>`);
    }
    if (c.show_node_memory && (r.memory_pct || r.memory_used)) {
      const used = bytes(this._st(r.memory_used));
      const max = bytes(this._st(r.memory_max));
      const pct = num(this._st(r.memory_pct)) ?? (used !== undefined && max ? (used / max) * 100 : undefined);
      cells.push(html`<div><div class="k">Memory</div><div class="v mono ${this._level(pct, !c.memory_alerts)}">${fmtPct(pct)}</div>
        ${used !== undefined && max ? html`<div class="s mono">${fmtPair(used, max)}</div>` : nothing}</div>`);
    }
    if (c.show_node_disk && r.disk_used) {
      const used = bytes(this._st(r.disk_used));
      const max = bytes(this._st(r.disk_max));
      const pct = used !== undefined && max ? (used / max) * 100 : undefined;
      cells.push(html`<div><div class="k">Disk</div><div class="v mono ${this._level(pct)}">${fmtPct(pct)}</div>
        ${used !== undefined && max ? html`<div class="s mono">${fmtPair(used, max)}</div>` : nothing}</div>`);
    }
    if (c.temperature_entity) {
      const st = this._st(c.temperature_entity);
      const v = num(st);
      const unit = st?.attributes.unit_of_measurement ?? '';
      const tc = v === undefined ? undefined : unit === '°F' ? ((v - 32) * 5) / 9 : v;
      const tlevel = tc === undefined ? '' : tc >= c.temp_critical_threshold ? 'bad' : tc >= c.temp_warn_threshold ? 'warn' : '';
      cells.push(html`<div><div class="k">Temp</div><div class="v mono ${tlevel}">${v === undefined ? '-' : `${Math.round(v)}${unit}`}</div></div>`);
    }
    for (const x of c.extra_entities ?? []) {
      const st = this._st(x.entity);
      const v = num(st);
      const label = x.name ?? st?.attributes.friendly_name ?? x.entity;
      cells.push(html`<div><div class="k" title=${label}>${label}</div><div class="v mono">${v === undefined ? (st?.state ?? '-') : `${Math.round(v)}${st!.attributes.unit_of_measurement ?? ''}`}</div></div>`);
    }

    const lastBackup = this._st(r.last_backup)?.state;
    const problem = this._st(r.backup_problem)?.state === 'on';
    return html`<div class="node">
      <div class="node-head">
        <span class="dot ${nodeStatus}"></span><span class="t">${c.title ?? n.name}</span>
        ${c.show_node_uptime && r.uptime ? html`<span class="sub">up ${fmtUptime(this._st(r.uptime)?.state)}</span>` : nothing}
      </div>
      ${cells.length ? html`<div class="stats-wrap"><div class="stats">${cells}</div></div>` : nothing}
      ${c.show_node_backup && r.last_backup
        ? html`<div class="backup ${problem ? 'bad' : ''}">${problem ? 'Last backup had a problem, ' : 'Last backup '}${fmtAgo(lastBackup, this._lang())}</div>`
        : nothing}
    </div>`;
  }

  private _renderChips(all: Guest[]) {
    const c = this._config!;
    const pool = all.filter((g) => this._kindShown(g) && !c.hidden_guests.includes(g.name));
    const count = (m: FilterMode) => pool.filter((g) => this._matches(g, m)).length;
    const chip = (m: FilterMode, label: string) =>
      html`<button class="chip ${this._filter === m ? 'on' : ''}" @click=${() => (this._filter = m)}>${label} ${count(m)}</button>`;
    return html`<div class="chips">${chip('all', 'All')}${chip('running', 'Running')}${chip('stopped', 'Stopped')}</div>`;
  }

  private _kindShown(g: Guest) {
    return g.kind === 'vm' ? this._config!.show_vms : this._config!.show_lxcs;
  }

  private _matches(g: Guest, m: FilterMode) {
    if (m === 'all') return true;
    if (m === 'running') return g.status === 'running' || g.status === 'paused';
    return g.status === 'stopped' || g.status === 'unknown';
  }

  private _guestPct(g: Guest, key: 'cpu' | 'mem'): number | undefined {
    if (key === 'cpu') return num(this._st(g.roles.cpu));
    const p = num(this._st(g.roles.memory_pct));
    if (p !== undefined) return p;
    const u = bytes(this._st(g.roles.memory_used));
    const m = bytes(this._st(g.roles.memory_max));
    return u !== undefined && m ? (u / m) * 100 : undefined;
  }

  private _renderGroup(title: string, kind: 'vm' | 'lxc') {
    const c = this._config!;
    if (kind === 'vm' ? !c.show_vms : !c.show_lxcs) return nothing;
    const rank = { running: 0, paused: 1, stopped: 2, unknown: 3 };
    const list = this._disc!.guests
      .filter((g) => g.kind === kind && !c.hidden_guests.includes(g.name) && this._matches(g, this._filter))
      .sort((a, b) => {
        if (c.sort === 'status' && rank[a.status] !== rank[b.status]) return rank[a.status] - rank[b.status];
        if (c.sort === 'cpu') return (this._guestPct(b, 'cpu') ?? -1) - (this._guestPct(a, 'cpu') ?? -1);
        if (c.sort === 'memory') return (this._guestPct(b, 'mem') ?? -1) - (this._guestPct(a, 'mem') ?? -1);
        return a.name.localeCompare(b.name, undefined, { numeric: true });
      });
    if (list.length === 0) return nothing;
    return html`<div class="group-h">${title} <span class="mono">${list.length}</span></div>
      <div class="tiles">${list.map((g) => this._renderTile(g))}</div>`;
  }

  private _actions(g: Guest): ActionName[] {
    const out: ActionName[] = [];
    if (g.status === 'running' || g.status === 'paused') {
      for (const a of ['restart', 'shutdown', 'stop'] as const) if (g.roles[a]) out.push(a);
    } else if (g.roles.start) out.push('start');
    return out;
  }

  private _renderTile(g: Guest) {
    const c = this._config!;
    const off = g.status === 'stopped' || g.status === 'unknown';
    const actions = c.controls ? this._actions(g) : [];

    if (this._confirm?.guest === g.id) {
      const a = this._confirm.action;
      return html`<div class="tile"><div class="confirm">
        <div class="q">${a[0].toUpperCase() + a.slice(1)} ${g.name}?</div>
        <div class="btns">
          <button @click=${() => (this._confirm = undefined)}>Cancel</button>
          <button class="go" @click=${() => this._run(g, a)}>Confirm</button>
        </div></div></div>`;
    }

    const body = off
      ? html`<div class="l"><span>${g.status === 'unknown' ? 'Unavailable' : 'Stopped'}</span></div>`
      : html`${c.show_guest_cpu && g.roles.cpu ? this._metric('CPU', this._guestPct(g, 'cpu')) : nothing}
        ${c.show_guest_memory ? this._metric('Mem', this._guestPct(g, 'mem'), this._memTitle(g), !c.memory_alerts || c.memory_alert_exclude.includes(g.name)) : nothing}
        ${c.show_guest_disk && g.roles.disk_used ? this._diskLine(g) : nothing}
        ${c.show_guest_network && g.roles.net_in ? this._netLine(g) : nothing}
        ${c.show_guest_uptime && g.roles.uptime
          ? html`<div class="line"><span>Up</span><span class="mono">${fmtUptime(this._st(g.roles.uptime)?.state)}</span></div>` : nothing}`;

    return html`<div class="tile ${off ? 'off' : ''}">
      <div class="n"><span class="dot ${g.status}"></span><span class="name" title=${g.name}>${g.name}</span>
        ${actions.length
          ? html`<button class="menu-btn" aria-label="Actions for ${g.name}" @click=${(e: Event) => { e.stopPropagation(); this._menu = this._menu === g.id ? undefined : g.id; }}>&#8942;</button>`
          : nothing}
      </div>
      ${this._menu === g.id
        ? html`<div class="menu">${actions.map((a) =>
            html`<button @click=${() => this._pick(g, a)}>${a[0].toUpperCase() + a.slice(1)}</button>`)}</div>`
        : nothing}
      ${body}
    </div>`;
  }

  private _metric(label: string, pct: number | undefined, title?: string, noAlert = false) {
    return html`<div class="l" title=${title ?? ''}><span>${label}</span><span class="mono">${fmtPct(pct)}</span></div>${this._bar(pct, noAlert)}`;
  }

  private _memTitle(g: Guest) {
    const u = bytes(this._st(g.roles.memory_used));
    const m = bytes(this._st(g.roles.memory_max));
    return u !== undefined && m ? `${fmtBytes(u)} / ${fmtBytes(m)}` : '';
  }

  private _diskLine(g: Guest) {
    const u = bytes(this._st(g.roles.disk_used));
    const m = bytes(this._st(g.roles.disk_max));
    return html`<div class="line"><span>Disk</span><span class="mono">${u === undefined ? '-' : fmtBytes(u, 1)}${m ? ` / ${fmtBytes(m, 0)}` : ''}</span></div>`;
  }

  private _netLine(g: Guest) {
    const c = this._config!;
    if (c.network_display === 'total') {
      const i = bytes(this._st(g.roles.net_in));
      const o = bytes(this._st(g.roles.net_out));
      return html`<div class="line mono"><span>&darr; ${i === undefined ? '-' : fmtBytes(i)}</span><span>&uarr; ${o === undefined ? '-' : fmtBytes(o)}</span></div>`;
    }
    const s = this._net.get(g.id);
    const f = (v?: number) => (v === undefined ? '-' : `${fmtBytes(v)}/s`);
    return html`<div class="line mono"><span>&darr; ${f(s?.rateIn)}</span><span>&uarr; ${f(s?.rateOut)}</span></div>`;
  }

  private _pick(g: Guest, a: ActionName) {
    this._menu = undefined;
    if (this._config!.confirm_actions) this._confirm = { guest: g.id, action: a };
    else this._run(g, a);
  }

  private _run(g: Guest, a: ActionName) {
    this._confirm = undefined;
    const eid = g.roles[a];
    if (eid) this.hass?.callService('button', 'press', { entity_id: eid });
  }

  connectedCallback() {
    super.connectedCallback();
    this._closeMenu = () => { this._menu = undefined; };
    document.addEventListener('click', this._closeMenu);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('click', this._closeMenu);
  }

  private _closeMenu: () => void = () => {};
}
