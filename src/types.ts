export interface HassState {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_updated: string;
}

export interface HassEntityEntry {
  entity_id: string;
  device_id?: string | null;
  platform?: string;
  hidden?: boolean;
  entity_category?: string | null;
}

export interface HassDeviceEntry {
  id: string;
  name?: string | null;
  name_by_user?: string | null;
  model?: string | null;
}

export interface Hass {
  states: Record<string, HassState>;
  entities: Record<string, HassEntityEntry>;
  devices: Record<string, HassDeviceEntry>;
  locale?: { language: string };
  language?: string;
  callService(domain: string, service: string, data?: Record<string, unknown>): Promise<unknown>;
}

export type FilterMode = 'all' | 'running' | 'stopped';
export type SortMode = 'name' | 'status' | 'cpu' | 'memory';
export type NetworkDisplay = 'rate' | 'total';

export interface CardConfig {
  type: string;
  title?: string;
  /** Node device name. Defaults to the first Proxmox node found. */
  node?: string;

  show_node_cpu?: boolean;
  show_node_memory?: boolean;
  show_node_disk?: boolean;
  show_node_uptime?: boolean;
  show_node_backup?: boolean;
  /** Any temperature sensor, for example the CPU temperature from another integration. */
  temperature_entity?: string;
  /** Extra readouts for the node strip, for example a ZFS pool usage sensor. */
  extra_entities?: { entity: string; name?: string }[];

  show_filters?: boolean;
  initial_filter?: FilterMode;
  show_vms?: boolean;
  show_lxcs?: boolean;
  hidden_guests?: string[];
  sort?: SortMode;

  show_guest_cpu?: boolean;
  show_guest_memory?: boolean;
  show_guest_network?: boolean;
  show_guest_disk?: boolean;
  show_guest_uptime?: boolean;
  network_display?: NetworkDisplay;

  controls?: boolean;
  confirm_actions?: boolean;

  /** Turn off warning and critical colors for memory, for guests that hold a lot of cache. */
  memory_alerts?: boolean;
  /** Guest names that never get memory warning colors. */
  memory_alert_exclude?: string[];
  /** Temperature warning levels in degrees Celsius. Fahrenheit sensors are converted. */
  temp_warn_threshold?: number;
  temp_critical_threshold?: number;
  warn_threshold?: number;
  critical_threshold?: number;
  tile_min_width?: number;
}

export const DEFAULTS: Required<Omit<CardConfig, 'type' | 'title' | 'node' | 'temperature_entity' | 'extra_entities'>> = {
  show_node_cpu: true,
  show_node_memory: true,
  show_node_disk: true,
  show_node_uptime: true,
  show_node_backup: true,
  show_filters: true,
  initial_filter: 'all',
  show_vms: true,
  show_lxcs: true,
  hidden_guests: [],
  sort: 'name',
  show_guest_cpu: true,
  show_guest_memory: true,
  show_guest_network: true,
  show_guest_disk: false,
  show_guest_uptime: false,
  network_display: 'rate',
  controls: false,
  confirm_actions: true,
  memory_alerts: true,
  memory_alert_exclude: [],
  temp_warn_threshold: 70,
  temp_critical_threshold: 85,
  warn_threshold: 75,
  critical_threshold: 90,
  tile_min_width: 180,
};
