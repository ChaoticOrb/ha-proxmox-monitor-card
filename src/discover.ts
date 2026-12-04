import type { Hass, HassState } from './types';

export type Role =
  | 'status_enum'
  | 'status_bin'
  | 'cpu'
  | 'memory_pct'
  | 'memory_used'
  | 'memory_max'
  | 'disk_used'
  | 'disk_max'
  | 'net_in'
  | 'net_out'
  | 'uptime'
  | 'last_backup'
  | 'backup_problem'
  | 'start'
  | 'stop'
  | 'restart'
  | 'shutdown';

export type GuestStatus = 'running' | 'stopped' | 'paused' | 'unknown';
export type ActionName = 'start' | 'stop' | 'restart' | 'shutdown';

export interface Device {
  id: string;
  name: string;
  roles: Partial<Record<Role, string>>;
}

export interface Guest extends Device {
  kind: 'vm' | 'lxc';
  status: GuestStatus;
}

export interface Discovery {
  nodes: Device[];
  node?: Device;
  guests: Guest[];
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

/**
 * Decide what an entity measures. Works on the entity_id tail so it does not depend on
 * the UI language. Duplicate suffixes such as _2 are tolerated.
 */
export function classify(entityId: string, st: HassState | undefined, deviceName: string): Role | undefined {
  const [domain, rawId] = entityId.split('.');
  let id = rawId.replace(/_\d+$/, '');
  const prefix = slug(deviceName) + '_';
  if (id.startsWith(prefix)) id = id.slice(prefix.length);
  const ends = (re: string) => new RegExp(`(^|_)${re}$`).test(id);

  if (domain === 'button') {
    if (ends('start')) return 'start';
    if (ends('stop')) return 'stop';
    if (ends('restart')) return 'restart';
    if (ends('shutdown')) return 'shutdown';
    return undefined;
  }
  if (domain === 'binary_sensor') {
    if (st?.attributes.device_class === 'running') return 'status_bin';
    if (ends('backup_status')) return 'backup_problem';
    return undefined;
  }
  if (domain !== 'sensor') return undefined;

  if (ends('max_cpu')) return undefined;
  if (ends('cpu_usage')) return 'cpu';
  if (ends('max_memory_usage')) return 'memory_max';
  if (ends('memory_usage_percentage')) return 'memory_pct';
  if (ends('memory_usage')) return 'memory_used';
  if (ends('max_disk_usage')) return 'disk_max';
  if (ends('disk_usage')) return 'disk_used';
  if (ends('network_input')) return 'net_in';
  if (ends('network_output')) return 'net_out';
  if (ends('last_backup')) return 'last_backup';
  if (st?.attributes.device_class === 'uptime' || ends('uptime')) return 'uptime';
  if (ends('status') && st?.attributes.device_class === 'enum') return 'status_enum';
  return undefined;
}

export function toStatus(v: string | undefined): GuestStatus {
  switch ((v ?? '').toLowerCase()) {
    case 'running':
    case 'online':
      return 'running';
    case 'stopped':
    case 'offline':
      return 'stopped';
    case 'paused':
    case 'suspended':
      return 'paused';
    default:
      return 'unknown';
  }
}

export function discover(hass: Hass, nodeName?: string): Discovery {
  const byDevice = new Map<string, Device & { model: string }>();
  const ids = Object.keys(hass.entities).sort();

  for (const eid of ids) {
    const ent = hass.entities[eid];
    if (ent.platform !== 'proxmoxve' || !ent.device_id) continue;
    const dev = hass.devices[ent.device_id];
    if (!dev) continue;
    const name = dev.name_by_user || dev.name || ent.device_id;
    let d = byDevice.get(ent.device_id);
    if (!d) {
      d = { id: ent.device_id, name, roles: {}, model: (dev.model ?? '').toLowerCase() };
      byDevice.set(ent.device_id, d);
    }
    const role = classify(eid, hass.states[eid], name);
    if (role && !d.roles[role]) d.roles[role] = eid;
  }

  const nodes: Device[] = [];
  const guests: Guest[] = [];
  for (const d of byDevice.values()) {
    if (d.model === 'node') nodes.push(d);
    else if (d.model === 'vm' || d.model === 'container') {
      const raw = d.roles.status_enum
        ? hass.states[d.roles.status_enum]?.state
        : hass.states[d.roles.status_bin ?? '']?.state === 'on'
          ? 'running'
          : 'stopped';
      guests.push({ ...d, kind: d.model === 'vm' ? 'vm' : 'lxc', status: toStatus(raw) });
    }
  }
  const node = nodeName ? nodes.find((n) => n.name === nodeName) : nodes[0];
  return { nodes, node, guests };
}
