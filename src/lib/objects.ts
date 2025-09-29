import type { Node } from "@xyflow/react";


export const serializeNodeForComparison = (node: Node) => ({
  id: node.id,
  type: node.type,
  position: node.position,
  data: {
    label: node.data?.label,
    color: node.data?.color,
    checked: node.data?.checked,
  },
});