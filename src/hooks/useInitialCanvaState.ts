import { useRef } from "react";
import type { Node, Edge } from "@xyflow/react";

export const useInitialCanvasState = () => {
  const initialNodesRef = useRef<Node[]>([]);
  const initialEdgesRef = useRef<Edge[]>([]);
  
  const reset = () => {
    initialNodesRef.current = [];
    initialEdgesRef.current = [];
  };
  
  const set = (nodes: Node[], edges: Edge[]) => {
    initialNodesRef.current = nodes;
    initialEdgesRef.current = edges;
  };
  
  return {
    initialNodes: initialNodesRef.current,
    initialEdges: initialEdgesRef.current,
    reset,
    set,
  };
};