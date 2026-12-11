import React from "react";
import PropTypes from "prop-types";
import ColorPicker from "./ColorPicker";

const rowStyle = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  flexWrap: "wrap",
  height: "fit-content",
  width: "100%",
};

const HighlightIcon = ({ color }) => (
  <span style={{ display: "inline-flex", flexDirection: "column" }}>
    <svg width="18" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M14.5 4.5l5 5L9 20H4v-5L14.5 4.5z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 7l5 5" stroke="currentColor" strokeWidth="2" />
    </svg>
    <span style={{ height: "3px", background: color || "#e9aa26" }} />
  </span>
);

HighlightIcon.propTypes = { color: PropTypes.string };

const Toolbar = ({
  id,
  textColor,
  onTextColorChange,
  onTextColorClear,
  highlight,
  onHighlightChange,
  onHighlightClear,
  textOptions = [],
  highlightOptions = [],
}) => {
  return (
    <div
      id={id}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "fit-content",
        }}
      >
        <div style={rowStyle}>
          <button className="ql-bold" />
          <button className="ql-italic" />
          <button className="ql-underline" />
          <button className="ql-strike" />
          <button className="ql-script" value="sub" />
          <button className="ql-script" value="super" />
          <button className="ql-link" />
        </div>
        <div style={rowStyle}>
          <button className="ql-list" value="ordered" title="Numbered list" />
          <button className="ql-list" value="bullet" title="Bulleted list" />
          <button className="ql-indent" value="-1" title="Decrease indent" />
          <button className="ql-indent" value="+1" title="Increase indent" />
        </div>
        <div style={rowStyle}>
          {textOptions.length > 0 && (
            <ColorPicker
              title="Text color"
              value={textColor}
              options={textOptions}
              onSelect={onTextColorChange}
              onClear={onTextColorClear}
              renderLabel={(color) => (
                <strong
                  style={{
                    padding: "0 4px",
                    borderBottom: `3px solid ${color || "currentColor"}`,
                  }}
                >
                  A
                </strong>
              )}
            />
          )}
          {highlightOptions.length > 0 && (
            <ColorPicker
              title="Highlight color"
              value={highlight}
              options={highlightOptions}
              onSelect={onHighlightChange}
              onClear={onHighlightClear}
              renderLabel={(color) => <HighlightIcon color={color} />}
            />
          )}
        </div>
      </div>
    </div>
  );
};

Toolbar.propTypes = {
  id: PropTypes.string.isRequired,
  textColor: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
  onTextColorChange: PropTypes.func.isRequired,
  onTextColorClear: PropTypes.func.isRequired,
  highlight: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
  onHighlightChange: PropTypes.func.isRequired,
  onHighlightClear: PropTypes.func.isRequired,
  textOptions: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
      preview: PropTypes.string,
    }),
  ),
  highlightOptions: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
      preview: PropTypes.string,
    }),
  ),
};

export default Toolbar;
