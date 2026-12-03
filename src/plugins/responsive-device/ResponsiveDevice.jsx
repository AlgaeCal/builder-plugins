// eslint-disable-next-line no-unused-vars
import { jsx } from "@emotion/core"; // Required for plugins to work with Builder.io
import React, { useEffect } from "react";
import PropTypes from "prop-types";

const DEVICES = ["desktop", "tablet", "mobile"];
const LABELS = { desktop: "Desktop", tablet: "Tablet", mobile: "Mobile" };
const MOBILE_BREAKPOINT = 768;
const TABLET_BREAKPOINT = 1024;

const styles = {
  tabs: {
    display: "flex",
    border: "1px solid #d4d4d4",
    borderRadius: 6,
    overflow: "hidden",
  },
  tab: (active) => ({
    flex: 1,
    padding: "6px 4px",
    border: 0,
    cursor: "pointer",
    font: "inherit",
    fontSize: 12,
    background: active ? "#1a73e8" : "transparent",
    color: active ? "#fff" : "inherit",
  }),
};

const getDeviceForWidth = (width) => {
  if (typeof width !== "number" || Number.isNaN(width)) return "desktop";
  if (width <= MOBILE_BREAKPOINT) return "mobile";
  if (width <= TABLET_BREAKPOINT) return "tablet";
  return "desktop";
};

const readArtboardWidth = (context) =>
  context?.designerState?.artboardSize?.width;

export default function ResponsiveDevice({ value, onChange, context }) {
  const shown = DEVICES.includes(value) ? value : "desktop";

  useEffect(() => {
    let last = getDeviceForWidth(readArtboardWidth(context));
    if (last !== shown) onChange(last);

    const id = setInterval(() => {
      const next = getDeviceForWidth(readArtboardWidth(context));
      if (next !== last) {
        last = next;
        onChange(next);
      }
    }, 400);
    return () => clearInterval(id);
  }, [context]);

  return (
    <div style={styles.tabs} role="tablist">
      {DEVICES.map((device) => (
        <button
          key={device}
          type="button"
          role="tab"
          aria-selected={device === shown}
          style={styles.tab(device === shown)}
          onClick={() => device !== shown && onChange(device)}
        >
          {LABELS[device]}
        </button>
      ))}
    </div>
  );
}

ResponsiveDevice.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  context: PropTypes.object,
};
