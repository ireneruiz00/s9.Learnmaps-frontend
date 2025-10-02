import type { Node, Edge } from "@xyflow/react";
import { serializeNodeForComparison } from "../objects";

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