import type { Node, Edge } from "@xyflow/react";
import { DEFAULT_NODE_DATA } from "../../constants/nodesDefaults";

export const cleanNodeData = (node: Node): any => ({
  id: node.id,
  type: node.type ?? "custom",
  data: {
    ...DEFAULT_NODE_DATA,
    ...Object.fromEntries(
      Object.entries(node.data || {}).filter(([key]) => 
        key in DEFAULT_NODE_DATA
      )
    ),
  },
  position: {
    x: node.position?.x ?? 0,
    y: node.position?.y ?? 0,
  },
});

export const cleanEdgeData = (edge: Edge): any => ({
  id: edge.id,
  source: edge.source,
  target: edge.target,
  sourceHandle: edge.sourceHandle,
  targetHandle: edge.targetHandle,
  type: edge.type ?? "smoothstep",
  animated: edge.animated ?? false,
});