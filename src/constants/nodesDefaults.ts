export const DEFAULT_NODE_DATA = {
  label: "New node",
  color: "#A0AEC0",
  textColor: "#ffffff",
  borderColor: null,
  checked: false,
  fontSize: 14,
  bold: false,
  italic: false,
  width: 140,
  height: 80,
  rotation: 0,
} as const;

export const DEFAULT_EDGE_OPTIONS = {
  type: 'smoothstep',
  animated: false,
} as const;