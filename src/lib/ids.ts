import type { Connection } from "@xyflow/react";


export const generateEdgeId = (params: Connection): string => {
  return `e${params.source}-${params.sourceHandle}_${params.target}-${params.targetHandle}`;
};

export const generateNodeId = (): string => `node_${Date.now()}`;

export const getRandomPosition = () => ({
  x: Math.random() * 500 + 100,
  y: Math.random() * 300 + 100,
});