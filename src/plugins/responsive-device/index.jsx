// eslint-disable-next-line no-unused-vars
import { jsx } from "@emotion/core"; // Required for plugins to work with Builder.io
import { Builder } from "@builder.io/react";
import ResponsiveDevice from "./ResponsiveDevice";

/**
 * Custom Builder field type that allows users to select the device (desktop, tablet, or mobile)
 * Tab bar only. Used as the Device sub-field of the responsive input object.
 *
 * Stored value: "desktop" | "tablet" | "mobile".
 */
Builder.registerEditor({
  name: "ResponsiveDevice",
  component: ResponsiveDevice,
});
