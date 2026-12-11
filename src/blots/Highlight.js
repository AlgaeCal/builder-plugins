import { Quill } from "react-quill";
import { getHighlightTextColor } from "../utils/color";

const Inline = Quill.import("blots/inline");

class Highlight extends Inline {
  static blotName = "highlight";
  static className = "highlight";
  static tagName = "mark";

  static applyColor(node, color) {
    node.style.backgroundColor = color;
    const text = getHighlightTextColor(color);
    if (text) node.style.color = text;
  }

  static create(value) {
    const node = super.create();
    if (typeof value === "string" && value) Highlight.applyColor(node, value);
    return node;
  }

  static formats(node) {
    return node.style.backgroundColor || true;
  }

  format(name, value) {
    if (name === Highlight.blotName && typeof value === "string" && value) {
      Highlight.applyColor(this.domNode, value);
    } else {
      super.format(name, value);
    }
  }
}

export default Highlight;
