import './card';
import './editor';

declare global {
  interface Window {
    customCards?: { type: string; name: string; description: string; preview?: boolean }[];
  }
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'proxmox-monitor-card',
  name: 'Proxmox Monitor Card',
  description: 'Status of a Proxmox VE node with its VMs and LXC containers.',
  preview: false,
});
