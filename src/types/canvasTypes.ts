import type { Node, Edge } from "@xyflow/react";
import { DEFAULT_NODE_DATA } from "../constants/nodesDefaults";

export type NodeData = typeof DEFAULT_NODE_DATA & {
  onChange?: (newData: any) => void;
  onDisconnect?: (dir: "source" | "target") => void;
  onContextMenu?: (e: React.MouseEvent) => void;
};

export type LearnmapUser = string | { 
  _id: string; 
  firstName: string; 
  lastName: string; 
  username?: string 
};

export type CanvasState = {
  nodes: Node[];
  edges: Edge[];
};