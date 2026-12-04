import { css } from 'lit';

export const styles = css`
  :host {
    --pmc-ok: var(--success-color, #3f9d55);
    --pmc-warn: var(--warning-color, #d08a1f);
    --pmc-bad: var(--error-color, #c8453b);
    --pmc-off: var(--disabled-text-color, #9a9a9a);
    --pmc-track: var(--divider-color, #e0e0e0);
  }
  ha-card { padding: 14px 16px 16px; }
  .mono { font-variant-numeric: tabular-nums; }
  .dim { color: var(--secondary-text-color); }

  .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--pmc-off); flex: none; box-sizing: border-box; }
  .dot.running { background: var(--pmc-ok); }
  .dot.paused { background: var(--pmc-warn); }
  .dot.stopped, .dot.unknown { background: transparent; border: 1.5px solid var(--pmc-off); }

  .bar { height: 4px; background: var(--pmc-track); border-radius: 2px; overflow: hidden; }
  .bar > i { display: block; height: 100%; background: var(--primary-color); }
  .bar > i.warn { background: var(--pmc-warn); }
  .bar > i.bad { background: var(--pmc-bad); }

  .node {
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
    border-radius: 10px; padding: 12px; margin-bottom: 14px;
  }
  .node-head { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
  .node-head .t { font-weight: 500; font-size: 15px; }
  .node-head .sub { margin-left: auto; font-size: 12px; color: var(--secondary-text-color); }

  /* Thin dividers between stats. The wrapper clips the leading divider of each row. */
  .stats-wrap { overflow: hidden; margin: 0 0 8px -10px; }
  .stats { display: flex; flex-wrap: wrap; gap: 8px 0; margin-left: -1px; }
  .stats > div {
    flex: 1 1 80px; box-sizing: border-box; min-width: 0; padding: 2px 10px;
    border-left: 1px solid color-mix(in srgb, var(--primary-text-color) 18%, transparent);
  }
  .stats .k { font-size: 11px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .stats .v { font-size: 16px; }
  .stats .s { font-size: 11px; color: var(--secondary-text-color); white-space: nowrap; }
  .stats .v.warn { color: var(--pmc-warn); }
  .stats .v.bad { color: var(--pmc-bad); }
  .backup { font-size: 12px; color: var(--secondary-text-color); margin: 4px 0 0; }
  .backup.bad { color: var(--pmc-bad); }

  .chips { display: flex; gap: 6px; margin: 4px 0 2px; flex-wrap: wrap; }
  .chip {
    font: inherit; font-size: 12px; padding: 2px 9px; border-radius: 10px; cursor: pointer;
    border: 1px solid var(--divider-color); background: none; color: var(--secondary-text-color);
  }
  .chip.on { color: var(--primary-text-color); border-color: var(--primary-text-color); }

  .group-h { font-size: 12px; color: var(--secondary-text-color); margin: 14px 0 8px; display: flex; gap: 8px; }
  .tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(var(--pmc-tile, 180px), 1fr)); gap: 8px; }
  .tile { border: 1px solid var(--divider-color); border-radius: 8px; padding: 9px 10px; position: relative; min-width: 0; }
  .tile.off { opacity: 0.55; }
  .tile .n { display: flex; align-items: center; gap: 7px; margin-bottom: 7px; }
  .tile .n .name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; }
  .tile .l { display: flex; justify-content: space-between; font-size: 11px; color: var(--secondary-text-color); }
  .tile .bar { margin: 3px 0 6px; }
  .tile .line { font-size: 11px; color: var(--secondary-text-color); display: flex; justify-content: space-between; gap: 6px; white-space: nowrap; }
  .menu-btn {
    font: inherit; background: none; border: 0; color: var(--secondary-text-color); cursor: pointer;
    padding: 0 2px; line-height: 1; letter-spacing: 1px;
  }
  .menu {
    position: absolute; right: 6px; top: 28px; z-index: 2; min-width: 110px;
    background: var(--card-background-color, #fff); border: 1px solid var(--divider-color);
    border-radius: 6px; padding: 4px 0; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
  }
  .menu button {
    display: block; width: 100%; text-align: left; font: inherit; font-size: 13px; padding: 5px 12px;
    background: none; border: 0; color: var(--primary-text-color); cursor: pointer;
  }
  .menu button:hover { background: var(--secondary-background-color, rgba(127, 127, 127, 0.12)); }
  .confirm { font-size: 12px; }
  .confirm .q { margin-bottom: 8px; }
  .confirm .btns { display: flex; gap: 6px; }
  .confirm button {
    font: inherit; font-size: 12px; padding: 3px 10px; border-radius: 4px; cursor: pointer;
    border: 1px solid var(--divider-color); background: none; color: var(--primary-text-color);
  }
  .confirm button.go { border-color: var(--pmc-bad); color: var(--pmc-bad); }
  .empty, .error { color: var(--secondary-text-color); padding: 12px 0; font-size: 13px; }
`;
