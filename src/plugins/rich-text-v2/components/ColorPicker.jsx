import React from "react";
import PropTypes from "prop-types";
import Dropdown, { optionStyle } from "./Dropdown";
import { normalizeColor } from "../../../utils/color";

const swatchStyle = (color) => ({
  flex: "none",
  width: "16px",
  height: "16px",
  borderRadius: "50%",
  background: color,
  border: "1px solid rgba(0,0,0,0.25)",
  boxSizing: "border-box",
});

/**
 * Dropdown of brand colors (swatch + token name).
 */
const ColorPicker = ({
  title,
  value,
  options,
  onSelect,
  onClear,
  renderLabel,
}) => {
  const current = normalizeColor(value);

  return (
    <Dropdown title={title} trigger={renderLabel(current)}>
      {({ close }) => (
        <>
          {options.map((option) => {
            const selected = current === normalizeColor(option.value);
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={selected}
                style={optionStyle(selected)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onSelect(option.value);
                  close();
                }}
              >
                <span style={swatchStyle(option.preview || option.value)} />
                <span style={{ flex: 1 }}>{option.label}</span>
                {option.preview && (
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#777",
                      fontFamily: "monospace",
                      textTransform: "uppercase",
                    }}
                  >
                    {option.preview}
                  </span>
                )}
              </button>
            );
          })}
          <button
            type="button"
            style={{ ...optionStyle(false), color: "#777" }}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              onClear();
              close();
            }}
          >
            Remove color
          </button>
        </>
      )}
    </Dropdown>
  );
};

ColorPicker.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
      preview: PropTypes.string,
    })
  ).isRequired,
  onSelect: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
  renderLabel: PropTypes.func.isRequired,
};

export default ColorPicker;
