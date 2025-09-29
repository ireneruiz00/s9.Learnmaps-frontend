import type { Node, Edge, Connection } from "@xyflow/react";
import { DEFAULT_NODE_DATA } from "../constants/nodesDefaults";
import type { LearnmapUser } from "../types/canvasTypes";

export const getUserId = (user: LearnmapUser | undefined): string | null => {
  if (!user) return null;
  return typeof user === 'string' ? user : user._id;
};

export const generateEdgeId = (params: Connection): string => {
  return `e${params.source}-${params.sourceHandle}_${params.target}-${params.targetHandle}`;
};

export const generateNodeId = (): string => `node_${Date.now()}`;

export const getRandomPosition = () => ({
  x: Math.random() * 500 + 100,
  y: Math.random() * 300 + 100,
});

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

export const hasChangesOccurred = (
  currentNodes: Node[],
  initialNodes: Node[],
  currentEdges: Edge[],
  initialEdges: Edge[]
): boolean => {
  const currentNodesJson = JSON.stringify(currentNodes.map(serializeNodeForComparison));
  const initialNodesJson = JSON.stringify(initialNodes.map(serializeNodeForComparison));
  const currentEdgesJson = JSON.stringify(currentEdges);
  const initialEdgesJson = JSON.stringify(initialEdges);

  return currentNodesJson !== initialNodesJson || currentEdgesJson !== initialEdgesJson;
};

export const calculateMidpoint = (
  sourcePos: { x: number; y: number },
  targetPos: { x: number; y: number }
) => ({
  x: (sourcePos.x + targetPos.x) / 2,
  y: (sourcePos.y + targetPos.y) / 2,
});