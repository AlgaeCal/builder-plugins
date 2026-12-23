// contents of plugin.jsx
/** @jsx jsx */
import { jsx } from "@emotion/core";
import { Builder } from "@builder.io/react";
import ReactQuill, { Quill } from "react-quill";
import { useRef, useCallback, useState, useEffect } from "react";
import Toolbar from "./components/Toolbar";
import PropTypes from "prop-types";
import Highlight from "../../blots/Highlight";
import Color from "../../blots/Color";
import Link from "../../blots/Link";

Quill.register({ "formats/mark": Highlight });
Quill.register({ "formats/color": Color });
Quill.register({ "formats/link": Link });

const Inline = Quill.import("blots/inline");

if (!Inline.order.includes("color")) {
  Inline.order.splice(Inline.order.indexOf("link"), 0, "color", "highlight");
}

const formats = [
  "bold",
  "italic",
  "underline",
  "strike",
  "link",
  "script",
  "color",
  "highlight",
  "list",
  "bullet",
  "indent",
];

const normalizeValue = (text) => {
  // MobX observable map (MSTMap2)
  if (typeof text?.get === "function") {
    const html = text.get("html") || "";
    const plainText = text.get("plainText") || html.replace(/\n/g, "");
    return { html, plainText };
  }

  // plain string for initial value
  if (typeof text === "string") {
    return {
      html: text,
      plainText: text.replace(/\n/g, ""),
    };
  }

  if (text && typeof text === "object") {
    const html = text.html || "";
    return {
      html,
      plainText: text.plainText || html.replace(/\n/g, ""),
    };
  }

  return { html: "", plainText: "" };
};

const RichTextEditor = (props) => {
  const [toolbarId] = useState(
    () => `toolbar-v2-${Math.random().toString(36).slice(2, 9)}`
  );
  const editorRef = useRef(null);
  const lastRangeRef = useRef(null);
  const [value, setValue] = useState(() => normalizeValue(props.value));
  const [activeFormats, setActiveFormats] = useState({});

  const modules = {
    toolbar: { container: `#${toolbarId}` },
  };

  useEffect(() => {
    const normalized = normalizeValue(props.value);
    if (
      normalized.html !== value.html ||
      normalized.plainText !== value.plainText
    ) {
      if (normalized.html || normalized.plainText) setValue(normalized);
    }
  }, [props.value]);

  const syncFormats = useCallback(() => {
    const editor = editorRef.current?.getEditor?.();
    const range = editor?.getSelection();
    if (range) {
      lastRangeRef.current = range;
      const { color, highlight } = editor.getFormat(range);
      setActiveFormats({ color, highlight });
    }
  }, []);

  useEffect(() => {
    const editor = editorRef.current?.getEditor?.();
    if (!editor) return undefined;
    editor.on(Quill.events.SELECTION_CHANGE, syncFormats);
    editor.on(Quill.events.TEXT_CHANGE, syncFormats);
    return () => {
      editor.off(Quill.events.SELECTION_CHANGE, syncFormats);
      editor.off(Quill.events.TEXT_CHANGE, syncFormats);
    };
  }, [syncFormats]);

  // The color popover can pull focus (native color input), so restore the
  // last known selection before formatting.
  const applyFormat = useCallback(
    (format, formatValue) => {
      const editor = editorRef.current?.getEditor?.();
      const range = editor?.getSelection() || lastRangeRef.current;
      if (!editor || !range || !range.length) return;
      editor.focus();
      editor.setSelection(range.index, range.length, "silent");
      editor.formatText(range.index, range.length, format, formatValue, "user");
      syncFormats();
    },
    [syncFormats]
  );

  const handleChange = (html, _delta, _source, editor) => {
    const plainText = editor.getText().replace(/\n/g, "");
    setValue({ html, plainText });
    props.onChange({ html, plainText });
  };

  return (
    <div className="text-editor">
      <Toolbar
        id={toolbarId}
        textColor={activeFormats.color}
        onTextColorChange={(color) => applyFormat("color", color)}
        onTextColorClear={() => applyFormat("color", false)}
        highlight={activeFormats.highlight}
        onHighlightChange={(color) => applyFormat("highlight", color)}
        onHighlightClear={() => applyFormat("highlight", false)}
        textOptions={props.field?.textColors}
        highlightOptions={props.field?.highlightColors}
      />
      <ReactQuill
        ref={editorRef}
        onChange={handleChange}
        value={value.html}
        modules={modules}
        formats={formats}
        theme="snow"
      />
    </div>
  );
};

Builder.registerEditor({
  name: "RichTextV2",
  component: RichTextEditor,
});
RichTextEditor.propTypes = {
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  onChange: PropTypes.func.isRequired,
  field: PropTypes.shape({
    textColors: PropTypes.array,
    highlightColors: PropTypes.array,
  }),
};

export default RichTextEditor;
