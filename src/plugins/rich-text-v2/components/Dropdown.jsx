import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

const triggerStyle = {
  width: "fit-content",
  cursor: "pointer",
  background: "none",
  border: "none",
  color: "inherit",
  padding: "3px 5px",
  display: "inline-flex",
  alignItems: "center",
};

const popoverStyle = {
  position: "absolute",
  top: "100%",
  left: 0,
  zIndex: 10,
  display: "flex",
  flexDirection: "column",
  marginTop: "2px",
  padding: "4px 0",
  background: "#fff",
  color: "#222",
  border: "1px solid #ccc",
  borderRadius: "4px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
  width: "max-content",
  minWidth: "180px",
  maxWidth: "260px",
  maxHeight: "260px",
  overflowY: "auto",
};

export const optionStyle = (selected) => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  width: "100%",
  padding: "6px 12px",
  cursor: "pointer",
  textAlign: "left",
  fontSize: "13px",
  color: "inherit",
  background: selected ? "#eef3f9" : "none",
  border: "none",
});

/**
 * Button + popover list used by the toolbar (size and color pickers).
 */
const Dropdown = ({ title, trigger, children }) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onOutsideMouseDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideMouseDown);
    return () => document.removeEventListener("mousedown", onOutsideMouseDown);
  }, [open]);

  return (
    <div ref={rootRef} style={{ position: "relative" }}>
      <button
        type="button"
        title={title}
        aria-haspopup="listbox"
        aria-expanded={open}
        style={triggerStyle}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => setOpen((prev) => !prev)}
      >
        {trigger}
        <span aria-hidden style={{ fontSize: "9px", marginLeft: "4px" }}>
          ▾
        </span>
      </button>
      {open && (
        <div role="listbox" aria-label={title} style={popoverStyle}>
          {children({ close: () => setOpen(false) })}
        </div>
      )}
    </div>
  );
};

Dropdown.propTypes = {
  title: PropTypes.string.isRequired,
  trigger: PropTypes.node.isRequired,
  children: PropTypes.func.isRequired,
};

export default Dropdown;
