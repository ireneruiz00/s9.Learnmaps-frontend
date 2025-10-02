import { useCallback } from "react";
import { DEFAULT_NODE_DATA } from "../constants/nodesDefaults";
import type { NodeData } from "../types/canvasTypes";

export const useNodeDataFactory = (
  readOnly: boolean,
  updateNodeData: (id: string, data: any) => void,
  disconnectEdges: (id: string, dir: "source" | "target") => void
) => {
  return useCallback((nodeId: string, existingData?: Partial<NodeData>): NodeData => {
    const baseData = { ...DEFAULT_NODE_DATA, ...existingData };
    
    if (readOnly) {
      return baseData;
    }
    
    return {
      ...baseData,
      onChange: (newData: any) => updateNodeData(nodeId, newData),
      onDisconnect: (dir: "source" | "target") => disconnectEdges(nodeId, dir),
      onContextMenu: (e: React.MouseEvent) => {
        // Manejar menú contextual si es necesario
      },
    };
  }, [readOnly, updateNodeData, disconnectEdges]);
};
